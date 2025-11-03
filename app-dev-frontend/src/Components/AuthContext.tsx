import React, { createContext, useContext, useState, type ReactNode } from 'react';

interface User {
    id: string;
    name: string;
    email: string;
    role: 'GURU' | 'PENTADBIR' | 'DEVELOPER';
}

interface LoginCredentials {
    email: string;
    password: string;
}

interface AuthContextType {
    user: User | null;
    login: (body: LoginCredentials) => Promise<void>;
    hasRole: (role: string) => boolean;
} 

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
    const context = useContext(AuthContext);
    if(!context) {
        throw new Error("Error");
    }
    return context;
}

export function AuthProvider({ children }: {children: ReactNode}) {
    const [user, setUser] = useState<User | null>(null);

    async function login(body: LoginCredentials) {
        const response = await fetch('http://localhost:3000/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        })

        if(!response.ok) {
            throw new Error('Invalid credentials');
        }

        const {token, user} = await response.json();
        setUser(user);
        localStorage.setItem('jwt-token', token);
    }

    function hasRole(role: string) {
        return user?.role === role;
    }

    return(
        <AuthContext.Provider value={{
            user,
            login,
            hasRole,
        }}>
            {children}
        </AuthContext.Provider>
    );
}