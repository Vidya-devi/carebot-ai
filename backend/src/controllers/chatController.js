let openai;

try {
    const OpenAI = require('openai');
    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
        openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
} catch (e) {
    // OpenAI module may fail to init — that's fine
}

const MOCK_RESPONSES = [
    "Based on what you've described, I'd recommend scheduling an appointment with your primary care physician for a proper evaluation. In the meantime, stay hydrated and get plenty of rest.",
    "That's a great question! While I can provide general health information, please remember that I'm an AI assistant and my responses should not replace professional medical advice.",
    "I understand your concern. Many people experience similar symptoms. It's important to monitor how you feel and consult a healthcare professional if symptoms persist beyond a few days.",
    "Here are some general wellness tips: maintain a balanced diet, exercise regularly (at least 30 minutes a day), get 7-9 hours of sleep, and stay hydrated by drinking 8 glasses of water daily.",
    "Stress can significantly impact your health. Consider practicing mindfulness, deep breathing exercises, or yoga. If stress is affecting your daily life, speaking with a counselor can be very beneficial.",
    "Prevention is always better than cure! Regular check-ups, vaccinations, and health screenings are key to maintaining good health. Would you like to book an appointment?"
];

const chatWithAI = async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ message: 'Message is required' });
    }

    // Try real OpenAI first
    if (openai) {
        try {
            const response = await openai.chat.completions.create({
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: 'You are a helpful healthcare assistant. Provide general health advice with appropriate disclaimers. Never diagnose conditions.' },
                    { role: 'user', content: message }
                ],
                max_tokens: 200
            });
            return res.json({ reply: response.choices[0].message.content });
        } catch (error) {
            console.error('OpenAI Error:', error.message);
        }
    }

    // Mock response fallback
    const randomIndex = Math.floor(Math.random() * MOCK_RESPONSES.length);
    const reply = MOCK_RESPONSES[randomIndex];

    // Add a small delay to simulate AI thinking
    setTimeout(() => {
        res.json({ reply: `${reply}\n\n⚠️ *This is a simulated response. Connect an OpenAI API key for real AI-powered answers.*` });
    }, 500);
};

module.exports = { chatWithAI };
