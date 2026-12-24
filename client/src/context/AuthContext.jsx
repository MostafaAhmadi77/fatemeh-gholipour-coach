// Who is logged in. `session` = { role: 'coach' | 'athlete', name, athleteId? }.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { clearStoredSession, getStoredAuth, storeAuth } from './sessionStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const [session, setSession] = useState(() => getStoredAuth()?.session ?? null);

  const signIn = useCallback(({ token, session: newSession }) => {
    storeAuth({ token, session: newSession });
    setSession(newSession);
  }, []);

  const signOut = useCallback(() => {
    clearStoredSession();
    setSession(null);
    queryClient.clear();
  }, [queryClient]);

  // httpClient fires this event when the server says the token expired
  useEffect(() => {
    const onExpired = () => setSession(null);
    window.addEventListener('fz-session-expired', onExpired);
    return () => window.removeEventListener('fz-session-expired', onExpired);
  }, []);

  const value = useMemo(() => ({ session, signIn, signOut }), [session, signIn, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
