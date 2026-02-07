
import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, PieChart, FileText, CreditCard, Banknote, Users, 
  Settings, ChevronRight, Bell, Search, Plus, Filter, Download, 
  Briefcase, CheckCircle, AlertCircle, TrendingUp, TrendingDown,
  Building2, ChevronLeft, LogOut, Receipt, ArrowRight, Upload, Landmark,
  Calendar, X, Trash2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { Project, BusinessDetails, Invoice, Expense, BankTransaction, Timesheet } from '../types';
import { generateId, getTranslation, calculateProjectTotals } from '../utils';

interface AccountingSuiteProps {
  businessDetails: BusinessDetails;
  projects: Project[];
  invoices: Invoice[];
  expenses: Expense[];
  onSaveInvoice: (invoice: Invoice) => void;
  onSaveExpense: (expense: Expense) => void;
  onUpdateBusinessDetails: (details: BusinessDetails) => void;
  onBack: () => void;
}

type AuthState = 'LOGIN' | 'ONBOARDING' | 'AUTHENTICATED';
type AccountingTab = 'DASHBOARD' | 'PROJECTS' | 'INVOICING' | 'EXPENSES' | 'BANKING' | 'VAT' | 'PAYROLL' | 'REPORTS' | 'SETTINGS';

const MOCK_TRANSACTIONS: BankTransaction[] = [
    { id: 'tx1', date: '2024-03-20', description: 'Travis Perkins Materials', amount: 450.00, type: 'Debit', status: 'Unmatched' },
    { id: 'tx2', date: '2024-03-21', description: 'Client Payment - Smith', amount: 12500.00, type: 'Credit', status: 'Matched', matchedRecordId: 'inv-123' },
    { id: 'tx3', date: '2024-03-22', description: 'Fuel Station Shell', amount: 85.50, type: 'Debit', status: 'Unmatched' },
    { id: 'tx4', date: '2024-03-22', description: 'Screwfix Direct', amount: 120.00, type: 'Debit', status: 'Unmatched' },
];

