const db = require('../config/db');

// Create new appointment
const createAppointment = async (req, res) => {
    try {
        const { doctor, appointmentDate, reason, notes } = req.body;

        if (!doctor || !appointmentDate || !reason) {
            return res.status(400).json({ message: 'Please fill in all required fields.' });
        }

        const appointment = db.create({
            patient: req.user._id,
            patientName: req.user.name,
            doctor,
            appointmentDate,
            reason,
            notes: notes || ''
        });

        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all appointments (Admin)
const getAppointments = async (req, res) => {
    try {
        const appointments = db.getAll();
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get current user's appointments
const getMyAppointments = async (req, res) => {
    try {
        const appointments = db.getByPatient(req.user._id);
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update appointment status
const updateAppointment = async (req, res) => {
    try {
        const updated = db.updateStatus(req.params.id, req.body.status);
        if (updated) {
            res.json(updated);
        } else {
            res.status(404).json({ message: 'Appointment not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createAppointment, getAppointments, getMyAppointments, updateAppointment };
