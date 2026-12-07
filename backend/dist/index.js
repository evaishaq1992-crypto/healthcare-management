"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const ai_1 = __importDefault(require("./routes/ai"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT) || 5000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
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
app.use('/api/ai', ai_1.default);
app.listen(PORT, () => {
    console.log('✅ Backend running on http://localhost:' + PORT);
});