const AccountingSuite: React.FC<AccountingSuiteProps> = ({ 
  businessDetails, 
  projects, 
  invoices, 
  expenses,
  onSaveInvoice,
  onSaveExpense,
  onUpdateBusinessDetails, 
  onBack 
}) => {
  const [authState, setAuthState] = useState<AuthState>('LOGIN');
  const [activeTab, setActiveTab] = useState<AccountingTab>('DASHBOARD');
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal States
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  
  // Local state for forms
  const [newInvoice, setNewInvoice] = useState<Partial<Invoice>>({ date: new Date().toISOString().split('T')[0], status: 'Draft' });
  const [newExpense, setNewExpense] = useState<Partial<Expense>>({ date: new Date().toISOString().split('T')[0], status: 'Pending' });

  const t = (key: any) => getTranslation(businessDetails.country, key);
  const currencySymbol = businessDetails.country === 'ES' ? '€' : '£';

  // --- Dynamic Calculations ---

  const { totalRevenue, totalExpenses, cashBalance, pendingInvoicesAmount, vatLiability, cashflowData, profitData } = useMemo(() => {
      // 1. Financial Totals
      const rev = invoices.reduce((sum, inv) => sum + (inv.status === 'Paid' ? inv.totalAmount : 0), 0);
      const exp = expenses.reduce((sum, ex) => sum + ex.amount, 0);
      const bal = rev - exp;
      const pending = invoices.filter(i => i.status === 'Sent' || i.status === 'Overdue').reduce((sum, i) => sum + i.totalAmount, 0);
      
      // 2. VAT
      const vatIn = invoices.reduce((sum, i) => sum + i.vatAmount, 0);
      const vatOut = expenses.reduce((sum, e) => sum + e.vatAmount, 0);
      const vatNet = vatIn - vatOut;

      // 3. Cashflow Chart Data (Group by Month)
      const months: Record<string, {name: string, in: number, out: number}> = {};
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      
      // Initialize last 6 months
      for (let i = 5; i >= 0; i--) {
          const d = new Date();
          d.setMonth(d.getMonth() - i);
          const key = `${d.getFullYear()}-${d.getMonth()}`;
          months[key] = { name: monthNames[d.getMonth()], in: 0, out: 0 };
      }

      invoices.forEach(inv => {
          if (inv.status === 'Paid') {
              const d = new Date(inv.date);
              const key = `${d.getFullYear()}-${d.getMonth()}`;
              if (months[key]) months[key].in += inv.totalAmount;
          }
      });

      expenses.forEach(ex => {
          const d = new Date(ex.date);
          const key = `${d.getFullYear()}-${d.getMonth()}`;
          if (months[key]) months[key].out += ex.amount;
      });

      // 4. Project Profitability
      const pData = projects.map(p => {
          const { total } = calculateProjectTotals(p);
          const pExpenses = expenses.filter(e => e.projectId === p.id).reduce((s, e) => s + e.amount, 0);
          const profit = total - pExpenses;
          const margin = total > 0 ? (profit / total) * 100 : 0;
          return {
              name: p.clientName,
              profit: profit,
              margin: Math.round(margin)
          };
      }).sort((a, b) => b.profit - a.profit).slice(0, 5); // Top 5

      return {
          totalRevenue: rev,
          totalExpenses: exp,
          cashBalance: bal,
          pendingInvoicesAmount: pending,
          vatLiability: vatNet,
          cashflowData: Object.values(months),
          profitData: pData
      };
  }, [invoices, expenses, projects]);

  // --- Handlers ---

  const handleCreateInvoice = () => {
      if (!newInvoice.client || !newInvoice.amount) return;
      const amount = parseFloat(newInvoice.amount as any);
      const vat = amount * 0.20; // 20% VAT assumption for demo
      const total = amount + vat;
      
      const inv: Invoice = {
          id: generateId(),
          number: `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
          client: newInvoice.client,
          project: newInvoice.project || '',
          projectId: newInvoice.projectId,
          amount: amount,
          vatAmount: vat,
          totalAmount: total,
          status: (newInvoice.status as any) || 'Draft',
          date: newInvoice.date || new Date().toISOString(),
          dueDate: newInvoice.dueDate || new Date().toISOString(),
          country: businessDetails.country
      };
      onSaveInvoice(inv);
      setIsInvoiceModalOpen(false);
      setNewInvoice({ date: new Date().toISOString().split('T')[0], status: 'Draft' });
  };

  const handleCreateExpense = () => {
      if (!newExpense.merchant || !newExpense.amount) return;
      const amount = parseFloat(newExpense.amount as any);
      const vat = amount * 0.20; // Simplified VAT logic
      
      const exp: Expense = {
          id: generateId(),
          merchant: newExpense.merchant,
          category: newExpense.category || 'General',
          amount: amount,
          vatAmount: vat,
          date: newExpense.date || new Date().toISOString(),
          projectId: newExpense.projectId,
          status: 'Approved',
          country: businessDetails.country
      };
      onSaveExpense(exp);
      setIsExpenseModalOpen(false);
      setNewExpense({ date: new Date().toISOString().split('T')[0], status: 'Pending' });
  };

  // --- 1. AUTH & ONBOARDING VIEWS ---

  const renderLogin = () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3 text-[#545e46]">
            <img src="1000246867.png" alt="OBLISK" className="h-8 w-auto object-contain" />
            <span className="font-bold text-2xl tracking-wide">OBLISK</span>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Welcome Back</h2>
        <p className="text-gray-500 text-center mb-8 text-sm">Sign in to your construction accounting platform</p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email Address</label>
            <input type="email" className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-black outline-none transition-all" placeholder="name@company.com" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Password</label>
            <input type="password" className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-black outline-none transition-all" placeholder="••••••••" />
          </div>
          <button onClick={() => setAuthState('ONBOARDING')} className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition-all shadow-lg transform hover:scale-[1.02]">Sign In</button>
        </div>
        <div className="mt-6 text-center text-xs text-gray-400">
          Don't have an account? <span className="text-black font-bold cursor-pointer hover:underline">Contact Sales</span>
        </div>
      </div>
    </div>
  );

  const renderOnboarding = () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg border border-gray-100">
        <div className="flex justify-between items-center mb-8">
           <h2 className="text-xl font-bold text-gray-900">Setup Wizard</h2>
           <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-500">Step {onboardingStep} of 3</span>
        </div>
        
        {onboardingStep === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-lg font-bold mb-2">{t('businessDetails')}</h3>
                <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('businessName')}</label><input type="text" defaultValue={businessDetails.businessName} className="w-full p-3 border rounded-lg bg-gray-50" /></div>
                <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('vat')} Number (Optional)</label><input type="text" placeholder="GB..." className="w-full p-3 border rounded-lg bg-gray-50" /></div>
                <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Country</label><select className="w-full p-3 border rounded-lg bg-gray-50"><option>United Kingdom</option><option>Spain</option></select></div>
                <div className="flex justify-end pt-4"><button onClick={() => setOnboardingStep(2)} className="bg-black text-white px-6 py-2 rounded-lg font-bold">Next</button></div>
            </div>
        )}

        {onboardingStep === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-lg font-bold mb-2">Connect Banking</h3>
                <div className="p-4 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 text-center py-8">
                    <Landmark size={48} className="mx-auto text-gray-300 mb-3" />
                    <p className="text-sm text-gray-500 mb-4">Connect your business bank account for automatic reconciliation.</p>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-700">Connect via Open Banking</button>
                </div>
                <div className="flex justify-between pt-4">
                    <button onClick={() => setOnboardingStep(1)} className="text-gray-500 font-bold text-sm">Back</button>
                    <button onClick={() => setOnboardingStep(3)} className="bg-gray-100 text-gray-900 px-6 py-2 rounded-lg font-bold hover:bg-gray-200">Skip for now</button>
                </div>
            </div>
        )}

        {onboardingStep === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-lg font-bold mb-2">Ready to go!</h3>
                <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex items-start gap-3">
                    <CheckCircle className="text-green-600 shrink-0" />
                    <p className="text-sm text-green-800">Your account has been configured. You can now start managing your construction finances.</p>
                </div>
                <div className="flex justify-end pt-4"><button onClick={() => setAuthState('AUTHENTICATED')} className="bg-black text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:scale-105 transition-transform">Enter Dashboard</button></div>
            </div>
        )}
      </div>
    </div>
  );

  // --- 2. MAIN APP VIEWS ---

  const renderDashboard = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">Financial Overview</h2>
            <div className="flex gap-2">
                <button onClick={() => setIsInvoiceModalOpen(true)} className="bg-black text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-2 hover:bg-gray-800"><Plus size={14}/> Invoice</button>
                <button onClick={() => setIsExpenseModalOpen(true)} className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-2 hover:bg-gray-50"><Upload size={14}/> Expense</button>
            </div>
        </div>
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-2"><span className="p-2 bg-green-50 text-green-600 rounded-lg"><Banknote size={20}/></span></div>
                <div className="text-2xl font-bold text-gray-900">{currencySymbol}{cashBalance.toLocaleString()}</div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Cash Balance</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-2"><span className="p-2 bg-red-50 text-red-600 rounded-lg"><AlertCircle size={20}/></span></div>
                <div className="text-2xl font-bold text-gray-900">{currencySymbol}{pendingInvoicesAmount.toLocaleString()}</div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">{t('pendingInvoices')}</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-2"><span className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Landmark size={20}/></span></div>
                <div className="text-2xl font-bold text-gray-900">{currencySymbol}{vatLiability.toLocaleString()}</div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">{t('vatEstimate')} (Current)</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-2"><span className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Briefcase size={20}/></span></div>
                <div className="text-2xl font-bold text-gray-900">{projects.length}</div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Active Projects</div>
            </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-6">{t('cashFlow')} (6 Months)</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={cashflowData}>
                            <defs>
                                <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                                <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/><stop offset="95%" stopColor="#ef4444" stopOpacity={0}/></linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} tickFormatter={(val) => `${val/1000}k`} />
                            <Tooltip formatter={(value: number) => `${currencySymbol}${value.toLocaleString()}`} />
                            <Area type="monotone" dataKey="in" stroke="#10b981" fillOpacity={1} fill="url(#colorIn)" name="Income" />
                            <Area type="monotone" dataKey="out" stroke="#ef4444" fillOpacity={1} fill="url(#colorOut)" name="Expenses" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-6">{t('projectProfitability')} (Top 5)</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={profitData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f3f4f6" />
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#374151', fontWeight: 600}} />
                            <Tooltip cursor={{fill: 'transparent'}} formatter={(value: number) => `${currencySymbol}${value.toLocaleString()}`} />
                            <Bar dataKey="profit" fill="#545e46" radius={[0, 4, 4, 0]} barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    </div>
  );

  const renderProjectsList = () => (
      <div className="space-y-6">
          <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Project Job Costing</h2>
              <div className="flex gap-2">
                  <input type="text" placeholder="Search..." className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none" />
                  <button className="bg-gray-100 p-2 rounded-lg text-gray-600 hover:bg-gray-200"><Filter size={20} /></button>
              </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => {
                  const { total } = calculateProjectTotals(project);
                  const projExpenses = expenses.filter(e => e.projectId === project.id).reduce((sum, e) => sum + e.amount, 0);
                  const margin = total > 0 ? ((total - projExpenses) / total) * 100 : 0;
                  
                  return (
                      <div key={project.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                          <div className="flex justify-between items-start mb-4">
                              <h3 className="font-bold text-lg text-gray-900">{project.clientName}</h3>
                              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${project.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>{project.status}</span>
                          </div>
                          <p className="text-xs text-gray-500 mb-4 truncate">{project.address}</p>
                          
                          <div className="space-y-3">
                              <div className="flex justify-between text-sm">
                                  <span className="text-gray-500">Budget (Quote)</span>
                                  <span className="font-bold">{currencySymbol}{total.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                  <span className="text-gray-500">Actual Cost</span>
                                  <span className="font-bold text-orange-600">{currencySymbol}{projExpenses.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                              </div>
                              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                  <div className={`h-full rounded-full ${projExpenses > total ? 'bg-red-500' : 'bg-green-500'}`} style={{width: `${Math.min((projExpenses/total)*100, 100)}%`}}></div>
                              </div>
                              <div className="pt-2 border-t border-gray-50 flex justify-between items-center">
                                  <span className="text-xs font-bold text-gray-400 uppercase">Margin</span>
                                  <span className={`text-sm font-bold ${margin < 10 ? 'text-red-600' : 'text-green-600'}`}>{margin.toFixed(1)}%</span>
                              </div>
                          </div>
                      </div>
                  );
              })}
          </div>
      </div>
  );

  const renderInvoicing = () => (
      <div className="space-y-6">
          <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{t('invoices')}</h2>
              <button onClick={() => setIsInvoiceModalOpen(true)} className="bg-black text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-gray-800"><Plus size={16}/> {t('newInvoice')}</button>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Invoice #</th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">{t('client')}</th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">{t('date')}</th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">{t('dueDate')}</th>
                          <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase">{t('amount')}</th>
                          <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase">{t('status')}</th>
                          <th className="px-6 py-4"></th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                      {invoices.length === 0 ? (
                          <tr><td colSpan={7} className="px-6 py-8 text-center text-gray-400 text-sm">No invoices found. Create one to get started.</td></tr>
                      ) : invoices.map(inv => (
                          <tr key={inv.id} className="hover:bg-gray-50">
                              <td className="px-6 py-4 text-sm font-bold text-gray-900">{inv.number}</td>
                              <td className="px-6 py-4 text-sm text-gray-600">{inv.client}</td>
                              <td className="px-6 py-4 text-sm text-gray-600">{inv.date}</td>
                              <td className="px-6 py-4 text-sm text-gray-600">{inv.dueDate}</td>
                              <td className="px-6 py-4 text-sm font-bold text-gray-900 text-right">{currencySymbol}{inv.totalAmount.toLocaleString()}</td>
                              <td className="px-6 py-4 text-center">
                                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${inv.status === 'Paid' ? 'bg-green-100 text-green-700' : inv.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>{inv.status}</span>
                              </td>
                              <td className="px-6 py-4 text-right"><button className="text-blue-600 hover:underline text-xs font-bold">View</button></td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      </div>
  );

  const renderExpenses = () => (
      <div className="space-y-6">
          <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{t('expenses')}</h2>
              <button onClick={() => setIsExpenseModalOpen(true)} className="bg-black text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-gray-800"><Upload size={16}/> {t('uploadReceipt')}</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div onClick={() => setIsExpenseModalOpen(true)} className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center p-8 text-gray-400 cursor-pointer hover:bg-gray-100 transition-colors">
                  <Receipt size={32} className="mb-2" />
                  <span className="text-sm font-bold">Manually Add Expense</span>
              </div>
              {expenses.length === 0 && <div className="col-span-2 bg-white p-6 rounded-xl border border-gray-200 text-center text-gray-400 text-sm flex items-center justify-center">No expenses recorded yet.</div>}
              {expenses.map(exp => (
                  <div key={exp.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex justify-between items-center">
                      <div>
                          <div className="font-bold text-gray-900">{exp.merchant}</div>
                          <div className="text-xs text-gray-500">{exp.category} • {exp.date}</div>
                      </div>
                      <div className="text-right">
                          <div className="font-bold text-gray-900">{currencySymbol}{exp.amount.toLocaleString()}</div>
                          <div className="text-[10px] text-gray-400">{t('vat')}: {currencySymbol}{exp.vatAmount.toFixed(2)}</div>
                      </div>
                  </div>
              ))}
          </div>
      </div>
  );

  const renderBanking = () => (
      <div className="space-y-6">
          <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{t('banking')} & Reconciliation</h2>
              <div className="text-sm text-gray-500">Last updated: Just now</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
              <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white"><Landmark size={24}/></div>
                  <div>
                      <h3 className="font-bold text-gray-900">Business Current Account</h3>
                      <p className="text-sm text-gray-500">Sort: {businessDetails.sortCode || 'xx-xx-xx'} • Acct: {businessDetails.accountNumber || 'xxxxxxxx'}</p>
                  </div>
                  <div className="ml-auto text-right">
                      <div className="text-2xl font-bold text-gray-900">{currencySymbol}{cashBalance.toLocaleString()}</div>
                      <div className="text-xs text-green-600 font-bold">Calculated Balance</div>
                  </div>
              </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                  <h3 className="font-bold text-gray-700 text-sm uppercase tracking-wide">Demo Transactions (Unlinked)</h3>
                  <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">Action Required</span>
              </div>
              <div className="divide-y divide-gray-100">
                  {MOCK_TRANSACTIONS.map(tx => (
                      <div key={tx.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                              <div className="text-xs text-gray-500 font-mono w-24">{tx.date}</div>
                              <div>
                                  <div className="font-bold text-gray-900 text-sm">{tx.description}</div>
                                  <div className="text-xs text-gray-400">{tx.type}</div>
                              </div>
                          </div>
                          <div className="flex items-center gap-6">
                              <span className={`font-bold text-sm ${tx.type === 'Credit' ? 'text-green-600' : 'text-gray-900'}`}>
                                  {tx.type === 'Credit' ? '+' : '-'}{currencySymbol}{tx.amount.toFixed(2)}
                              </span>
                              <button className="bg-blue-600 text-white px-3 py-1.5 rounded text-xs font-bold hover:bg-blue-700">Find Match</button>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </div>
  );

  const renderVat = () => (
      <div className="space-y-6">
          <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{t('vat')} (MTD)</h2>
              <button className="bg-black text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-gray-800">Submit Return</button>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
              <div className="inline-block p-4 rounded-full bg-blue-50 text-blue-600 mb-4"><Landmark size={32}/></div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">{currencySymbol}{vatLiability.toLocaleString()}</h3>
              <p className="text-gray-500 text-sm mb-6">Net {t('vat')} due based on recorded invoices/expenses</p>
              
              <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
                  <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-xs font-bold text-gray-500 uppercase mb-1">Sales {t('vat')}</div>
                      <div className="text-lg font-bold text-gray-900">{currencySymbol}{invoices.reduce((s,i) => s + i.vatAmount, 0).toLocaleString()}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-xs font-bold text-gray-500 uppercase mb-1">Purchase {t('vat')}</div>
                      <div className="text-lg font-bold text-gray-900">{currencySymbol}{expenses.reduce((s,e) => s + e.vatAmount, 0).toLocaleString()}</div>
                  </div>
              </div>
          </div>
      </div>
  );

  if (authState === 'LOGIN') return renderLogin();
  if (authState === 'ONBOARDING') return renderOnboarding();

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0 z-20">
        <div className="p-6">
          <button onClick={onBack} className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-gray-900 transition-colors mb-8 group">
            <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> {t('backToSuite')}
          </button>
          <div className="flex items-center gap-3 text-[#545e46]">
            <img src="1000246867.png" alt="OBLISK" className="h-8 w-auto object-contain" />
            <span className="font-bold text-xl tracking-wide">OBLISK</span>
          </div>
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 ml-9">{t('accounting')}</div>
        </div>

        <div className="flex-1 px-4 space-y-1">
            <button onClick={() => setActiveTab('DASHBOARD')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'DASHBOARD' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}><LayoutDashboard size={18}/> {t('dashboard')}</button>
            <button onClick={() => setActiveTab('PROJECTS')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'PROJECTS' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}><PieChart size={18}/> Job Costing</button>
            <button onClick={() => setActiveTab('INVOICING')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'INVOICING' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}><FileText size={18}/> {t('invoices')}</button>
            <button onClick={() => setActiveTab('EXPENSES')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'EXPENSES' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}><CreditCard size={18}/> {t('expenses')}</button>
            <button onClick={() => setActiveTab('BANKING')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'BANKING' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}><Landmark size={18}/> {t('banking')}</button>
            <button onClick={() => setActiveTab('VAT')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'VAT' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}><Banknote size={18}/> {t('vat')} (MTD)</button>
            <button onClick={() => setActiveTab('PAYROLL')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'PAYROLL' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}><Users size={18}/> {t('payroll')}</button>
            <button onClick={() => setActiveTab('REPORTS')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'REPORTS' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}><TrendingUp size={18}/> {t('reports')}</button>
        </div>

        <div className="p-4 border-t border-gray-100">
            <button onClick={() => setActiveTab('SETTINGS')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'SETTINGS' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}><Settings size={18}/> {t('settings')}</button>
            <button onClick={() => setAuthState('LOGIN')} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 mt-1"><LogOut size={18}/> Sign Out</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0 z-10">
            <h1 className="text-lg font-bold text-gray-900 capitalize">{activeTab.replace('_', ' ').toLowerCase()}</h1>
            <div className="flex items-center gap-4">
                <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors"><Bell size={20} /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span></button>
                <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-xs">{businessDetails.contactName.charAt(0)}</div>
            </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
            <div className="max-w-7xl mx-auto">
                {activeTab === 'DASHBOARD' && renderDashboard()}
                {activeTab === 'PROJECTS' && renderProjectsList()}
                {activeTab === 'INVOICING' && renderInvoicing()}
                {activeTab === 'EXPENSES' && renderExpenses()}
                {activeTab === 'BANKING' && renderBanking()}
                {activeTab === 'VAT' && renderVat()}
                {activeTab === 'PAYROLL' && (
                    <div className="text-center py-20 text-gray-400">
                        <Users size={48} className="mx-auto mb-4 opacity-20"/>
                        <h2 className="text-lg font-bold text-gray-600">{t('payroll')} & Timesheets</h2>
                        <p>Manage employee hours and weekly pay runs.</p>
                    </div>
                )}
                {activeTab === 'REPORTS' && (
                    <div className="text-center py-20 text-gray-400">
                        <FileText size={48} className="mx-auto mb-4 opacity-20"/>
                        <h2 className="text-lg font-bold text-gray-600">Financial Reports</h2>
                        <p>Download P&L, Balance Sheet, and Aged Debtors reports.</p>
                    </div>
                )}
                {activeTab === 'SETTINGS' && (
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 max-w-2xl">
                        <h2 className="text-xl font-bold mb-6">Accounting Settings</h2>
                        <div className="space-y-4">
                            <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Company Legal Name</label><input type="text" defaultValue={businessDetails.businessName} className="w-full p-2 border rounded" /></div>
                            <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Financial Year End</label><input type="date" className="w-full p-2 border rounded" /></div>
                            <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Base Currency</label><select className="w-full p-2 border rounded"><option>GBP (£)</option><option>EUR (€)</option></select></div>
                            <div className="pt-4"><button className="bg-black text-white px-6 py-2 rounded font-bold">Save Settings</button></div>
                        </div>
                    </div>
                )}
            </div>
        </main>
      </div>

      {/* NEW INVOICE MODAL */}
      {isInvoiceModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-in zoom-in-95 duration-200">
                  <div className="flex justify-between items-center p-6 border-b border-gray-100">
                      <h2 className="text-xl font-bold text-gray-900">Create Invoice</h2>
                      <button onClick={() => setIsInvoiceModalOpen(false)}><X className="text-gray-400 hover:text-gray-600" /></button>
                  </div>
                  <div className="p-6 space-y-4">
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Client Name</label>
                          <input type="text" value={newInvoice.client || ''} onChange={(e) => setNewInvoice({...newInvoice, client: e.target.value})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black" />
                      </div>
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Link to Project</label>
                          <select 
                              value={newInvoice.projectId || ''} 
                              onChange={(e) => {
                                  const proj = projects.find(p => p.id === e.target.value);
                                  setNewInvoice({...newInvoice, projectId: e.target.value, project: proj?.clientName, client: proj?.clientDetails.name || proj?.clientName})
                              }}
                              className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black"
                          >
                              <option value="">Select Project...</option>
                              {projects.map(p => <option key={p.id} value={p.id}>{p.clientName}</option>)}
                          </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Amount (Ex VAT)</label>
                              <input type="number" value={newInvoice.amount || ''} onChange={(e) => setNewInvoice({...newInvoice, amount: parseFloat(e.target.value)})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black" placeholder="0.00" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Due Date</label>
                              <input type="date" value={newInvoice.dueDate || ''} onChange={(e) => setNewInvoice({...newInvoice, dueDate: e.target.value})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black" />
                          </div>
                      </div>
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Status</label>
                          <select value={newInvoice.status} onChange={(e) => setNewInvoice({...newInvoice, status: e.target.value as any})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black">
                              <option value="Draft">Draft</option>
                              <option value="Sent">Sent</option>
                              <option value="Paid">Paid</option>
                          </select>
                      </div>
                  </div>
                  <div className="p-6 border-t border-gray-100 flex justify-end">
                      <button onClick={handleCreateInvoice} disabled={!newInvoice.amount} className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-800 disabled:opacity-50">Create Invoice</button>
                  </div>
              </div>
          </div>
      )}

      {/* NEW EXPENSE MODAL */}
      {isExpenseModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-in zoom-in-95 duration-200">
                  <div className="flex justify-between items-center p-6 border-b border-gray-100">
                      <h2 className="text-xl font-bold text-gray-900">Log Expense</h2>
                      <button onClick={() => setIsExpenseModalOpen(false)}><X className="text-gray-400 hover:text-gray-600" /></button>
                  </div>
                  <div className="p-6 space-y-4">
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Merchant / Supplier</label>
                          <input type="text" value={newExpense.merchant || ''} onChange={(e) => setNewExpense({...newExpense, merchant: e.target.value})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black" />
                      </div>
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Category</label>
                          <select value={newExpense.category || 'Materials'} onChange={(e) => setNewExpense({...newExpense, category: e.target.value})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black">
                              <option>Materials</option>
                              <option>Subcontractor</option>
                              <option>Plant Hire</option>
                              <option>Fuel/Travel</option>
                              <option>Office</option>
                          </select>
                      </div>
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Assign to Project</label>
                          <select 
                              value={newExpense.projectId || ''} 
                              onChange={(e) => setNewExpense({...newExpense, projectId: e.target.value})}
                              className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black"
                          >
                              <option value="">General Overhead</option>
                              {projects.map(p => <option key={p.id} value={p.id}>{p.clientName}</option>)}
                          </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Amount (Net)</label>
                              <input type="number" value={newExpense.amount || ''} onChange={(e) => setNewExpense({...newExpense, amount: parseFloat(e.target.value)})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black" placeholder="0.00" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Date</label>
                              <input type="date" value={newExpense.date || ''} onChange={(e) => setNewExpense({...newExpense, date: e.target.value})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black" />
                          </div>
                      </div>
                  </div>
                  <div className="p-6 border-t border-gray-100 flex justify-end">
                      <button onClick={handleCreateExpense} disabled={!newExpense.amount} className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-800 disabled:opacity-50">Save Expense</button>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};

export default AccountingSuite;
