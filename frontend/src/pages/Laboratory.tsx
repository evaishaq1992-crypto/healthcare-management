type TestStatus = 'Processing' | 'Completed' | 'Requested' | 'Reviewed';

const tests: Array<{ id: string; pt: string; test: string; st: TestStatus }> = [
  {id:'L-201', pt:'Ali Raza', test:'CBC', st:'Processing'},
  {id:'L-202', pt:'Sara Khan', test:'Lipid Profile', st:'Completed'},
  {id:'L-203', pt:'Bilal Ahmed', test:'Blood Sugar', st:'Requested'},
];
const color: Record<'Processing' | 'Completed' | 'Requested' | 'Reviewed', string> = {
  Processing: 'bg-amber-50 text-amber-600',
  Completed: 'bg-emerald-50 text-emerald-600',
  Requested: 'bg-blue-50 text-blue-600',
  Reviewed: 'bg-purple-50 text-purple-600'
};

export default function Laboratory() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-800">Laboratory</h1>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr>{['ID','Patient','Test','Status'].map(h=><th key={h} className="text-left px-5 py-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>
            {tests.map(t=>(
              <tr key={t.id} className="border-t border-slate-100">
                <td className="px-5 py-3 font-medium text-slate-700">{t.id}</td>
                <td className="px-5 py-3 text-slate-700">{t.pt}</td>
                <td className="px-5 py-3 text-slate-500">{t.test}</td>
                <td className="px-5 py-3"><span className={'text-xs font-semibold px-2.5 py-1 rounded-full ' + color[t.st]}>{t.st}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}