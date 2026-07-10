-- MediConnect initial schema (brief §4)
-- All tables: UUID PKs, timestamps, RLS enabled.

create extension if not exists "uuid-ossp";

-- 4.1 profiles (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text check (role in ('patient','doctor','nurse','pharmacy','admin')),
  full_name text,
  email text,
  phone text,
  avatar_url text,
  city text,
  onboarding_complete boolean default false,
  disclaimer_accepted boolean default false,
  last_checkin_dismissed_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.2 patient_profiles
create table public.patient_profiles (
  id uuid primary key references public.profiles(id) on delete cascade,
  date_of_birth date,
  gender text check (gender in ('male','female','other')),
  blood_type text,
  allergies text[] default '{}',
  chronic_conditions text[] default '{}',
  current_medications text[] default '{}',
  emergency_contact_name text,
  emergency_contact_phone text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.3 doctor_profiles
create table public.doctor_profiles (
  id uuid primary key references public.profiles(id) on delete cascade,
  specialty text,
  specialties text[] default '{}',
  bio text,
  qualifications text[] default '{}',
  years_experience integer,
  hospital_name text,
  hospital_address text,
  consultation_fee numeric,
  languages text[] default '{}',
  license_number text,
  license_body text,
  license_expiry date,
  license_document_url text,
  is_verified boolean default false,
  is_active boolean default false,
  verification_status text default 'pending' check (verification_status in ('pending','approved','rejected')),
  rejection_reason text,
  rating numeric default 0,
  total_consultations integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.4 nurse_profiles
create table public.nurse_profiles (
  id uuid primary key references public.profiles(id) on delete cascade,
  qualification text,
  skills text[] default '{}',
  license_number text,
  license_body text,
  license_expiry date,
  license_document_url text,
  employer text,
  chat_rate_per_min numeric,
  is_verified boolean default false,
  is_active boolean default false,
  verification_status text default 'pending' check (verification_status in ('pending','approved','rejected')),
  rating numeric default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.5 pharmacy_profiles
create table public.pharmacy_profiles (
  id uuid primary key references public.profiles(id) on delete cascade,
  pharmacy_name text,
  address text,
  city text,
  registration_number text,
  license_body text,
  license_document_url text,
  superintendent_pharmacist text,
  cac_number text,
  is_verified boolean default false,
  is_active boolean default false,
  verification_status text default 'pending' check (verification_status in ('pending','approved','rejected')),
  operating_hours jsonb default '{"open":"08:00","close":"20:00","days":[]}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.6 medications
create table public.medications (
  id uuid primary key default uuid_generate_v4(),
  pharmacy_id uuid references public.pharmacy_profiles(id) on delete cascade,
  name text not null,
  generic_name text,
  category text,
  description text,
  dosage_form text,
  strength text,
  price numeric not null,
  requires_prescription boolean default false,
  in_stock boolean default true,
  stock_quantity integer default 0,
  image_url text,
  status text default 'live' check (status in ('live','paused','discontinued')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.7 ai_cases
create table public.ai_cases (
  id uuid primary key default uuid_generate_v4(),
  patient_id uuid references public.profiles(id) on delete cascade,
  type text default 'triage' check (type in ('triage','adherence','checkin','followup')),
  status text default 'active' check (status in ('active','escalated','completed')),
  chief_complaint text,
  triage_level text check (triage_level in ('green','yellow','red')),
  bucket text check (bucket in ('A','B','C','D')),
  specialty_required text,
  otc_recommendation text,
  red_flags text[] default '{}',
  linked_consultation_id uuid,
  linked_order_id uuid,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.8 ai_messages
create table public.ai_messages (
  id uuid primary key default uuid_generate_v4(),
  case_id uuid references public.ai_cases(id) on delete cascade,
  role text check (role in ('user','assistant')),
  content text,
  raw_content text,
  created_at timestamptz default now()
);

-- 4.9 consultations
create table public.consultations (
  id uuid primary key default uuid_generate_v4(),
  patient_id uuid references public.profiles(id),
  doctor_id uuid references public.profiles(id),
  case_id uuid references public.ai_cases(id),
  status text default 'requested' check (status in ('requested','confirmed','in_progress','completed','cancelled')),
  scheduled_at timestamptz,
  started_at timestamptz,
  ended_at timestamptz,
  consultation_fee numeric,
  doctor_notes text,
  diagnosis text,
  agora_channel text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.10 prescriptions
create table public.prescriptions (
  id uuid primary key default uuid_generate_v4(),
  consultation_id uuid references public.consultations(id),
  patient_id uuid references public.profiles(id),
  doctor_id uuid references public.profiles(id),
  diagnosis text,
  notes text,
  dispensed boolean default false,
  dispensed_by_pharmacy_id uuid references public.pharmacy_profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.11 prescription_items
create table public.prescription_items (
  id uuid primary key default uuid_generate_v4(),
  prescription_id uuid references public.prescriptions(id) on delete cascade,
  medication_name text,
  dosage text,
  frequency text,
  duration text,
  quantity integer,
  instructions text,
  created_at timestamptz default now()
);

-- 4.12 orders
create table public.orders (
  id uuid primary key default uuid_generate_v4(),
  patient_id uuid references public.profiles(id),
  pharmacy_id uuid references public.pharmacy_profiles(id),
  status text default 'confirmed' check (status in ('confirmed','processing','shipped','delivered','cancelled')),
  total_amount numeric,
  delivery_address text,
  order_notes text,
  paystack_reference text,
  delivered_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.13 order_items
create table public.order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references public.orders(id) on delete cascade,
  medication_id uuid references public.medications(id),
  medication_name text,
  quantity integer,
  unit_price numeric,
  created_at timestamptz default now()
);

-- 4.14 medication_reminders
create table public.medication_reminders (
  id uuid primary key default uuid_generate_v4(),
  patient_id uuid references public.profiles(id),
  order_id uuid references public.orders(id),
  medication_name text,
  dosage text,
  frequency_label text,
  next_reminder_at timestamptz,
  last_taken_at timestamptz,
  status text default 'active' check (status in ('active','paused','completed')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4.15 nurse chat
create table public.nurse_chat_sessions (
  id uuid primary key default uuid_generate_v4(),
  patient_id uuid references public.profiles(id),
  nurse_id uuid references public.profiles(id),
  status text default 'active' check (status in ('active','closed')),
  duration_minutes numeric,
  charge_amount numeric,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.nurse_chat_messages (
  id uuid primary key default uuid_generate_v4(),
  session_id uuid references public.nurse_chat_sessions(id) on delete cascade,
  sender_type text check (sender_type in ('patient','nurse')),
  content text,
  created_at timestamptz default now()
);

-- 4.16 pharmacy chat
create table public.pharmacy_chat_sessions (
  id uuid primary key default uuid_generate_v4(),
  patient_id uuid references public.profiles(id),
  pharmacy_id uuid references public.pharmacy_profiles(id),
  status text default 'active' check (status in ('active','closed')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.pharmacy_chat_messages (
  id uuid primary key default uuid_generate_v4(),
  session_id uuid references public.pharmacy_chat_sessions(id) on delete cascade,
  sender_type text check (sender_type in ('patient','pharmacy')),
  content text,
  created_at timestamptz default now()
);

-- 4.17 doctor_availability
create table public.doctor_availability (
  id uuid primary key default uuid_generate_v4(),
  doctor_id uuid references public.doctor_profiles(id) on delete cascade,
  day_of_week integer check (day_of_week between 0 and 6),
  start_time time,
  end_time time,
  slot_duration_minutes integer default 30,
  created_at timestamptz default now()
);

-- 4.18 reports
create table public.reports (
  id uuid primary key default uuid_generate_v4(),
  reporter_id uuid references public.profiles(id),
  reported_type text check (reported_type in ('doctor','nurse','pharmacy')),
  reported_id uuid,
  reason text,
  description text,
  status text default 'open' check (status in ('open','reviewed','resolved')),
  created_at timestamptz default now()
);

-- 4.19 notifications
create table public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade,
  type text,
  title text,
  message text,
  read boolean default false,
  action_url text,
  created_at timestamptz default now()
);

-- 4.20 payout_ledger
create table public.payout_ledger (
  id uuid primary key default uuid_generate_v4(),
  nurse_id uuid references public.profiles(id),
  session_id uuid references public.nurse_chat_sessions(id),
  amount numeric,
  status text default 'pending' check (status in ('pending','payable','paid')),
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email);
  return new;
end; $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Adherence trigger: delivered order → adherence ai_case + notification (brief §6.6)
create or replace function public.handle_order_delivered()
returns trigger language plpgsql security definer set search_path = public as $$
declare new_case_id uuid;
begin
  if new.status = 'delivered' and old.status is distinct from 'delivered' then
    new.delivered_at := now();
    insert into public.ai_cases (patient_id, type, status, linked_order_id)
      values (new.patient_id, 'adherence', 'active', new.id)
      returning id into new_case_id;
    insert into public.ai_messages (case_id, role, content)
      values (new_case_id, 'assistant',
        'Your medication delivery just arrived. I''ll help you stay on track — want me to set up dose reminders?');
    insert into public.notifications (user_id, type, title, message, action_url)
      values (new.patient_id, 'adherence', 'Medication delivered',
        'Dio has started your adherence check-in.', '/patient/dio?case=' || new_case_id);
  end if;
  return new;
end; $$;

create trigger on_order_delivered
  before update on public.orders
  for each row execute function public.handle_order_delivered();

-- ============ RLS ============
alter table public.profiles enable row level security;
alter table public.patient_profiles enable row level security;
alter table public.doctor_profiles enable row level security;
alter table public.nurse_profiles enable row level security;
alter table public.pharmacy_profiles enable row level security;
alter table public.medications enable row level security;
alter table public.ai_cases enable row level security;
alter table public.ai_messages enable row level security;
alter table public.consultations enable row level security;
alter table public.prescriptions enable row level security;
alter table public.prescription_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.medication_reminders enable row level security;
alter table public.nurse_chat_sessions enable row level security;
alter table public.nurse_chat_messages enable row level security;
alter table public.pharmacy_chat_sessions enable row level security;
alter table public.pharmacy_chat_messages enable row level security;
alter table public.doctor_availability enable row level security;
alter table public.reports enable row level security;
alter table public.notifications enable row level security;
alter table public.payout_ledger enable row level security;

-- Own profile
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);

-- Patients own their data
create policy "own patient profile" on public.patient_profiles for all using (auth.uid() = id);
create policy "own cases" on public.ai_cases for all using (auth.uid() = patient_id);
create policy "own case messages" on public.ai_messages for all
  using (exists (select 1 from public.ai_cases c where c.id = case_id and c.patient_id = auth.uid()));
create policy "own reminders" on public.medication_reminders for all using (auth.uid() = patient_id);
create policy "own notifications" on public.notifications for all using (auth.uid() = user_id);
create policy "own reports" on public.reports for insert with check (auth.uid() = reporter_id);

-- Public read on verified + active providers only (brief §5.3)
create policy "public verified doctors" on public.doctor_profiles for select
  using (is_verified = true and is_active = true or auth.uid() = id);
create policy "public verified nurses" on public.nurse_profiles for select
  using (is_verified = true and is_active = true or auth.uid() = id);
create policy "public verified pharmacies" on public.pharmacy_profiles for select
  using (is_verified = true and is_active = true or auth.uid() = id);
create policy "own doctor profile write" on public.doctor_profiles for update using (auth.uid() = id);
create policy "own nurse profile write" on public.nurse_profiles for update using (auth.uid() = id);
create policy "own pharmacy profile write" on public.pharmacy_profiles for update using (auth.uid() = id);
create policy "provider self insert doctor" on public.doctor_profiles for insert with check (auth.uid() = id);
create policy "provider self insert nurse" on public.nurse_profiles for insert with check (auth.uid() = id);
create policy "provider self insert pharmacy" on public.pharmacy_profiles for insert with check (auth.uid() = id);

-- Medications: public read for live items from verified pharmacies; pharmacy manages own
create policy "public medications" on public.medications for select
  using (status = 'live' and exists (
    select 1 from public.pharmacy_profiles p
    where p.id = pharmacy_id and p.is_verified = true and p.is_active = true
  ) or auth.uid() = pharmacy_id);
create policy "pharmacy manages meds" on public.medications for all using (auth.uid() = pharmacy_id);

-- Consultations: participants only
create policy "consultation participants" on public.consultations for select
  using (auth.uid() = patient_id or auth.uid() = doctor_id);
create policy "patient books" on public.consultations for insert with check (auth.uid() = patient_id);
create policy "participants update" on public.consultations for update
  using (auth.uid() = patient_id or auth.uid() = doctor_id);

-- Prescriptions: patient reads own, doctor writes own
create policy "prescription read" on public.prescriptions for select
  using (auth.uid() = patient_id or auth.uid() = doctor_id);
create policy "doctor writes prescription" on public.prescriptions for insert with check (auth.uid() = doctor_id);
create policy "prescription items read" on public.prescription_items for select
  using (exists (select 1 from public.prescriptions p where p.id = prescription_id
    and (p.patient_id = auth.uid() or p.doctor_id = auth.uid())));

-- Orders: patient owns; pharmacy reads/updates assigned orders
create policy "patient orders" on public.orders for select using (auth.uid() = patient_id or auth.uid() = pharmacy_id);
create policy "patient creates order" on public.orders for insert with check (auth.uid() = patient_id);
create policy "pharmacy updates order" on public.orders for update using (auth.uid() = pharmacy_id);
create policy "order items read" on public.order_items for select
  using (exists (select 1 from public.orders o where o.id = order_id
    and (o.patient_id = auth.uid() or o.pharmacy_id = auth.uid())));
create policy "order items insert" on public.order_items for insert
  with check (exists (select 1 from public.orders o where o.id = order_id and o.patient_id = auth.uid()));

-- Chats: participants only
create policy "nurse chat participants" on public.nurse_chat_sessions for all
  using (auth.uid() = patient_id or auth.uid() = nurse_id);
create policy "nurse chat messages" on public.nurse_chat_messages for all
  using (exists (select 1 from public.nurse_chat_sessions s where s.id = session_id
    and (s.patient_id = auth.uid() or s.nurse_id = auth.uid())));
create policy "pharmacy chat participants" on public.pharmacy_chat_sessions for all
  using (auth.uid() = patient_id or auth.uid() = pharmacy_id);
create policy "pharmacy chat messages" on public.pharmacy_chat_messages for all
  using (exists (select 1 from public.pharmacy_chat_sessions s where s.id = session_id
    and (s.patient_id = auth.uid() or s.pharmacy_id = auth.uid())));

-- Availability: public read, doctor manages own
create policy "availability read" on public.doctor_availability for select using (true);
create policy "doctor manages availability" on public.doctor_availability for all using (auth.uid() = doctor_id);

-- Payouts: nurse reads own
create policy "nurse payouts" on public.payout_ledger for select using (auth.uid() = nurse_id);
