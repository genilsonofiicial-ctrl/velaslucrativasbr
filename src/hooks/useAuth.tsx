import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";

import { billingEnvironment } from "@/lib/billing";
import { supabase } from "@/integrations/supabase/client";

type Plan = "free" | "pro";

interface AuthState {
  session: Session | null;
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  plan: Plan | null;
  isRecovery: boolean;
  clearRecovery: () => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [isRecovery, setIsRecovery] = useState(false);

  // Session listener first, then read the current session.
  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event, next) => {
      setSession(next);
      if (event === "PASSWORD_RECOVERY") {
        setIsRecovery(true);
        if (typeof window !== "undefined" && window.location.pathname !== "/reset-password") {
          void router.navigate({ to: "/reset-password", replace: true });
        }
      } else if (event === "SIGNED_OUT") {
        setIsRecovery(false);
      }
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        router.invalidate();
        if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
      }
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, [router, queryClient]);

  const userId = session?.user.id;

  // Role and plan are read from the database, never from client-editable data.
  useEffect(() => {
    if (!userId) {
      setIsAdmin(false);
      setPlan(null);
      return;
    }
    let active = true;
    const refresh = () => Promise.all([
      supabase.rpc("has_role", { _user_id: userId, _role: "admin" }),
      supabase.rpc("has_paid_access", { _user_id: userId, _env: billingEnvironment() }),
    ]).then(([role, profile]) => {
      if (!active) return;
      setIsAdmin(role.data === true);
      setPlan(profile.data === true ? "pro" : "free");
    });
    void refresh();
    const timer = setInterval(refresh, 15000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [userId]);

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    router.navigate({ to: "/entrar", replace: true });
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        loading,
        isAdmin,
        plan,
        isRecovery,
        clearRecovery: () => setIsRecovery(false),
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  return ctx;
}
