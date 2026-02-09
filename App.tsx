
import React, { useState, useEffect, useRef } from 'react';
import { Project, Transaction, Invoice, CompanySettings, Notification } from './types.ts';
import { NAVIGATION, COLORS } from './constants.tsx';
import Dashboard from './components/Dashboard.tsx';
import ProjectGrid from './components/ProjectGrid.tsx';
import TransactionGrid from './components/TransactionGrid.tsx';
import Analysis from './components/Analysis.tsx';
import InvoiceSection from './components/InvoiceSection.tsx';
import HRModule from './components/HRModule.tsx';
import { 
  Menu, 
  X, 
  Settings, 
  LogOut, 
  ChevronLeft,
  Camera,
  Save,
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Sparkles,
  CheckSquare,
  Square,
  Bell,
  Search,
  Calculator,
  Users,
  ChevronRight,
  ShieldCheck,
  Briefcase,
  Clock,
  Info,
  Banknote,
  Upload,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowRight,
  CheckCircle2,
  Trash2,
  Pencil,
  UserPlus,
  Shield
} from 'lucide-react';

const MASTER_ADMIN = {
  email: 'ahmedkangooni18@gmail.com',
  password: 'Ahmed2001@',
  name: 'أحمد الكنجوني'
};

const HR_PASSWORD = '380760';

const INITIAL_PROJECTS: Project[] = [
  { id: '1', name: 'مشروع صيانة عامة', code: 'PRJ-2026-001', contractValue: 2500, extraWorkValue: 0, client: 'أسامه أحمد عبدالله احمد النجار', status: 'active' },
];

const INITIAL_TRANSACTIONS: Transaction[] = [];

