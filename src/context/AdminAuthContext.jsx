import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged, getIdTokenResult, signOut } from "firebase/auth";
import { auth } from "../services/firebase/firebase";

export const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setLoading(true);

      try {
        if (!currentUser) {
          setUser(null);
          setIsAdmin(false);
          return;
        }

        const tokenResult = await getIdTokenResult(currentUser, true);
        const hasAdminClaim = tokenResult.claims.admin === true;

        setUser(currentUser);
        setIsAdmin(hasAdminClaim);

        if (!hasAdminClaim) {
          await signOut(auth);
          setUser(null);
          setIsAdmin(false);
        }
      } catch (error) {
        console.error("Admin authentication error:", error);
        setUser(null);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  async function logout() {
    await signOut(auth);
    setUser(null);
    setIsAdmin(false);
  }

  return (
    <AdminAuthContext.Provider value={{ user, isAdmin, loading, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}
