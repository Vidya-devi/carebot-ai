const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const cors = require('cors');
const authRoutes = require('./src/routes/authRoutes');
const chatRoutes = require('./src/routes/chatRoutes');
const appointmentRoutes = require('./src/routes/appointmentRoutes');
const { notFound, errorHandler } = require('./src/middleware/errorMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('CareBot AI API is running...');
});

app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/appointments', appointmentRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`   Mode: Login-free | In-memory data store`);
});