const INITIAL_SETTINGS: CompanySettings = {
  companyName: 'STRUCTON MAINTENANCE AND CONTRACTING',
  crNumber: '138307-3',
  vatNumber: '220018453900002',
  address: 'Office 107 | Building 58 | Road 3803 | Block 738, A\'ali - Kingdom of Bahrain',
  phone: '+973 1744 1700',
  email: 'structonbh@gmail.com',
  bankName: 'Bahrain Islamic Bank (BisB)',
  iban: 'BH24BIBB00100000621965'
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true); 
  const [loginError, setLoginError] = useState('');
  const [showWelcomeToast, setShowWelcomeToast] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<{name: string, email: string} | null>(null);

  const [isHRAuthorized, setIsHRAuthorized] = useState(false);
  const [hrPassInput, setHrPassInput] = useState('');
  const [hrError, setHrError] = useState(false);

  const [allowedUsers, setAllowedUsers] = useState<any[]>([]);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });
  
  const [currentModule, setCurrentModule] = useState<'accounting' | 'hr'>('accounting');
  const [activeTab, setActiveTab] = useState('projects'); 
  const [showSettings, setShowSettings] = useState(false);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [companySettings, setCompanySettings] = useState<CompanySettings>(INITIAL_SETTINGS);
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); 
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false); 

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  
  useEffect(() => {
    const savedProjects = localStorage.getItem('binaa_projects');
    const savedTransactions = localStorage.getItem('binaa_transactions');
    const savedInvoices = localStorage.getItem('binaa_invoices');
    const savedSettings = localStorage.getItem('binaa_settings');
    const savedAllowedUsers = localStorage.getItem('binaa_allowed_users');
    const authStatus = localStorage.getItem('binaa_auth_status');
    const savedUserData = localStorage.getItem('binaa_logged_user');
    const savedNotifs = localStorage.getItem('binaa_notifications');
    
    if (savedProjects) setProjects(JSON.parse(savedProjects));
    if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
    if (savedInvoices) setInvoices(JSON.parse(savedInvoices));
    if (savedSettings) setCompanySettings(JSON.parse(savedSettings));
    if (savedAllowedUsers) setAllowedUsers(JSON.parse(savedAllowedUsers));
    if (savedNotifs) setNotifications(JSON.parse(savedNotifs));
    
    if (authStatus === 'true' && savedUserData) {
      setIsLoggedIn(true);
      setLoggedInUser(JSON.parse(savedUserData));
    }
  }, []);

  const pushNotification = (title: string, message: string, type: 'success' | 'warning' | 'info') => {
    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      type,
      date: new Date(),
      isRead: false
    };
    setNotifications(prev => [newNotif, ...prev].slice(0, 50)); 
  };

  useEffect(() => {
    localStorage.setItem('binaa_projects', JSON.stringify(projects));
    localStorage.setItem('binaa_transactions', JSON.stringify(transactions));
    localStorage.setItem('binaa_invoices', JSON.stringify(invoices));
    localStorage.setItem('binaa_settings', JSON.stringify(companySettings));
    localStorage.setItem('binaa_allowed_users', JSON.stringify(allowedUsers));
    localStorage.setItem('binaa_notifications', JSON.stringify(notifications));
  }, [projects, transactions, invoices, companySettings, allowedUsers, notifications]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    let userData: {name: string, email: string} | null = null;
    
    if (loginEmail === '1' && loginPassword === '1') {
        userData = { name: 'المسؤول الرئيسي', email: '1' };
    }
    else if (loginEmail === MASTER_ADMIN.email && loginPassword === MASTER_ADMIN.password) {
      userData = { name: MASTER_ADMIN.name, email: MASTER_ADMIN.email };
    } 
    else {
      const foundUser = allowedUsers.find(u => u.email === loginEmail && u.password === loginPassword);
      if (foundUser) userData = { name: foundUser.name || 'موظف مصرح له', email: foundUser.email };
    }

    if (userData) {
      setIsLoggedIn(true);
      setLoggedInUser(userData);
      if (rememberMe) {
        localStorage.setItem('binaa_auth_status', 'true');
        localStorage.setItem('binaa_logged_user', JSON.stringify(userData));
      }
      setShowWelcomeToast(true);
      setTimeout(() => setShowWelcomeToast(false), 5000);
      pushNotification('دخول النظام', `تم تسجيل دخول المستخدم: ${userData.name}`, 'info');
      return;
    }
    setLoginError('بيانات الدخول غير صحيحة');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInUser(null);
    setIsHRAuthorized(false);
    localStorage.removeItem('binaa_auth_status');
    localStorage.removeItem('binaa_logged_user');
  };

  const handleAddAllowedUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.email || !newUser.password) return;
    
    if (allowedUsers.some(u => u.email === newUser.email) || newUser.email === MASTER_ADMIN.email) {
      alert('هذا البريد الإلكتروني مسجل مسبقاً');
      return;
    }

    const updatedUsers = [...allowedUsers, { ...newUser, id: Date.now().toString() }];
    setAllowedUsers(updatedUsers);
    setNewUser({ name: '', email: '', password: '' });
    pushNotification('إضافة مستخدم', `تم إنشاء حساب جديد لـ: ${newUser.name}`, 'success');
  };

  const handleRemoveAllowedUser = (id: string) => {
    const updatedUsers = allowedUsers.filter(u => u.id !== id);
    setAllowedUsers(updatedUsers);
    pushNotification('حذف مستخدم', `تم سحب صلاحيات الوصول للمستخدم`, 'warning');
  };

  const addProject = (p: Project) => {
    setProjects(prev => [p, ...prev]);
    pushNotification('مشروع جديد', `تمت إضافة المشروع: ${p.name}`, 'success');
  };
  const updateProject = (updated: Project) => {
    setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
    pushNotification('تحديث مشروع', `تم تعديل بيانات المشروع: ${updated.name}`, 'info');
  };
  const deleteProject = (id: string) => {
    const p = projects.find(item => item.id === id);
    setProjects(prev => prev.filter(item => item.id !== id));
    pushNotification('حذف مشروع', `تم حذف المشروع: ${p?.name || id}`, 'warning');
  };

  const addTransaction = (t: Transaction) => {
    setTransactions(prev => [t, ...prev]);
    const pName = projects.find(p => p.id === t.projectId)?.name || 'غير معروف';
    pushNotification('قيد جديد', `تم تسجيل مبلغ ${t.amount} BD لمشروع ${pName}`, 'success');
  };
  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    pushNotification('حذف قيد', `تم حذف عملية مالية من السجلات`, 'warning');
  };
  const updateTransaction = (updated: Transaction) => {
    setTransactions(prev => prev.map(t => t.id === updated.id ? updated : t));
    pushNotification('تحديث قيد', `تم تعديل قيد مالي بنجاح`, 'info');
  };

  const addInvoice = (inv: Invoice) => {
    setInvoices(prev => [inv, ...prev]);
    pushNotification('فاتورة جديدة', `تم إصدار المطالبة رقم: ${inv.invoiceNumber}`, 'success');
  };
  const deleteInvoice = (id: string) => {
    const inv = invoices.find(i => i.id === id);
    setInvoices(prev => prev.filter(i => i.id !== id));
    pushNotification('حذف فاتورة', `تم حذف الفاتورة رقم: ${inv?.invoiceNumber}`, 'warning');
  };
  const updateInvoice = (updated: Invoice) => {
    setInvoices(prev => prev.map(i => i.id === updated.id ? updated : i));
    pushNotification('تحديث فاتورة', `تم تعديل الفاتورة رقم: ${updated.invoiceNumber}`, 'info');
  };

  const renderModuleContent = () => {
    if (showSettings) return renderSettings();
    if (currentModule === 'hr') {
      if (!isHRAuthorized) return (
        <div className="max-w-md mx-auto mt-20 p-10 bg-white rounded-[3rem] shadow-2xl border border-slate-100 animate-in zoom-in text-center font-['Tajawal']">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
            <Lock size={32} />
          </div>
          <h2 className="text-xl font-black text-slate-900 mb-2">قسم محمي بكلمة مرور</h2>
          <p className="text-slate-400 text-xs font-bold mb-8">يحتوي هذا القسم على بيانات حساسة. يرجى إدخال الرمز للمتابعة.</p>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (hrPassInput === HR_PASSWORD) { setIsHRAuthorized(true); pushNotification('نظام الموظفين', 'تم الدخول لقسم الموارد البشرية', 'info'); }
            else { setHrError(true); setHrPassInput(''); }
          }} className="space-y-4">
            <input 
              type="password" 
              placeholder="••••••" 
              autoFocus
              className={`w-full px-6 py-4 bg-slate-50 border-2 rounded-2xl text-center text-2xl font-black tracking-[0.5em] outline-none transition-all ${hrError ? 'border-rose-300 bg-rose-50 text-rose-600' : 'border-slate-100 focus:border-emerald-500'}`}
              value={hrPassInput}
              onChange={e => {setHrPassInput(e.target.value); setHrError(false);}}
            />
            {hrError && <p className="text-rose-500 text-[10px] font-black animate-pulse">كلمة المرور غير صحيحة!</p>}
            <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-xl hover:bg-emerald-700 transition-all">فتح القسم</button>
          </form>
        </div>
      );
      return <HRModule />;
    }
    switch (activeTab) {
      case 'dashboard': return <Dashboard projects={projects} transactions={transactions} />;
      case 'projects': return <ProjectGrid projects={projects} transactions={transactions} invoices={invoices} onAddProject={addProject} onUpdateProject={updateProject} onDeleteProject={deleteProject} onAddTransaction={addTransaction} onDeleteTransaction={deleteTransaction} onUpdateTransaction={updateTransaction} />;
      case 'transactions': return <TransactionGrid transactions={transactions} projects={projects} onAddTransaction={addTransaction} onDeleteTransaction={deleteTransaction} onUpdateTransaction={updateTransaction} onAddProject={addProject} onUpdateProject={updateProject} />;
      case 'invoices': return <InvoiceSection projects={projects} transactions={transactions} invoices={invoices} companySettings={companySettings} onAddInvoice={addInvoice} onDeleteInvoice={deleteInvoice} onUpdateInvoice={updateInvoice} onAddTransaction={addTransaction} onDeleteTransaction={deleteTransaction} onUpdateTransaction={updateTransaction} />;
      case 'analysis': return <Analysis projects={projects} transactions={transactions} invoices={invoices} />;
      default: return <Dashboard projects={projects} transactions={transactions} />;
    }
  };

  const renderSettings = () => (
    <div className="max-w-4xl mx-auto space-y-8 pb-20 animate-in fade-in slide-in-from-top-4 font-['Tajawal']" dir="rtl">
      <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-8 bg-[#1a4a8d] text-white flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-1">إعدادات المنشأة</h3>
            <p className="text-blue-100 text-[11px] font-bold">إدارة الهوية الرسمية والبيانات البنكية للنظام</p>
          </div>
          <div className="relative z-10 group cursor-pointer" onClick={() => logoInputRef.current?.click()}>
            <div className="w-24 h-24 bg-white rounded-[1.5rem] flex items-center justify-center overflow-hidden shadow-2xl border-4 border-white group-hover:scale-105 transition-all">
              {companySettings.logo ? (
                <img src={companySettings.logo} className="w-full h-full object-contain" />
              ) : (
                <div className="flex flex-col items-center text-slate-300">
                  <Camera size={32} />
                  <span className="text-[8px] font-black mt-1 uppercase">رفع شعار</span>
                </div>
              )}
            </div>
            <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-xl shadow-lg border-2 border-white group-hover:bg-blue-700">
              <Upload size={14} />
            </div>
            <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={handleLogoUpload} />
          </div>
        </div>

        <div className="p-10 space-y-12">
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
              <Building2 size={18} className="text-[#1a4a8d]" />
              <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">البيانات العامة والعنوان</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">اسم المنشأة بالإنجليزية</label><input className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-black outline-none focus:ring-2 focus:ring-blue-500" value={companySettings.companyName} onChange={e => setCompanySettings({...companySettings, companyName: e.target.value})} /></div>
              <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">رقم السجل التجاري (CR)</label><input className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500" value={companySettings.crNumber} onChange={e => setCompanySettings({...companySettings, crNumber: e.target.value})} /></div>
              <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">الرقم الضريبي (VAT)</label><input className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500" value={companySettings.vatNumber} onChange={e => setCompanySettings({...companySettings, vatNumber: e.target.value})} /></div>
              <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">رقم الهاتف</label><input className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500" value={companySettings.phone} onChange={e => setCompanySettings({...companySettings, phone: e.target.value})} /></div>
              <div className="col-span-1 md:col-span-2 space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">العنوان الكامل</label><input className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500" value={companySettings.address} onChange={e => setCompanySettings({...companySettings, address: e.target.value})} /></div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
              <Users size={18} className="text-indigo-600" />
              <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">إدارة المستخدمين والصلاحيات</h4>
            </div>
            
            <form onSubmit={handleAddAllowedUser} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <UserPlus size={16} className="text-indigo-500" />
                <span className="text-[11px] font-black text-slate-700">إضافة موظف جديد للوحة التحكم</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input required placeholder="الاسم الكامل" className="bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-xs" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} />
                <input required type="email" placeholder="البريد الإلكتروني" className="bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-xs" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
                <input required type="text" placeholder="كلمة المرور" className="bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-xs" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} />
              </div>
              <button type="submit" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-black text-[10px] hover:bg-indigo-700 transition-all shadow-lg">تفعيل حساب الموظف</button>
            </form>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 px-1">المستخدمون الحاليون</label>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between p-4 bg-slate-900 text-white rounded-2xl shadow-sm">
                   <div className="flex items-center gap-3">
                     <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center"><Shield size={18} /></div>
                     <div><p className="text-xs font-black">{MASTER_ADMIN.name}</p><p className="text-[9px] text-slate-400 font-bold">{MASTER_ADMIN.email}</p></div>
                   </div>
                   <span className="text-[8px] font-black bg-white/10 px-3 py-1 rounded-full uppercase tracking-widest">مدير النظام</span>
                </div>

                {allowedUsers.map(user => (
                  <div key={user.id} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl group transition-all hover:border-indigo-200">
                    <div className="flex items-center gap-3">
                       <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-black text-xs">{user.name.charAt(0)}</div>
                       <div><p className="text-xs font-black text-slate-900">{user.name}</p><p className="text-[9px] text-slate-500 font-bold">{user.email} • Pass: {user.password}</p></div>
                    </div>
                    <button onClick={() => handleRemoveAllowedUser(user.id)} className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"><Trash2 size={16}/></button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="pt-8 border-t border-slate-50 flex gap-4">
            <button onClick={() => { setShowSettings(false); pushNotification('إعدادات النظام', 'تم تحديث كافة البيانات', 'info'); }} className="flex-1 bg-[#1a4a8d] text-white py-5 rounded-3xl font-black text-md shadow-2xl hover:bg-blue-800 transition-all flex items-center justify-center gap-3">
              <Save size={20} /> حفظ الإعدادات والعودة
            </button>
            <button onClick={() => setShowSettings(false)} className="px-10 py-5 bg-slate-100 text-slate-500 rounded-3xl font-black text-md hover:bg-slate-200">
              إلغاء
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCompanySettings({ ...companySettings, logo: reader.result as string });
        pushNotification('تحديث الشعار', 'تم تغيير شعار المنشأة بنجاح', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden font-['Tajawal']" dir="rtl">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full"></div>
        <div className="max-w-md w-full relative z-10 animate-in fade-in zoom-in duration-500">
          <div className="bg-white/5 backdrop-blur-3xl p-12 rounded-[3.5rem] border border-white/10 shadow-2xl">
            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6"><Building2 size={40} className="text-white" /></div>
              <h1 className="text-2xl font-black text-white mb-2 tracking-tight">بوابة الدخول للمنشأة</h1>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Binaa ERP Management System</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-6">
              {loginError && <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-2xl flex items-center gap-3 text-rose-500 text-xs font-black animate-bounce"><AlertCircle size={18} /> {loginError}</div>}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white font-bold outline-none focus:border-blue-500 transition-all text-sm" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">كلمة المرور</label>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input type={showPassword ? 'text' : 'password'} required className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white font-bold outline-none focus:border-blue-500 transition-all text-sm" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                </div>
              </div>
              <div className="flex items-center justify-between px-1">
                <button type="button" onClick={() => setRememberMe(!rememberMe)} className="flex items-center gap-2 group cursor-pointer">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all border ${rememberMe ? 'bg-blue-600 border-blue-600 text-white' : 'border-white/20 bg-white/5 text-transparent'}`}>{rememberMe ? <CheckSquare size={14} /> : <Square size={14} />}</div>
                  <span className="text-[11px] font-bold text-slate-400 group-hover:text-white transition-colors">تذكرني على هذا الجهاز</span>
                </button>
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black text-sm shadow-xl transition-all">دخول النظام</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex font-['Tajawal'] overflow-hidden" dir="rtl">
      {showWelcomeToast && (
        <div className="fixed bottom-10 right-10 z-[1000] animate-in slide-in-from-right-10 duration-500">
           <div className="bg-slate-900 text-white p-6 rounded-[2.5rem] shadow-2xl border border-white/10 flex items-center gap-5 min-w-[320px]">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center"><Sparkles size={28} className="animate-pulse" /></div>
              <div className="flex-1"><h4 className="font-black text-md">أهلاً بك يا {loggedInUser?.name}!</h4><p className="text-[10px] text-slate-400 font-bold tracking-widest">تم تسجيل الدخول بنجاح</p></div>
              <button onClick={() => setShowWelcomeToast(false)}><X size={20} /></button>
           </div>
        </div>
      )}

      <aside 
        className={`
          fixed inset-y-0 right-0 z-50 bg-slate-900 text-white transform transition-all duration-300 ease-in-out lg:relative lg:translate-x-0
          ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
          ${isSidebarCollapsed ? 'w-20' : 'w-72'}
        `}
      >
        <div className="h-full flex flex-col overflow-hidden">
          <div className={`p-6 space-y-6 border-b border-white/5 ${isSidebarCollapsed ? 'flex flex-col items-center' : ''}`}>
            <div className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-between'} gap-3`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shrink-0"><Building2 size={24} /></div>
                {!isSidebarCollapsed && (
                  <div className="animate-in fade-in duration-300">
                    <h1 className="text-lg font-black tracking-tighter">نظام بناء</h1>
                    <p className="text-[10px] text-blue-400 font-bold uppercase">Enterprise v3.0</p>
                  </div>
                )}
              </div>
              <button 
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className="hidden lg:flex w-8 h-8 rounded-lg bg-white/5 items-center justify-center hover:bg-white/10 text-slate-400 hover:text-white transition-all"
              >
                {isSidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
              </button>
            </div>

            <div className={`bg-white/5 p-1 rounded-2xl flex gap-1 ${isSidebarCollapsed ? 'flex-col p-1' : ''}`}>
              <button 
                onClick={() => { setCurrentModule('accounting'); setShowSettings(false); }} 
                className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${currentModule === 'accounting' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                title="المحاسبة"
              >
                <Calculator size={18} />
                {!isSidebarCollapsed && <span className="text-[9px] font-black mt-1 animate-in slide-in-from-top-1">المحاسبة</span>}
              </button>
              <button 
                onClick={() => { setCurrentModule('hr'); setShowSettings(false); }} 
                className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${currentModule === 'hr' ? 'bg-emerald-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                title="الموظفين"
              >
                <Users size={18} />
                {!isSidebarCollapsed && <span className="text-[9px] font-black mt-1 animate-in slide-in-from-top-1">الموظفين</span>}
              </button>
            </div>
          </div>

          <div className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
            {currentModule === 'accounting' ? (
              NAVIGATION.map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => { setActiveTab(item.id); setShowSettings(false); if (window.innerWidth < 1024) setIsSidebarOpen(false); }} 
                  className={`
                    w-full flex items-center px-4 py-3.5 rounded-xl transition-all group relative
                    ${isSidebarCollapsed ? 'justify-center' : 'gap-4'}
                    ${!showSettings && activeTab === item.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5 hover:text-white'}
                  `}
                  title={item.label}
                >
                  <div className="shrink-0">{item.icon}</div>
                  {!isSidebarCollapsed && (
                    <span className="text-[11px] font-bold whitespace-nowrap animate-in slide-in-from-right-2">{item.label}</span>
                  )}
                  {isSidebarCollapsed && !showSettings && activeTab === item.id && (
                    <div className="absolute right-0 w-1 h-6 bg-white rounded-l-full"></div>
                  )}
                </button>
              ))
            ) : (
              <div className={`bg-emerald-500/5 rounded-2xl border border-emerald-500/10 ${isSidebarCollapsed ? 'p-3 flex justify-center' : 'p-4'}`}>
                {isSidebarCollapsed ? (
                   <ShieldCheck size={20} className="text-emerald-400" />
                ) : (
                   <p className="text-[10px] text-emerald-400 font-black flex items-center gap-2">
                     <ShieldCheck size={14}/> نظام الموارد البشرية
                   </p>
                )}
              </div>
            )}
          </div>

          <div className={`p-4 border-t border-white/5 space-y-2 ${isSidebarCollapsed ? 'flex flex-col items-center' : ''}`}>
            <button 
              onClick={() => setShowSettings(true)} 
              className={`w-full flex items-center px-4 py-3.5 rounded-xl text-[11px] font-bold transition-all ${showSettings ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white hover:bg-white/5'} ${isSidebarCollapsed ? 'justify-center' : 'gap-4'}`}
              title="الإعدادات"
            >
              <Settings size={18} />
              {!isSidebarCollapsed && <span>الإعدادات</span>}
            </button>
            
            <div className={`pt-4 flex items-center px-4 border-t border-white/5 ${isSidebarCollapsed ? 'justify-center' : 'gap-3'}`}>
               <div className="w-9 h-9 rounded-full bg-blue-600/20 flex items-center justify-center font-black text-blue-400 text-[10px] uppercase shrink-0">
                 {loggedInUser?.name.charAt(0)}
               </div>
               {!isSidebarCollapsed && (
                 <div className="flex-1 overflow-hidden animate-in fade-in">
                   <p className="text-[10px] font-black truncate">{loggedInUser?.name}</p>
                   <p className="text-[8px] text-slate-500 font-bold uppercase truncate">
                     {loggedInUser?.email === '1' ? 'Admin' : (loggedInUser?.email === MASTER_ADMIN.email ? 'Admin' : 'User')}
                   </p>
                 </div>
               )}
               {!isSidebarCollapsed && (
                 <button onClick={handleLogout} className="text-slate-600 hover:text-rose-500 transition-colors shrink-0">
                   <LogOut size={16} />
                 </button>
               )}
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsSidebarOpen(false)}
          className="lg:hidden absolute top-6 left-[-50px] w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-2xl"
        >
          <X size={20} />
        </button>
      </aside>

      {isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 flex flex-col h-screen overflow-hidden transition-all duration-300">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-40 shadow-sm shrink-0">
          <div className="flex items-center gap-6">
            <button 
              className="lg:hidden text-slate-900 hover:bg-slate-100 p-2 rounded-xl transition-all" 
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>
            
            <button 
              className="hidden lg:flex text-slate-400 hover:text-slate-900 hover:bg-slate-50 p-2 rounded-xl transition-all"
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              title={isSidebarCollapsed ? "توسيع" : "تصغير"}
            >
              {isSidebarCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
            </button>

            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm ${currentModule === 'hr' ? 'bg-emerald-600' : 'bg-blue-600'}`}>
                {currentModule === 'hr' ? <Users size={18} /> : <Calculator size={18} />}
              </div>
              <h2 className="text-sm font-black text-slate-800">
                {showSettings ? 'إعدادات النظام' : (currentModule === 'hr' ? 'الموارد البشرية' : NAVIGATION.find(n => n.id === activeTab)?.label)}
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="relative" ref={notificationRef}>
               <button 
                 onClick={() => setShowNotifications(!showNotifications)}
                 className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all relative ${showNotifications ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
               >
                 <Bell size={20} />
                 {notifications.some(n => !n.isRead) && (
                   <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white animate-pulse"></span>
                 )}
               </button>

               {showNotifications && (
                 <div className="absolute top-12 left-0 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 z-[100] overflow-hidden animate-in fade-in slide-in-from-top-2 origin-top-left">
                   <div className="p-5 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                     <h4 className="font-black text-xs text-slate-900">سجل العمليات ({notifications.length})</h4>
                     {notifications.length > 0 && <button onClick={() => setNotifications([])} className="text-[10px] font-bold text-blue-600 hover:underline">مسح الكل</button>}
                   </div>
                   <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                     {notifications.length === 0 ? (
                       <div className="p-10 text-center">
                         <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3"><Bell size={20} className="text-slate-300" /></div>
                         <p className="text-[10px] font-bold text-slate-400">لا توجد عمليات مسجلة</p>
                       </div>
                     ) : (
                       <div className="divide-y divide-slate-50">
                         {notifications.map(notif => (
                           <div key={notif.id} className="p-5 hover:bg-slate-50 transition-colors flex gap-4 items-start cursor-pointer group">
                             <div className={`mt-1 p-2 rounded-xl shrink-0 transition-transform group-hover:scale-110 ${
                               notif.type === 'warning' ? 'bg-rose-50 text-rose-500' : 
                               notif.type === 'success' ? 'bg-emerald-50 text-emerald-600' : 
                               'bg-blue-50 text-blue-600'
                             }`}>
                               {notif.type === 'warning' ? <Trash2 size={14} /> : notif.type === 'success' ? <CheckCircle2 size={14} /> : <Pencil size={14} />}
                             </div>
                             <div className="space-y-1">
                               <h5 className="font-black text-xs text-slate-900">{notif.title}</h5>
                               <p className="text-[10px] text-slate-500 font-bold leading-relaxed">{notif.message}</p>
                               <div className="flex items-center gap-1 text-[8px] text-slate-300 font-bold uppercase mt-2">
                                 <Clock size={10} /> {new Date(notif.date).toLocaleTimeString('ar-BH', { hour: '2-digit', minute: '2-digit' })}
                               </div>
                             </div>
                           </div>
                         ))}
                       </div>
                     )}
                   </div>
                 </div>
               )}
             </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8 bg-[#f8f9fc] custom-scrollbar">
          <div className="max-w-[1600px] mx-auto">
            {renderModuleContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
