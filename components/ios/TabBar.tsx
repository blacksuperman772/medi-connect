"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CareIcon,
  ChatIcon,
  HomeIcon,
  MedsIcon,
  ProfileIcon,
} from "./icons";

/**
 * UITabBar. 49pt above the home indicator, 25pt glyphs, 10pt labels.
 * The selected tab swaps to the filled glyph and the tint, which is the
 * whole of the state change — no pill, no underline.
 */
const TABS = [
  { href: "/app", label: "Home", Icon: HomeIcon },
  { href: "/app/dio", label: "Dio", Icon: ChatIcon },
  { href: "/app/care", label: "Care", Icon: CareIcon },
  { href: "/app/meds", label: "Meds", Icon: MedsIcon },
  { href: "/app/profile", label: "Profile", Icon: ProfileIcon },
];

export default function TabBar() {
  const pathname = usePathname();

  return (
    <nav
      className="material-bar hairline-t absolute inset-x-0 bottom-0 z-40 pb-safe"
      aria-label="Main"
    >
      <ul className="flex" style={{ height: "var(--tabbar-h)" }}>
        {TABS.map(({ href, label, Icon }) => {
          // "/app" must match exactly or it stays lit on every tab.
          const active = href === "/app" ? pathname === href : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className="pressable-dim flex h-full flex-col items-center justify-center gap-[3px]"
                style={{ color: active ? "var(--tint)" : "var(--label-secondary)" }}
              >
                <Icon size={24} filled={active} />
                <span
                  style={{
                    fontSize: 10,
                    lineHeight: "12px",
                    fontWeight: active ? 700 : 500,
                    letterSpacing: "0.005em",
                  }}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
