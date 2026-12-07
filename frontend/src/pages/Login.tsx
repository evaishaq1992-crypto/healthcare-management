import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, Mail, Lock, User, Eye, EyeOff, ShieldCheck, Activity, HeartPulse } from 'lucide-react';

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState('admin@shms.com');
  const [password, setPassword] = useState('123456');
  const [role, setRole] = useState('ADMIN');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (e: any) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('shms_token', 'jwt-demo-' + Date.now());
      localStorage.setItem('shms_role', role);
      localStorage.setItem('shms_user', email);
      nav('/dashboard');
      setLoading(false);
    }, 800);
  };

  const roles = [
    { id: 'ADMIN', label: 'Administrator', icon: ShieldCheck },
    { id: 'DOCTOR', label: 'Doctor', icon: HeartPulse },
    { id: 'PATIENT', label: 'Patient', icon: Activity },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left: Animated Gradient */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-400 rounded-full blur-3xl animate-pulse" style={{animationDelay:'1s'}}></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-400 rounded-full blur-3xl animate-pulse" style={{animationDelay:'2s'}}></div>
        </div>
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center shadow-2xl">
              <Stethoscope className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">SHMS</h1>
              <p className="text-xs text-blue-200">Smart Healthcare Suite</p>
            </div>
          </div>
          <h2 className="text-5xl font-bold mb-6 leading-tight">Transforming<br/>Healthcare<br/><span className="text-cyan-300">Management</span></h2>
          <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-md">A complete platform for patients, doctors, pharmacy, laboratory, billing and AI-powered assistance — all in one place.</p>
          <div className="grid grid-cols-3 gap-4 max-w-md">
            {[{n:'1,245',l:'Patients'},{n:'48',l:'Doctors'},{n:'24/7',l:'AI Support'}].map((s,i)=>(
              <div key={i} className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/20">
                <p className="text-2xl font-bold">{s.n}</p>
                <p className="text-xs text-blue-200">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Login Form */}
      <div className="flex-1 flex items-center justify-center bg-slate-50 p-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Welcome back 👋</h2>
            <p className="text-slate-500">Please sign in to continue to your dashboard</p>
          </div>

          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type={showPass ? 'text' : 'password'} value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full pl-11 pr-11 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm" />
                <button type="button" onClick={()=>setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Login as</label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map(r => (
                  <button key={r.id} type="button" onClick={()=>setRole(r.id)}
                    className={'flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all text-xs font-semibold ' +
                      (role === r.id ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300')}>
                    <r.icon className="w-4 h-4" />
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" className="rounded" /> Remember me
              </label>
              <a href="#" className="text-blue-600 hover:underline font-medium">Forgot password?</a>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/30 disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> Signing in...</> : <>Sign In →</>}
            </button>

            <p className="text-center text-sm text-slate-500">
              Don't have an account? <a href="#" className="text-blue-600 font-semibold hover:underline">Request access</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}