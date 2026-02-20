import { createContext, useState, useContext } from 'react';
import { toast } from 'react-toastify';

const AuthContext = createContext();

// eslint-disable-next-line react/prop-types
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading] = useState(false);

    const login = (nameOrEmail) => {
        const guestUser = {
            name: nameOrEmail || 'Guest User',
            email: 'guest@carebot.ai',
            token: 'guest-token',
            role: 'patient'
        };
        setUser(guestUser);
        toast.success(`Welcome, ${guestUser.name}!`);
    };

    const register = (name) => {
        login(name || 'New User');
    };

    const logout = () => {
        setUser(null);
        toast.info('Logged out successfully');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
