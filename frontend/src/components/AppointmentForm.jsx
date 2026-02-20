import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../services/api';

// eslint-disable-next-line react/prop-types
const AppointmentForm = ({ onAppointmentCreated }) => {
    const [doctor, setDoctor] = useState('');
    const [date, setDate] = useState('');
    const [reason, setReason] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await api.createAppointment({
                doctor,
                appointmentDate: date,
                reason
            });

            toast.success('Appointment booked successfully!');
            setDoctor('');
            setDate('');
            setReason('');
            if (onAppointmentCreated) onAppointmentCreated();
        } catch (error) {
            toast.error('Error booking appointment');
        }
        setIsSubmitting(false);
    };

    return (
        <div className="card">
            <h3 style={{ marginBottom: '1rem', fontWeight: '600' }}>📅 Book an Appointment</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Doctor's Name</label>
                    <input
                        type="text"
                        className="form-control"
                        value={doctor}
                        onChange={(e) => setDoctor(e.target.value)}
                        required
                        placeholder="e.g. Dr. Smith"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Date & Time</label>
                    <input
                        type="datetime-local"
                        className="form-control"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Reason for Visit</label>
                    <textarea
                        className="form-control"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        required
                        rows="3"
                        placeholder="Briefly describe your symptoms..."
                    ></textarea>
                </div>
                <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Booking...' : 'Confirm Booking'}
                </button>
            </form>
        </div>
    );
};

export default AppointmentForm;
