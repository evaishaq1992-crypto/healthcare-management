import { useState } from 'react';
import Modal from '../components/Modal';
import { Plus, Search, Eye, Trash2 } from 'lucide-react';

const initial = [
  { id: 'P-1001', name: 'Ali Raza', age: 34, blood: 'B+', phone: '0300-1234567', status: 'Active', allergies: 'Penicillin', visits: [{ d: '2026-11-02', t: 'Fever & body ache — Dr. Imran' }, { d: '2026-08-15', t: 'BP checkup — normal' }] },
  { id: 'P-1002', name: 'Sara Khan', age: 28, blood: 'O+', phone: '0321-7654321', status: 'Active', allergies: 'None', visits: [{ d: '2026-12-01', t: 'Pregnancy follow-up — Dr. Hina' }] },
  { id: 'P-1003', name: 'Bilal Ahmed', age: 45, blood: 'A-', phone: '0333-1112223', status: 'Inactive', allergies: 'Dust, Sulfa drugs', visits: [{ d: '2026-09-20', t: 'Knee pain — orthopedic consult' }] },
];

export default function Patients() {
  const [list, setList] = useState(initial);
  const [q, setQ] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [form, setForm] = useState({ name: '', age: '', blood: 'A+', phone: '', status: 'Active' });

  const filtered = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()));

  const addPatient = (e: any) => {
    e.preventDefault();
    if (!form.name) return;
    const id = 'P-' + (1003 + list.length + 1);
    setList([{ id, ...form, age: Number(form.age) || 0, allergies: 'None', visits: [] }, ...list]);
    setForm({ name: '', age: '', blood: 'A+', phone: '', status: 'Active' });
    setShowAdd(false);
  };

  const del = (id: string) => setList(list.filter(p => p.id !== id));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Patients</h1>
          <p className="text-sm text-slate-500">{list.length} registered patients</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/25">
          <Plus className="w-4 h-4" /> Register Patient
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 relative">
          <Search className="w-4 h-4 absolute left-7 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or ID..." className="w-72 pl-9 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>{['ID','Name','Age','Blood','Status','Actions'].map(h => <th key={h} className="text-left px-5 py-3 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3 font-semibold text-slate-700">{p.id}</td>
                <td className="px-5 py-3 text-slate-700">{p.name}</td>
                <td className="px-5 py-3 text-slate-500">{p.age}</td>
                <td className="px-5 py-3"><span className="bg-red-50 text-red-600 px-2 py-0.5 rounded-md text-xs font-bold">{p.blood}</span></td>
                <td className="px-5 py-3"><span className={'text-xs font-semibold px-2.5 py-1 rounded-full ' + (p.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500')}>{p.status}</span></td>
                <td className="px-5 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => setProfile(p)} className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-xs font-semibold"><Eye className="w-3.5 h-3.5" /> Profile</button>
                    <button onClick={() => del(p.id)} className="flex items-center gap-1 text-red-500 hover:text-red-700 text-xs font-semibold"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={6} className="px-5 py-8 text-center text-slate-400">No patients found</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={showAdd} title="Register New Patient" onClose={() => setShowAdd(false)}>
        <form onSubmit={addPatient} className="space-y-4">
          <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <div className="grid grid-cols-2 gap-3">
            <input required type="number" placeholder="Age" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <select value={form.blood} onChange={(e) => setForm({ ...form, blood: e.target.value })} className="border border-slate-300 rounded-lg px-4 py-2.5 text-sm">
              {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(b => <option key={b}>{b}</option>)}
            </select>
          </div>
          <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold text-sm">Save Patient</button>
        </form>
      </Modal>

      <Modal open={!!profile} title={'Patient Profile — ' + (profile?.id || '')} onClose={() => setProfile(null)} wide>
        {profile && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">{profile.name[0]}</div>
              <div>
                <h3 className="text-lg font-bold text-slate-800">{profile.name}</h3>
                <p className="text-sm text-slate-500">Age {profile.age} · Blood {profile.blood} · {profile.phone}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 rounded-xl p-4"><p className="text-slate-400 text-xs mb-1">ALLERGIES</p><p className="font-semibold text-slate-700">{profile.allergies}</p></div>
              <div className="bg-slate-50 rounded-xl p-4"><p className="text-slate-400 text-xs mb-1">STATUS</p><p className="font-semibold text-slate-700">{profile.status}</p></div>
            </div>
            <div>
              <p className="font-semibold text-slate-700 mb-2">Visit Timeline</p>
              <div className="space-y-2">
                {profile.visits.length ? profile.visits.map((v: any, i: number) => (
                  <div key={i} className="flex gap-3 items-start border-l-2 border-blue-500 pl-3 py-1">
                    <span className="text-xs text-slate-400 w-20 shrink-0">{v.d}</span>
                    <span className="text-sm text-slate-600">{v.t}</span>
                  </div>
                )) : <p className="text-sm text-slate-400">No previous visits.</p>}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}