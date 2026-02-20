import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Activity } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{
            backgroundColor: 'white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.08)',
            padding: '0.75rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <Link to="/dashboard" style={{
                fontSize: '1.35rem',
                fontWeight: 'bold',
                color: 'var(--primary-color)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
            }}>
                <Activity size={22} /> CareBot AI
            </Link>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <span style={{
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                    color: '#475569', fontSize: '0.9rem', fontWeight: '500'
                }}>
                    <User size={16} /> {user?.name}
                </span>
                <button
                    onClick={handleLogout}
                    className="btn btn-secondary"
                    style={{
                        display: 'flex', alignItems: 'center', gap: '0.4rem',
                        padding: '0.4rem 0.75rem', fontSize: '0.85rem'
                    }}
                >
                    <LogOut size={15} /> Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
