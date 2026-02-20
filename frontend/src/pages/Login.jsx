import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Activity, Mail, Lock, ArrowRight } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('guest@carebot.ai');
    const [password, setPassword] = useState('••••••••');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate a brief loading state for realism
        setTimeout(() => {
            login(email);
            navigate('/dashboard');
        }, 800);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
            padding: '1rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Glow Effects */}
            <div style={{
                position: 'absolute', width: '400px', height: '400px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(14,165,233,0.15) 0%, transparent 70%)',
                top: '-100px', right: '-100px', pointerEvents: 'none'
            }} />
            <div style={{
                position: 'absolute', width: '300px', height: '300px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 70%)',
                bottom: '-50px', left: '-50px', pointerEvents: 'none'
            }} />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{
                    width: '100%',
                    maxWidth: '420px',
                    background: 'rgba(30, 41, 59, 0.8)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '1.25rem',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                    boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
                    padding: '2.5rem',
                }}
            >
                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                            marginBottom: '0.75rem'
                        }}
                    >
                        <div style={{
                            width: '44px', height: '44px', borderRadius: '12px',
                            background: 'linear-gradient(135deg, #0ea5e9, #22c55e)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Activity size={24} color="white" />
                        </div>
                        <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white' }}>CareBot AI</span>
                    </motion.div>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Welcome back! Sign in to continue.</p>
                </div>

                {/* Demo Banner */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    style={{
                        background: 'rgba(14, 165, 233, 0.1)',
                        border: '1px solid rgba(14, 165, 233, 0.2)',
                        borderRadius: '0.75rem',
                        padding: '0.75rem 1rem',
                        marginBottom: '1.5rem',
                        textAlign: 'center'
                    }}
                >
                    <p style={{ color: '#38bdf8', fontSize: '0.8rem', fontWeight: '500' }}>
                        🎯 Demo Mode — Click "Sign In" to explore the app
                    </p>
                </motion.div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: '500', marginBottom: '0.5rem' }}>
                            Email Address
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                            <input
                                type="email"
                                id="login-email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={{
                                    width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                                    background: 'rgba(15, 23, 42, 0.6)',
                                    border: '1px solid rgba(148, 163, 184, 0.15)',
                                    borderRadius: '0.75rem', color: 'white', fontSize: '0.95rem',
                                    outline: 'none', transition: 'border-color 0.2s',
                                    boxSizing: 'border-box'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                                onBlur={(e) => e.target.style.borderColor = 'rgba(148,163,184,0.15)'}
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <label style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: '500' }}>
                                Password
                            </label>
                            <span style={{ color: '#0ea5e9', fontSize: '0.8rem', cursor: 'pointer' }}>Forgot password?</span>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                            <input
                                type="password"
                                id="login-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{
                                    width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                                    background: 'rgba(15, 23, 42, 0.6)',
                                    border: '1px solid rgba(148, 163, 184, 0.15)',
                                    borderRadius: '0.75rem', color: 'white', fontSize: '0.95rem',
                                    outline: 'none', transition: 'border-color 0.2s',
                                    boxSizing: 'border-box'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                                onBlur={(e) => e.target.style.borderColor = 'rgba(148,163,184,0.15)'}
                            />
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isLoading}
                        style={{
                            width: '100%', padding: '0.85rem',
                            background: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
                            color: 'white', border: 'none', borderRadius: '0.75rem',
                            fontSize: '1rem', fontWeight: '600', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                            opacity: isLoading ? 0.7 : 1,
                            transition: 'opacity 0.2s'
                        }}
                    >
                        {isLoading ? (
                            <div style={{
                                width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)',
                                borderTopColor: 'white', borderRadius: '50%',
                                animation: 'spin 0.6s linear infinite'
                            }} />
                        ) : (
                            <>Sign In <ArrowRight size={18} /></>
                        )}
                    </motion.button>
                </form>

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', margin: '1.5rem 0', gap: '0.75rem' }}>
                    <div style={{ flex: 1, height: '1px', background: 'rgba(148,163,184,0.15)' }} />
                    <span style={{ color: '#64748b', fontSize: '0.8rem' }}>or</span>
                    <div style={{ flex: 1, height: '1px', background: 'rgba(148,163,184,0.15)' }} />
                </div>

                {/* Social Buttons */}
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {['Google', 'GitHub'].map((provider) => (
                        <button
                            key={provider}
                            onClick={(e) => { e.preventDefault(); login('demo'); navigate('/dashboard'); }}
                            style={{
                                flex: 1, padding: '0.65rem', background: 'rgba(15, 23, 42, 0.6)',
                                border: '1px solid rgba(148, 163, 184, 0.15)', borderRadius: '0.75rem',
                                color: '#cbd5e1', fontSize: '0.85rem', fontWeight: '500',
                                cursor: 'pointer', transition: 'background 0.2s'
                            }}
                            onMouseOver={(e) => e.target.style.background = 'rgba(30, 41, 59, 0.8)'}
                            onMouseOut={(e) => e.target.style.background = 'rgba(15, 23, 42, 0.6)'}
                        >
                            {provider}
                        </button>
                    ))}
                </div>

                {/* Footer */}
                <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#64748b', fontSize: '0.85rem' }}>
                    Don't have an account?{' '}
                    <Link to="/register" style={{ color: '#0ea5e9', fontWeight: '600', textDecoration: 'none' }}>
                        Create account
                    </Link>
                </p>
            </motion.div>

            {/* Spinner animation */}
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
};

export default Login;
