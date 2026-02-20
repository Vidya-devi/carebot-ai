import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, HeartPulse } from 'lucide-react';

const Home = () => {
    return (
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1rem', background: 'linear-gradient(to right, #0ea5e9, #22c55e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Your AI-Powered Healthcare Companion
                </h1>
                <p style={{ fontSize: '1.25rem', color: '#64748b', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                    Experience the future of healthcare with our intelligent assistant.
                    Manage appointments, consult with AI, and track your health seamlessly.
                </p>
                <Link to="/dashboard" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>
                    Start Using Now
                </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ marginTop: '4rem' }}>
                {[
                    { icon: <Activity size={32} color="#0ea5e9" />, title: "AI Diagnosis Support", text: "Instant health insights powered by advanced AI." },
                    { icon: <ShieldCheck size={32} color="#22c55e" />, title: "Secure & Private", text: "Your health data is encrypted and protected." },
                    { icon: <HeartPulse size={32} color="#ef4444" />, title: "24/7 Availability", text: "Access healthcare assistance anytime, anywhere." }
                ].map((feature, index) => (
                    <motion.div
                        key={index}
                        className="card"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 * index, duration: 0.5 }}
                        style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
                    >
                        {feature.icon}
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{feature.title}</h3>
                        <p style={{ color: '#64748b' }}>{feature.text}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Home;
