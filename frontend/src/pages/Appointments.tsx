import { useState } from 'react';
import Modal from '../components/Modal';
import { Plus, Check, X } from 'lucide-react';

const initial = [
  { id: 'A-501', pt: 'Ali Raza', dr: 'Dr. Imran Shah', date: '2026-12-03', time: '10:00', st: 'Confirmed' },
  { id: 'A-502', pt: 'Sara Khan', dr: 'Dr. Hina Malik', date: '2026-12-03', time: '11:00', st: 'Pending' },
  { id: 'A-503', pt: 'Bilal Ahmed', dr: 'Dr. Usman Ali', date: '2026-12-04', time: '15:00', st: 'Completed' },
];
const color: any = { Confirmed: 'bg-emerald-50 text-emerald-600', Pending: 'bg-amber-50 text-amber-600', Completed: 'bg-blue-50 text-blue-600', Cancelled: 'bg-red-50 text-red-600' };
const times = ['09:00','09:30','10:00','10:30','11:00','11:30','15:00','15:30','16:00'];

export default function Appointments() {
  const [list, setList] = useState(initial);
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [form, setForm] = useState({ pt: 'Ali Raza', dr: 'Dr. Imran Shah', date: '2026-12-05', time: '' });

  const book = (e: any) => {
    e.preventDefault();
    if (!form.time) { setErr('Please select a time slot'); return; }
    const clash = list.find(a => a.dr === form.dr && a.date === form.date && a.time === form.time && a.st !== 'Cancelled');
    if (clash) { setErr('⚠️ Double booking! Doctor already has appointment at ' + form.time + ' on ' + form.date); return; }
    setList([{ id: 'A-' + (500 + list.length + 1), ...form, st: 'Pending' }, ...list]);
    setForm({ ...form, time: '' }); setErr(''); setShow(false);
  };

  const setStatus = (id: string, st: string) => setList(list.map(a => a.id === id ? { ...a, st } : a));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Appointments</h1>
        <button onClick={() => setShow(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/25"><Plus className="w-4 h-4" /> Book Appointment</button>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr>{['ID','Patient','Doctor','Date','Time','Status','Action'].map(h => <th key={h} className="text-left px-5 py-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {list.map(a => (
              <tr key={a.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-5 py-3 font-semibold text-slate-700">{a.id}</td>
                <td className="px-5 py-3 text-slate-700">{a.pt}</td>
                <td className="px-5 py-3 text-slate-500">{a.dr}</td>
                <td className="px-5 py-3 text-slate-500">{a.date}</td>
                <td className="px-5 py-3 text-slate-500">{a.time}</td>
                <td className="px-5 py-3"><span className={'text-xs font-semibold px-2.5 py-1 rounded-full ' + color[a.st]}>{a.st}</span></td>
                <td className="px-5 py-3">
                  {a.st === 'Pending' && <button onClick={() => setStatus(a.id, 'Confirmed')} className="flex items-center gap-1 text-emerald-600 hover:text-emerald-800 text-xs font-semibold"><Check className="w-3.5 h-3.5" /> Confirm</button>}
                  {(a.st === 'Pending' || a.st === 'Confirmed') && <button onClick={() => setStatus(a.id, 'Cancelled')} className="flex items-center gap-1 text-red-500 hover:text-red-700 text-xs font-semibold ml-2"><X className="w-3.5 h-3.5" /> Cancel</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={show} title="Book Appointment" onClose={() => { setShow(false); setErr(''); }}>
        <form onSubmit={book} className="space-y-4">
          {err && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{err}</div>}
          <select value={form.pt} onChange={(e) => setForm({ ...form, pt: e.target.value })} className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm">
            {['Ali Raza','Sara Khan','Bilal Ahmed'].map(p => <option key={p}>{p}</option>)}
          </select>
          <select value={form.dr} onChange={(e) => setForm({ ...form, dr: e.target.value })} className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm">
            {['Dr. Imran Shah','Dr. Hina Malik','Dr. Usman Ali'].map(d => <option key={d}>{d}</option>)}
          </select>
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm" />
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">SELECT TIME SLOT</p>
            <div className="grid grid-cols-3 gap-2">
              {times.map(t => (
                <button type="button" key={t} onClick={() => setForm({ ...form, time: t })} className={'py-2 rounded-lg text-xs font-semibold border transition-all ' + (form.time === t ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400')}>{t}</button>
              ))}
            </div>
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold text-sm">Confirm Booking</button>
        </form>
      </Modal>
    </div>
  );
}