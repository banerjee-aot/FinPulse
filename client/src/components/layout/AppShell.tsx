import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Terminal,
  Sun,
  Moon,
  Monitor,
  LogOut,
  Sparkles,
  RefreshCw,
  Eye,
  EyeOff,
  Bell,
  Plus,
  Copy,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CursorRippleOverlay } from "@/components/layout/CursorRippleOverlay";
import { ReloadOverlay } from "@/components/layout/ReloadOverlay";
import { ToastStack } from "@/components/layout/ToastStack";
import { LegalPrivacyModal } from "@/components/legal/LegalPrivacyModal";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleCursorRipple } from "@/store/slices/themeSlice";
import {
  markAllNotificationsRead,
  openLegalModal,
  pushToast,
  setAddCardModalOpen,
  startReload,
  stopReload,
  togglePrivacy,
} from "@/store/slices/uiSlice";
import type { UserRole } from "@/types/finance";

export function AppShell() {
  const navigate = useNavigate();
  const { user, switchRole, signOut } = useAuth();
  const { mode, setMode } = useTheme();
  const dispatch = useAppDispatch();
  const rippleOn = useAppSelector((s) => s.theme.cursorRippleEnabled);
  const { privacyHidden, notifications } = useAppSelector((s) => s.ui);
  const actionCount = useAppSelector((s) => s.finance.auditLog.length);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const triggerSyncReload = () => {
    dispatch(startReload("Refreshing UK Accounts..."));
    window.setTimeout(() => {
      dispatch(stopReload());
      dispatch(pushToast("Accounts synced with UK Faster Payments"));
    }, 620);
  };

  const handleSignOut = () => {
    dispatch(startReload("Signing out securely..."));
    window.setTimeout(() => {
      signOut();
      dispatch(stopReload());
      navigate("/auth");
    }, 520);
  };

  return (
    <div className="min-h-dvh bg-(--surface-page) pb-20 text-(--text-primary) lg:pb-0">
      <CursorRippleOverlay />
      <ReloadOverlay />
      <LegalPrivacyModal />
      <ToastStack />

      <div className="mx-auto flex max-w-360 flex-col gap-4 p-3 sm:gap-5 sm:p-5 lg:flex-row">
        {/* Desktop Sidebar (hidden on mobile; compact bar on tablet; full sticky rail on lg+) */}
        <aside className="hidden w-full shrink-0 flex-col justify-between rounded-4xl bg-brand-black p-5 text-brand-white shadow-xl sm:flex lg:sticky lg:top-5 lg:h-[calc(100vh-2.5rem)] lg:w-64">
          <div className="space-y-5">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-2xl bg-brand-lime text-lg font-black text-brand-black">
                  £
                </div>
                <div>
                  <p className="text-base font-extrabold leading-none">
                    FinPulse
                  </p>
                  <p className="mt-1 text-[11px] text-neutral-400">
                    Private Banking · UK
                  </p>
                </div>
              </div>
              <Badge variant="lime">GBP</Badge>
            </div>

            <nav className="flex flex-row gap-1.5 lg:flex-col">
              {[
                { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
                {
                  to: "/client-portal",
                  label: "Client Wealth",
                  icon: Briefcase,
                },
                {
                  to: "/dev-console",
                  label: "Developer",
                  icon: Terminal,
                  badge: actionCount,
                },
              ].map(({ to, label, icon: Icon, badge }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex flex-1 items-center justify-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-all lg:flex-none lg:justify-start ${
                      isActive
                        ? "bg-brand-lime text-brand-black font-bold"
                        : "text-neutral-300 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  <Icon className="size-4 shrink-0" />
                  <span>{label}</span>
                  {badge !== undefined && (
                    <span className="ml-auto hidden rounded-full bg-brand-lime px-1.5 py-0.5 font-mono text-[11px] font-bold text-brand-black lg:inline">
                      {badge}
                    </span>
                  )}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={handleSignOut}
                className="flex items-center justify-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-neutral-400 transition hover:bg-white/10 hover:text-white lg:justify-start"
              >
                <LogOut className="size-4" />
                <span>Sign Out</span>
              </button>
            </nav>

            <div className="hidden rounded-2xl border border-white/10 bg-white/5 p-3.5 lg:block">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-lime text-xs font-extrabold text-brand-black">
                  {user?.avatarInitials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold">{user?.name}</p>
                  <p className="text-[11px] capitalize text-neutral-400">
                    {user?.role} Account
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-black/60 px-3 py-2">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                    Account ID
                  </p>
                  <p className="font-mono text-[11px] font-bold text-brand-lime">
                    {user?.uniqueId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (user?.uniqueId)
                      navigator.clipboard?.writeText(user.uniqueId);
                    dispatch(pushToast(`Copied ${user?.uniqueId}`));
                  }}
                  className="rounded-lg p-1.5 text-neutral-400 hover:bg-white/10 hover:text-brand-lime"
                >
                  <Copy className="size-3.5" />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1">
                {(["user", "client", "developer"] as UserRole[]).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => {
                      switchRole(role);
                      navigate(
                        role === "client"
                          ? "/client-portal"
                          : role === "developer"
                            ? "/dev-console"
                            : "/dashboard",
                      );
                    }}
                    className={`rounded-full py-1 text-[11px] font-bold uppercase transition ${
                      user?.role === role
                        ? "bg-brand-lime text-brand-black"
                        : "bg-white/10 text-neutral-300 hover:bg-white/20"
                    }`}
                  >
                    {role === "developer" ? "dev" : role}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
            <div className="flex rounded-full bg-white/10 p-1">
              {(
                [
                  { id: "light", icon: Sun },
                  { id: "dark", icon: Moon },
                  { id: "system", icon: Monitor },
                ] as const
              ).map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
                  className={`rounded-full p-1.5 transition ${mode === id ? "bg-brand-lime text-brand-black" : "text-neutral-300 hover:text-white"}`}
                >
                  <Icon className="size-3.5" />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => dispatch(toggleCursorRipple())}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                rippleOn
                  ? "bg-brand-lime/20 text-brand-lime"
                  : "bg-white/10 text-neutral-400"
              }`}
            >
              <Sparkles className="size-3.5" />
              <span>{rippleOn ? "Ripple On" : "Ripple Off"}</span>
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1 space-y-4 sm:space-y-5">
          {/* Adaptive Header Bar (Mobile + Tablet + Desktop) */}
          <header className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-(--border-subtle) bg-(--surface-card) px-4 py-3.5 shadow-xs sm:px-6 sm:py-4">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-brand-lime font-black text-brand-black sm:hidden">
                £
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg font-extrabold tracking-tight sm:text-2xl">
                    Good evening, {user?.name.split(" ")[0]}
                  </h1>
                  <span className="hidden rounded-full bg-(--surface-muted) px-3 py-0.5 font-mono text-[11px] font-semibold text-(--text-primary) md:inline-flex">
                    {user?.ukSortCode} · {user?.ukAccountNumber}
                  </span>
                </div>
                <p className="text-[11px] text-(--text-muted) sm:text-xs">
                  UK accounts, radial analytics &amp; Faster Payments
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Mobile Theme Cycle Button */}
              <button
                type="button"
                onClick={() =>
                  setMode(
                    mode === "light"
                      ? "dark"
                      : mode === "dark"
                        ? "system"
                        : "light",
                  )
                }
                className="flex size-9 items-center justify-center rounded-full bg-(--surface-muted) text-(--text-primary) transition hover:bg-brand-lime hover:text-brand-black sm:hidden"
                title="Switch theme"
              >
                {mode === "dark" ? (
                  <Moon className="size-4" />
                ) : mode === "light" ? (
                  <Sun className="size-4" />
                ) : (
                  <Monitor className="size-4" />
                )}
              </button>
              <button
                type="button"
                onClick={triggerSyncReload}
                className="flex size-9 items-center justify-center rounded-full bg-(--surface-muted) text-(--text-primary) transition hover:bg-brand-lime hover:text-brand-black"
                title="Sync & Reload"
              >
                <RefreshCw className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  dispatch(togglePrivacy());
                  dispatch(
                    pushToast(
                      privacyHidden ? "Balances visible" : "Balances hidden",
                    ),
                  );
                }}
                className="flex size-9 items-center justify-center rounded-full bg-(--surface-muted) text-(--text-primary) transition hover:bg-brand-lime hover:text-brand-black"
                title="Hide or reveal balances"
              >
                {privacyHidden ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((o) => !o)}
                  className="relative flex size-9 items-center justify-center rounded-full bg-(--surface-muted) text-(--text-primary) transition hover:bg-brand-lime hover:text-brand-black"
                >
                  <Bell className="size-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-brand-black ring-2 ring-brand-lime" />
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute top-12 right-0 z-40 w-72 rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-4 shadow-2xl sm:w-80">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold">
                        Activity Alerts
                      </span>
                      <button
                        type="button"
                        onClick={() => dispatch(markAllNotificationsRead())}
                        className="text-[11px] font-bold text-(--text-muted) hover:text-brand-lime"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="mt-3 space-y-2 text-xs">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`rounded-2xl p-2.5 ${n.unread ? "bg-(--surface-muted)" : "opacity-70"}`}
                        >
                          <div className="flex justify-between font-bold">
                            <span>{n.title}</span>
                            <span className="text-[11px] opacity-60">
                              {n.time}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] opacity-80">
                            {n.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <Button
                size="sm"
                onClick={() => dispatch(setAddCardModalOpen(true))}
              >
                <Plus className="size-3.5" />{" "}
                <span className="hidden sm:inline">Add Card</span>
              </Button>
            </div>
          </header>

          <Outlet />

          {/* Detailed Production UK Footer */}
          <footer className="rounded-3xl border border-(--border-subtle) bg-(--surface-card) px-6 py-5 text-xs text-(--text-muted)">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-extrabold text-(--text-primary)">
                  FinPulse UK Technologies Ltd
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed">
                  © 2026 FinPulse UK Technologies Ltd. All rights reserved.
                  Registered in England &amp; Wales (Company No. 14928371) · ICO
                  Reg. ZB849201 · 25 Cabot Square, Canary Wharf, London E14 4QZ.
                  Eligible deposits protected up to £85,000 by FSCS.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => dispatch(openLegalModal("privacy"))}
                  className="hover:text-(--text-primary)"
                >
                  UK GDPR Privacy
                </button>
                <button
                  type="button"
                  onClick={() => dispatch(openLegalModal("terms"))}
                  className="hover:text-(--text-primary)"
                >
                  Bank Terms
                </button>
                <button
                  type="button"
                  onClick={() => dispatch(openLegalModal("fscs"))}
                  className="hover:text-(--text-primary)"
                >
                  FSCS Protection
                </button>
                <button
                  type="button"
                  onClick={() => dispatch(openLegalModal("cookies"))}
                  className="hover:text-(--text-primary)"
                >
                  Cookies
                </button>
              </div>
            </div>
          </footer>
        </main>
      </div>

      {/* Dedicated Mobile Bottom Dock Navigation (< 640px) */}
      <nav className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-around rounded-full border border-white/15 bg-brand-black/95 px-2 py-2 text-brand-white shadow-2xl backdrop-blur-md sm:hidden">
        {[
          { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
          { to: "/client-portal", label: "Wealth", icon: Briefcase },
          { to: "/dev-console", label: "Dev", icon: Terminal },
        ].map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                isActive ? "bg-brand-lime text-brand-black" : "text-neutral-300"
              }`
            }
          >
            <Icon className="size-4" />
            <span>{label}</span>
          </NavLink>
        ))}
        <button
          type="button"
          onClick={handleSignOut}
          className="flex items-center gap-1 rounded-full px-3 py-2 text-xs font-bold text-neutral-400"
        >
          <LogOut className="size-4" />
        </button>
      </nav>
    </div>
  );
}
