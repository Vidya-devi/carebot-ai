// Client-side mock API service — replaces the Express backend entirely
// All data lives in memory (browser session)

const MOCK_RESPONSES = [
    "Based on what you've described, I'd recommend scheduling an appointment with your primary care physician for a proper evaluation. In the meantime, stay hydrated and get plenty of rest.",
    "That's a great question! While I can provide general health information, please remember that I'm an AI assistant and my responses should not replace professional medical advice.",
    "I understand your concern. Many people experience similar symptoms. It's important to monitor how you feel and consult a healthcare professional if symptoms persist beyond a few days.",
    "Here are some general wellness tips: maintain a balanced diet, exercise regularly (at least 30 minutes a day), get 7-9 hours of sleep, and stay hydrated by drinking 8 glasses of water daily.",
    "Stress can significantly impact your health. Consider practicing mindfulness, deep breathing exercises, or yoga. If stress is affecting your daily life, speaking with a counselor can be very beneficial.",
    "Prevention is always better than cure! Regular check-ups, vaccinations, and health screenings are key to maintaining good health. Would you like to book an appointment?",
    "For mild headaches, try resting in a quiet, dark room, staying hydrated, and applying a cold compress to your forehead. Over-the-counter pain relievers can also help, but consult your doctor if headaches are frequent.",
    "Getting quality sleep is crucial for your immune system. Try maintaining a consistent sleep schedule, avoiding screens before bed, and keeping your bedroom cool and dark.",
    "Regular physical activity can reduce your risk of chronic diseases, improve your mood, and boost your energy levels. Even a 20-minute daily walk can make a significant difference!",
    "It's important to stay up-to-date with your vaccinations. They're one of the most effective ways to prevent serious illnesses. Check with your healthcare provider about which vaccines you may need."
];

let appointments = [];
let nextId = 1;

const api = {
    // Chat
    chat: async (message) => {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 400));

        // Try to give contextually relevant responses
        const lower = message.toLowerCase();
        let reply;

        if (lower.includes('headache') || lower.includes('head') || lower.includes('pain')) {
            reply = "For mild headaches, try resting in a quiet, dark room, staying hydrated, and applying a cold compress to your forehead. Over-the-counter pain relievers can also help. If headaches are frequent or severe, please consult your doctor.\n\n⚠️ *Disclaimer: This is general advice, not a medical diagnosis.*";
        } else if (lower.includes('sleep') || lower.includes('insomnia') || lower.includes('tired')) {
            reply = "Getting quality sleep is crucial for your health. Try maintaining a consistent sleep schedule, avoiding screens 1 hour before bed, limiting caffeine after 2 PM, and keeping your bedroom cool and dark. If sleep issues persist for more than 2 weeks, consider speaking with a sleep specialist.";
        } else if (lower.includes('stress') || lower.includes('anxiety') || lower.includes('worried')) {
            reply = "Stress management is vital for overall health. I recommend trying deep breathing exercises (4-7-8 technique), regular physical activity, mindfulness meditation, and maintaining social connections. If stress is significantly impacting your daily life, please consider speaking with a mental health professional.";
        } else if (lower.includes('diet') || lower.includes('nutrition') || lower.includes('food') || lower.includes('eat')) {
            reply = "A balanced diet is the foundation of good health. Focus on whole grains, lean proteins, fruits, vegetables, and healthy fats. Try to minimize processed foods, added sugars, and excess sodium. Staying hydrated with 8 glasses of water daily is equally important!";
        } else if (lower.includes('exercise') || lower.includes('workout') || lower.includes('fitness')) {
            reply = "The WHO recommends at least 150 minutes of moderate aerobic activity or 75 minutes of vigorous activity per week, plus muscle-strengthening activities 2+ days per week. Start small if you're new to exercise — even a daily 20-minute walk provides significant benefits!";
        } else if (lower.includes('appointment') || lower.includes('book') || lower.includes('schedule')) {
            reply = "You can easily book an appointment using the 'Appointments' tab on your dashboard! Simply fill in the doctor's name, date/time, and reason for your visit. Our system will handle the rest. Is there anything specific you'd like help with?";
        } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
            reply = "Hello! 👋 I'm your AI Health Assistant. I can help you with general health questions, wellness tips, and navigating the app. What would you like to know today?";
        } else {
            const randomIndex = Math.floor(Math.random() * MOCK_RESPONSES.length);
            reply = MOCK_RESPONSES[randomIndex];
        }

        return { reply: reply + "\n\n⚠️ *This is a simulated AI response for demo purposes.*" };
    },

    // Appointments
    createAppointment: async ({ doctor, appointmentDate, reason, notes }) => {
        await new Promise(resolve => setTimeout(resolve, 300));

        const appointment = {
            _id: `appt_${nextId++}`,
            patient: 'guest_user_id',
            patientName: 'Guest User',
            doctor,
            appointmentDate,
            reason,
            notes: notes || '',
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        appointments.push(appointment);
        return appointment;
    },

    getMyAppointments: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        return [...appointments].reverse(); // newest first
    },

    getAllAppointments: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        return [...appointments].reverse();
    },

    updateAppointment: async (id, status) => {
        await new Promise(resolve => setTimeout(resolve, 200));
        const appt = appointments.find(a => a._id === id);
        if (appt) {
            appt.status = status;
            return appt;
        }
        throw new Error('Appointment not found');
    }
};

export default api;
