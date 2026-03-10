import { createContext, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
interface AuthType {
    user: any
}
const AuthContext = createContext<AuthType | null>(null);

export const AuthProvider = ({ children }: any) => {
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            const decoded = jwtDecode(token);
            setUser(decoded);
        }
    }, []);

    return (
        <AuthContext.Provider value={{user}} >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};