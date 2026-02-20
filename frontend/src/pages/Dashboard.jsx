import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Chatbot from '../components/Chatbot';
import AppointmentForm from '../components/AppointmentForm';
import { motion } from 'framer-motion';
import { Calendar, MessageSquare } from 'lucide-react';
import api from '../services/api';

const Dashboard = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [activeTab, setActiveTab] = useState('appointments');

    const fetchAppointments = async () => {
        try {
            const data = await api.getMyAppointments();
            setAppointments(data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
        }
    };

    useEffect(() => {
        if (user) {
            fetchAppointments();
        }
    }, [user]);

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <motion.h1
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginBottom: '2rem', fontSize: '2rem', fontWeight: '700' }}
            >
                Welcome, {user?.name} 👋
            </motion.h1>

            <div className="grid grid-cols-1 grid-cols-2 gap-4">
                {/* Left Column */}
                <div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <button
                            className={`btn ${activeTab === 'appointments' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setActiveTab('appointments')}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <Calendar size={16} /> Appointments
                        </button>
                        <button
                            className={`btn ${activeTab === 'chat' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setActiveTab('chat')}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <MessageSquare size={16} /> AI Assistant
                        </button>
                    </div>

                    {activeTab === 'appointments' ? (
                        <motion.div
                            key="appointments"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <AppointmentForm onAppointmentCreated={fetchAppointments} />

                                <h3 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontWeight: '600' }}>
                                    Recent Appointments
                                </h3>
                                {appointments.length === 0 ? (
                                    <div className="card" style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
                                        <Calendar size={40} style={{ margin: '0 auto 0.75rem' }} />
                                        <p>No appointments yet. Book one above!</p>
                                    </div>
                                ) : (
                                    appointments.map((appt) => (
                                        <div
                                            key={appt._id}
                                            className="card"
                                            style={{
                                                padding: '1rem',
                                                borderLeft: '4px solid var(--primary-color)',
                                            }}
                                        >
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <div>
                                                    <h4 style={{ fontWeight: '600' }}>{appt.doctor}</h4>
                                                    <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                                                        {new Date(appt.appointmentDate).toLocaleString()}
                                                    </p>
                                                    <p style={{ marginTop: '0.5rem' }}>{appt.reason}</p>
                                                </div>
                                                <span
                                                    style={{
                                                        padding: '0.25rem 0.75rem',
                                                        borderRadius: '999px',
                                                        fontSize: '0.75rem',
                                                        fontWeight: '600',
                                                        backgroundColor:
                                                            appt.status === 'confirmed' ? '#dcfce7'
                                                                : appt.status === 'completed' ? '#dbeafe'
                                                                    : '#fef9c3',
                                                        color:
                                                            appt.status === 'confirmed' ? '#166534'
                                                                : appt.status === 'completed' ? '#1e40af'
                                                                    : '#854d0e',
                                                    }}
                                                >
                                                    {appt.status.toUpperCase()}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="chat"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Chatbot />
                        </motion.div>
                    )}
                </div>

                {/* Right Column — Always-visible Chatbot on Desktop */}
                <div className="hidden md:block">
                    <div style={{ position: 'sticky', top: '2rem' }}>
                        <Chatbot />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
