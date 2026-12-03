import type { Metadata } from "next";
import "../ios.css";
import TabBar from "@/components/ios/TabBar";
import AuthGate from "@/components/ios/AuthGate";

export const metadata: Metadata = {
  title: "MediConnect",
};

/**
 * The app shell.
 *
 * On a phone it fills the viewport edge to edge, with the page itself locked
 * (only the screen's own scroller moves) so the bars stay put the way native
 * ones do. From 600px up it is centred in a device frame — a full-bleed phone
 * UI stretched across a desktop monitor reads as a broken website, not an app.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="ios fixed inset-0 flex items-center justify-center overflow-hidden bg-[#e8e8ed] sm:bg-[#1c1c1e]">
      <div
        className="relative flex h-full w-full flex-col overflow-hidden bg-[var(--sys-bg-secondary)] sm:h-[min(932px,96vh)] sm:w-[430px] sm:rounded-[44px] sm:shadow-[0_40px_90px_-20px_rgba(0,0,0,.6)] sm:ring-[10px] sm:ring-black"
      >
        <AuthGate>
          <main className="relative flex-1 overflow-hidden">{children}</main>
          <TabBar />
        </AuthGate>
      </div>
    </div>
  );
}
