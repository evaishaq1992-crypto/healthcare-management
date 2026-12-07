type BillStatus = 'Paid' | 'Pending' | 'Partial';

const bills: Array<{ id: string; pt: string; amt: number; st: BillStatus }> = [
  {id:'INV-901', pt:'Ali Raza', amt:4500, st:'Paid'},
  {id:'INV-902', pt:'Sara Khan', amt:1200, st:'Pending'},
  {id:'INV-903', pt:'Bilal Ahmed', amt:3800, st:'Partial'},
];
const color: Record<'Paid' | 'Pending' | 'Partial', string> = {
  Paid: 'bg-emerald-50 text-emerald-600',
  Pending: 'bg-amber-50 text-amber-600',
  Partial: 'bg-blue-50 text-blue-600'
};

export default function Billing() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-800">Billing & Payments</h1>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr>{['Invoice','Patient','Amount','Status'].map(h=><th key={h} className="text-left px-5 py-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {bills.map(b=>(
              <tr key={b.id} className="border-t border-slate-100">
                <td className="px-5 py-3 font-medium text-slate-700">{b.id}</td>
                <td className="px-5 py-3 text-slate-700">{b.pt}</td>
                <td className="px-5 py-3 text-slate-500">Rs {b.amt}</td>
                <td className="px-5 py-3"><span className={'text-xs font-semibold px-2.5 py-1 rounded-full ' + color[b.st]}>{b.st}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}