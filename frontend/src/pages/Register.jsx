import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Activity, Mail, Lock, User, ArrowRight, Check } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            login(name || 'Guest User');
            navigate('/dashboard');
        }, 1000);
    };

    const features = [
        'AI-powered health insights',
        'Easy appointment booking',
        'Secure health records',
        '24/7 virtual assistant'
    ];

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
                position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(34,197,94,0.12) 0%, transparent 70%)',
                top: '-150px', left: '-150px', pointerEvents: 'none'
            }} />
            <div style={{
                position: 'absolute', width: '400px', height: '400px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(14,165,233,0.1) 0%, transparent 70%)',
                bottom: '-100px', right: '-100px', pointerEvents: 'none'
            }} />

            <div style={{ display: 'flex', gap: '3rem', alignItems: 'center', maxWidth: '900px', width: '100%' }}>
                {/* Left Side — Feature List (hidden on mobile) */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="hidden md:block"
                    style={{ flex: 1 }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <div style={{
                            width: '44px', height: '44px', borderRadius: '12px',
                            background: 'linear-gradient(135deg, #0ea5e9, #22c55e)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Activity size={24} color="white" />
                        </div>
                        <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white' }}>CareBot AI</span>
                    </div>

                    <h2 style={{ color: 'white', fontSize: '2rem', fontWeight: '700', lineHeight: 1.3, marginBottom: '1rem' }}>
                        Your health journey<br />
                        <span style={{ background: 'linear-gradient(to right, #0ea5e9, #22c55e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            starts here.
                        </span>
                    </h2>

                    <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                        Join thousands of users managing their health with AI-powered insights and seamless appointment booking.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                        {features.map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
                                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
                            >
                                <div style={{
                                    width: '28px', height: '28px', borderRadius: '50%',
                                    background: 'rgba(34, 197, 94, 0.15)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0
                                }}>
                                    <Check size={14} color="#22c55e" />
                                </div>
                                <span style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>{feature}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Right Side — Registration Form */}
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
                    <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
                        {/* Logo on mobile only */}
                        <div className="md:hidden" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                            <div style={{
                                width: '36px', height: '36px', borderRadius: '10px',
                                background: 'linear-gradient(135deg, #0ea5e9, #22c55e)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <Activity size={20} color="white" />
                            </div>
                            <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'white' }}>CareBot AI</span>
                        </div>
                        <h2 style={{ color: 'white', fontSize: '1.5rem', fontWeight: '700' }}>Create your account</h2>
                        <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.25rem' }}>Start your free healthcare companion</p>
                    </div>

                    {/* Demo Banner */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        style={{
                            background: 'rgba(34, 197, 94, 0.1)',
                            border: '1px solid rgba(34, 197, 94, 0.2)',
                            borderRadius: '0.75rem',
                            padding: '0.75rem 1rem',
                            marginBottom: '1.5rem',
                            textAlign: 'center'
                        }}
                    >
                        <p style={{ color: '#4ade80', fontSize: '0.8rem', fontWeight: '500' }}>
                            🎯 Demo Mode — Fill in anything & click "Create Account"
                        </p>
                    </motion.div>

                    <form onSubmit={handleSubmit}>
                        {/* Name */}
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: '500', marginBottom: '0.4rem' }}>
                                Full Name
                            </label>
                            <div style={{ position: 'relative' }}>
                                <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                                <input
                                    type="text"
                                    id="register-name"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    style={{
                                        width: '100%', padding: '0.7rem 0.75rem 0.7rem 2.5rem',
                                        background: 'rgba(15, 23, 42, 0.6)',
                                        border: '1px solid rgba(148, 163, 184, 0.15)',
                                        borderRadius: '0.75rem', color: 'white', fontSize: '0.95rem',
                                        outline: 'none', transition: 'border-color 0.2s',
                                        boxSizing: 'border-box'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(148,163,184,0.15)'}
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: '500', marginBottom: '0.4rem' }}>
                                Email Address
                            </label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                                <input
                                    type="email"
                                    id="register-email"
                                    placeholder="john@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={{
                                        width: '100%', padding: '0.7rem 0.75rem 0.7rem 2.5rem',
                                        background: 'rgba(15, 23, 42, 0.6)',
                                        border: '1px solid rgba(148, 163, 184, 0.15)',
                                        borderRadius: '0.75rem', color: 'white', fontSize: '0.95rem',
                                        outline: 'none', transition: 'border-color 0.2s',
                                        boxSizing: 'border-box'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(148,163,184,0.15)'}
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: '500', marginBottom: '0.4rem' }}>
                                Password
                            </label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                                <input
                                    type="password"
                                    id="register-password"
                                    placeholder="Min. 8 characters"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    style={{
                                        width: '100%', padding: '0.7rem 0.75rem 0.7rem 2.5rem',
                                        background: 'rgba(15, 23, 42, 0.6)',
                                        border: '1px solid rgba(148, 163, 184, 0.15)',
                                        borderRadius: '0.75rem', color: 'white', fontSize: '0.95rem',
                                        outline: 'none', transition: 'border-color 0.2s',
                                        boxSizing: 'border-box'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#22c55e'}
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
                                background: 'linear-gradient(135deg, #22c55e, #16a34a)',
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
                                <>Create Account <ArrowRight size={18} /></>
                            )}
                        </motion.button>
                    </form>

                    {/* Terms */}
                    <p style={{ textAlign: 'center', marginTop: '1.25rem', color: '#64748b', fontSize: '0.75rem', lineHeight: 1.5 }}>
                        By creating an account, you agree to our{' '}
                        <span style={{ color: '#94a3b8', cursor: 'pointer' }}>Terms of Service</span>{' '}
                        and{' '}
                        <span style={{ color: '#94a3b8', cursor: 'pointer' }}>Privacy Policy</span>
                    </p>

                    {/* Footer */}
                    <p style={{ textAlign: 'center', marginTop: '1.25rem', color: '#64748b', fontSize: '0.85rem' }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{ color: '#0ea5e9', fontWeight: '600', textDecoration: 'none' }}>
                            Sign in
                        </Link>
                    </p>
                </motion.div>
            </div>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
};

export default Register;
