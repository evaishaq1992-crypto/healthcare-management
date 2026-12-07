export default function Modal({ open, title, onClose, children, wide }: any) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className={'relative bg-white rounded-2xl shadow-2xl w-full ' + (wide ? 'max-w-2xl' : 'max-w-md') + ' max-h-[85vh] overflow-y-auto'}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white rounded-t-2xl z-10">
          <h3 className="font-bold text-slate-800">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 font-bold">✕</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}