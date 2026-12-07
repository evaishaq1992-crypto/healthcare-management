const meds = [
  {name:'Paracetamol 500mg', stock:420, exp:'2026-08', low:false},
  {name:'Amoxicillin 250mg', stock:18, exp:'2026-05', low:true},
  {name:'Vitamin C', stock:300, exp:'2027-01', low:false},
];

export default function Pharmacy() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-800">Pharmacy Inventory</h1>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr>{['Medicine','Stock','Expiry','Alert'].map(h=><th key={h} className="text-left px-5 py-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {meds.map(m=>(
              <tr key={m.name} className="border-t border-slate-100">
                <td className="px-5 py-3 font-medium text-slate-700">{m.name}</td>
                <td className="px-5 py-3 text-slate-500">{m.stock} units</td>
                <td className="px-5 py-3 text-slate-500">{m.exp}</td>
                <td className="px-5 py-3">{m.low ? <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-600">Low Stock</span> : <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600">OK</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}