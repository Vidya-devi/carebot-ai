const express = require('express');
const router = express.Router();
const {
    createAppointment,
    getAppointments,
    getMyAppointments,
    updateAppointment
} = require('../controllers/appointmentController');
const { protect, admin } = require('../middleware/auth');

router.route('/').post(protect, createAppointment).get(protect, admin, getAppointments);
router.route('/my').get(protect, getMyAppointments);
router.route('/:id').put(protect, admin, updateAppointment);

module.exports = router;
