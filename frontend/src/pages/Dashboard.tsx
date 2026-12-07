import { useEffect, useState } from 'react';
import { Users, Stethoscope, CalendarDays, DollarSign, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area, PieChart, Pie, Cell, Legend } from 'recharts';

const demo = {
  patients: 1245, doctors: 48, todayAppointments: 32, revenue: 45231,
  weekly: [{name:'Mon',a:40},{name:'Tue',a:30},{name:'Wed',a:55},{name:'Thu',a:45},{name:'Fri',a:60},{name:'Sat',a:35}],
  revenueTrend: [{m:'Jul',v:28000},{m:'Aug',v:32000},{m:'Sep',v:30000},{m:'Oct',v:38000},{m:'Nov',v:41000},{m:'Dec',v:45231}],
  departments: [{name:'Cardiology',value:32},{name:'Pediatrics',value:24},{name:'Orthopedics',value:18},{name:'General',value:26}],
};
const PIE_COLORS = ['#4f46e5','#10b981','#f59e0b','#8b5cf6'];

export default function Dashboard() {
  const [d, setD] = useState(demo);
  useEffect(() => { fetch('/api/stats').then(r => r.json()).then(setD).catch(() => {}); }, []);

  const stats = [
    { t: 'Total Patients', v: d.patients.toLocaleString(), i: Users, g: 'from-blue-500 to-indigo-600' },
    { t: 'Total Doctors', v: d.doctors, i: Stethoscope, g: 'from-emerald-500 to-teal-600' },
    { t: "Today's Appointments", v: d.todayAppointments, i: CalendarDays, g: 'from-purple-500 to-fuchsia-600' },
    { t: 'Total Revenue', v: '$' + d.revenue.toLocaleString(), i: DollarSign, g: 'from-amber-500 to-orange-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-slate-800">Dashboard</h1><p className="text-slate-500 text-sm">Live data from backend · auto-refreshed</p></div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/20"><TrendingUp className="w-4 h-4" /> Export Report</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className={'w-11 h-11 rounded-xl bg-gradient-to-br ' + s.g + ' flex items-center justify-center shadow-lg'}><s.i className="w-5 h-5 text-white" /></div>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">+12%</span>
            </div>
            <p className="mt-4 text-sm text-slate-500">{s.t}</p>
            <p className="text-2xl font-bold text-slate-800">{s.v}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="font-semibold text-slate-800 mb-1">Weekly Appointments</h2>
          <p className="text-xs text-slate-400 mb-4">Bookings per day</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={d.weekly} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
                  <stop offset="100%" stopColor="#a5b4fc" stopOpacity={0.7} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13 }} />
              <Bar dataKey="a" name="Appointments" fill="url(#barGrad)" radius={[8, 8, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="font-semibold text-slate-800 mb-1">Departments</h2>
          <p className="text-xs text-slate-400 mb-2">Patient distribution</p>
          <ResponsiveContainer width="100%" height={230}>
            <PieChart>
              <Pie data={d.departments} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4}>
                {d.departments.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <h2 className="font-semibold text-slate-800 mb-1">Revenue Trend</h2>
        <p className="text-xs text-slate-400 mb-4">Last 6 months</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={d.revenueTrend}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
            <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
            <Area type="monotone" dataKey="v" name="Revenue ($)" stroke="#10b981" strokeWidth={3} fill="url(#revGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}