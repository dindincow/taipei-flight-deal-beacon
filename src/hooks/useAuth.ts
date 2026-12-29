import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";

import { supabase } from "@/integrations/supabase/client";

type AuthState = {
  user: User | null;
  loading: boolean;
};

export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({ user: null, loading: true });

  useEffect(() => {
    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "SIGNED_OUT") {
        setState({ user: null, loading: false });
        return;
      }
      if (session?.user) {
        setState({ user: session.user, loading: false });
      }
    });

    void supabase.auth
      .getUser()
      .then(({ data, error }) => {
        if (!active) return;
        setState({ user: error ? null : data.user, loading: false });
      })
      .catch(() => {
        if (active) setState({ user: null, loading: false });
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return state;
}
