import { useState } from 'react';
import Modal from '../components/Modal';
import { Stethoscope, Clock } from 'lucide-react';

const docs = [
  { name: 'Dr. Imran Shah', spec: 'Cardiology', fee: 2500, slots: { Mon: ['09:00','10:00','11:00','15:00'], Tue: ['09:00','10:00'], Wed: ['10:00','11:00','16:00'], Thu: ['09:00','10:00','11:00'], Fri: ['09:00'], Sat: [], Sun: [] } },
  { name: 'Dr. Hina Malik', spec: 'Pediatrics', fee: 2000, slots: { Mon: [], Tue: ['09:00','10:00','11:00'], Wed: ['14:00','15:00'], Thu: [], Fri: ['09:00','10:00'], Sat: ['10:00','11:00'], Sun: [] } },
  { name: 'Dr. Usman Ali', spec: 'Orthopedics', fee: 3000, slots: { Mon: ['11:00','12:00'], Tue: ['09:00','10:00'], Wed: [], Thu: ['15:00','16:00','17:00'], Fri: ['09:00'], Sat: [], Sun: [] } },
];

export default function Doctors() {
  const [schedule, setSchedule] = useState<any>(null);
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-800">Doctors</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {docs.map((d, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center"><Stethoscope className="w-6 h-6 text-white" /></div>
              <div><h3 className="font-semibold text-slate-800">{d.name}</h3><p className="text-sm text-slate-500">{d.spec}</p></div>
            </div>
            <div className="mt-4 flex justify-between text-sm"><span className="text-slate-500">Fee: <b className="text-slate-800">Rs {d.fee}</b></span><span className="flex items-center gap-1 text-slate-400 text-xs"><Clock className="w-3.5 h-3.5" /> {Object.values(d.slots).flat().length} slots/week</span></div>
            <button onClick={() => setSchedule(d)} className="mt-4 w-full bg-slate-900 hover:bg-slate-700 text-white py-2.5 rounded-xl text-sm font-semibold">View Schedule</button>
          </div>
        ))}
      </div>

      <Modal open={!!schedule} title={'Weekly Schedule — ' + (schedule?.name || '')} onClose={() => setSchedule(null)} wide>
        {schedule && (
          <div className="grid grid-cols-7 gap-2 text-center">
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day => (
              <div key={day} className="bg-slate-50 rounded-xl p-2">
                <p className="text-xs font-bold text-slate-600 mb-2">{day}</p>
                <div className="space-y-1">
                  {schedule.slots[day].length ? schedule.slots[day].map((t: string) => (
                    <div key={t} className="text-[10px] bg-emerald-100 text-emerald-700 rounded-md py-1 font-semibold">{t}</div>
                  )) : <div className="text-[10px] text-slate-300 py-1">Off</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}