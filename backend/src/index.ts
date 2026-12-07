import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import aiRoutes from './routes/ai';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'SHMS Backend is running' });
});

app.get('/api/stats', (req, res) => {
  res.json({
    patients: 1245,
    doctors: 48,
    todayAppointments: 32,
    revenue: 45231,
    weekly: [
      { name: 'Mon', a: 40 },
      { name: 'Tue', a: 30 },
      { name: 'Wed', a: 55 },
      { name: 'Thu', a: 45 },
      { name: 'Fri', a: 60 },
      { name: 'Sat', a: 35 }
    ],
    revenueTrend: [
      { m: 'Jul', v: 28000 },
      { m: 'Aug', v: 32000 },
      { m: 'Sep', v: 30000 },
      { m: 'Oct', v: 38000 },
      { m: 'Nov', v: 41000 },
      { m: 'Dec', v: 45231 }
    ],
    departments: [
      { name: 'Cardiology', value: 32 },
      { name: 'Pediatrics', value: 24 },
      { name: 'Orthopedics', value: 18 },
      { name: 'General', value: 26 }
    ]
  });
});

app.use('/api/ai', aiRoutes);

app.listen(PORT, () => {
  console.log('✅ Backend running on http://localhost:' + PORT);
});