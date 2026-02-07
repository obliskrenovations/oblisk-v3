
import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, FolderKanban, CheckSquare, Coins, ShoppingCart, 
  FileText, Search, Bell, Plus, Filter, MoreHorizontal, ArrowUpRight, 
  ArrowDownRight, Calendar, ChevronRight, ChevronLeft, PieChart, Clock, Building2,
  TrendingUp, AlertCircle, FileCheck, X, Trash2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Project, ManagementTab, Task, PurchaseOrder, BusinessDetails } from '../types';
import { generateId, getTranslation, calculateProjectTotals } from '../utils';

interface ManagementSuiteProps {
  projects: Project[];
  tasks: Task[];
  businessDetails: BusinessDetails;
  onCreateProject: () => void;
  onSaveTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onBack: () => void;
}

const MOCK_POS: PurchaseOrder[] = [
  { id: 'PO-992', supplier: 'Travis Perkins', project: 'Smith Residence', total: 1250, status: 'Approved', items: 12 },
  { id: 'PO-993', supplier: 'Howdens', project: 'Unit 4 Conversion', total: 4500, status: 'Pending', items: 1 },
  { id: 'PO-994', supplier: 'Screwfix', project: 'Smith Residence', total: 120, status: 'Delivered', items: 5 },
];

const ManagementSuite: React.FC<ManagementSuiteProps> = ({ projects, tasks, businessDetails, onCreateProject, onSaveTask, onDeleteTask, onBack }) => {
  const [activeTab, setActiveTab] = useState<ManagementTab>('DASHBOARD');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Task Modal State
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [newTask, setNewTask] = useState<Partial<Task>>({ status: 'Todo', priority: 'Medium' });

  const t = (key: any) => getTranslation(businessDetails.country, key);
  const currencySymbol = businessDetails.country === 'ES' ? '€' : '£';

  // --- Dynamic Stats ---
  const { totalRevenue, activeProjectsCount, pendingTasksCount, projectBudgets } = useMemo(() => {
      let revenue = 0;
      let activeCount = 0;
      
      const budgets = projects.map(p => {
          const { total } = calculateProjectTotals(p);
          if (p.status !== 'Completed' && p.status !== 'Draft') {
              revenue += total;
              activeCount++;
          }
          return { name: p.clientName, total };
      });

      return {
          totalRevenue: revenue,
          activeProjectsCount: activeCount,
          pendingTasksCount: tasks.filter(t => t.status !== 'Done').length,
          projectBudgets: budgets.slice(0, 5) // Top 5 for chart
      };
  }, [projects, tasks]);

  // --- Components ---

  const SidebarItem = ({ tab, icon: Icon, label }: { tab: ManagementTab, icon: any, label: string }) => (
    <button 
      onClick={() => setActiveTab(tab)}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === tab ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
    >
      <Icon size={18} strokeWidth={2} />
      {label}
    </button>
  );

  const StatCard = ({ label, value, trend, trendValue, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
          <Icon size={20} className={color.replace('bg-', 'text-')} />
        </div>
        {trend && (
          <span className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${trend === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
            {trend === 'up' ? <ArrowUpRight size={12} className="mr-1"/> : <ArrowDownRight size={12} className="mr-1"/>}
            {trendValue}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-xs text-gray-500 font-medium tracking-wide uppercase">{label}</div>
    </div>
  );

  const StatusBadge = ({ status }: { status: string }) => {
    let styles = 'bg-gray-100 text-gray-600';
    if (['In Progress', 'Sent', 'Ordered'].includes(status)) styles = 'bg-blue-50 text-blue-700 border border-blue-100';
    if (['Done', 'Paid', 'Approved', 'Delivered', 'Completed'].includes(status)) styles = 'bg-green-50 text-green-700 border border-green-100';
    if (['Overdue', 'High'].includes(status)) styles = 'bg-red-50 text-red-700 border border-red-100';
    if (['Pending', 'Review', 'Todo'].includes(status)) styles = 'bg-orange-50 text-orange-700 border border-orange-100';

    return (
      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${styles}`}>
        {status}
      </span>
    );
  };

  const handleCreateTask = () => {
      if (!newTask.title || !newTask.project) return;
      
      const task: Task = {
          id: generateId(),
          title: newTask.title,
          project: newTask.project,
          status: (newTask.status as any) || 'Todo',
          priority: (newTask.priority as any) || 'Medium',
          dueDate: newTask.dueDate || new Date().toISOString(),
          assignee: newTask.assignee,
          country: businessDetails.country
      };
      
      onSaveTask(task);
      setIsTaskModalOpen(false);
      setNewTask({ status: 'Todo', priority: 'Medium' });
  };

  // --- Views ---

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label={t('totalRevenue')} value={`${currencySymbol}${totalRevenue.toLocaleString(undefined, {maximumFractionDigits: 0})}`} trend="up" trendValue="Active" icon={Coins} color="bg-emerald-500" />
        <StatCard label={t('activeProjects')} value={activeProjectsCount.toString()} trend={activeProjectsCount > 0 ? "up" : undefined} trendValue="Projects" icon={FolderKanban} color="bg-blue-500" />
        <StatCard label="Pending Orders" value="3" trend="down" trendValue="Waiting" icon={ShoppingCart} color="bg-orange-500" />
        <StatCard label={t('openTasks')} value={pendingTasksCount.toString()} trend="up" trendValue="Due" icon={CheckSquare} color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart - Project Budgets */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900">Project Values</h3>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectBudgets}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} tickFormatter={(val) => `${val/1000}k`} />
                <Tooltip cursor={{fill: 'transparent'}} formatter={(value: number) => `${currencySymbol}${value.toLocaleString()}`} />
                <Bar dataKey="total" fill="#545e46" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Projects List */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-900">Recent Activity</h3>
                <button onClick={() => setActiveTab('PROJECTS')} className="text-xs font-bold text-blue-600 hover:text-blue-700">View All</button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4">
                {projects.slice(0, 5).map(project => (
                    <div key={project.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xs text-gray-500 shrink-0">
                            {project.clientName.substring(0,2).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-bold text-gray-900 truncate">{project.clientName}</h4>
                            <p className="text-xs text-gray-500 truncate">{project.status}</p>
                        </div>
                        <ChevronRight size={16} className="text-gray-400" />
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );

  const renderProjects = () => (
      <div className="space-y-6">
          <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{t('projects')}</h2>
              <button onClick={onCreateProject} className="bg-black text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-gray-800"><Plus size={16}/> {t('newProject')}</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => (
                  <div key={project.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
                      <div className="flex justify-between items-start mb-4">
                          <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-lg text-gray-600">
                              {project.clientName.charAt(0)}
                          </div>
                          <StatusBadge status={project.status} />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-1">{project.clientName}</h3>
                      <p className="text-sm text-gray-500 mb-4 line-clamp-1">{project.address}</p>
                      
                      <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                          <div className="text-xs font-bold text-gray-400">Total Value</div>
                          <div className="text-lg font-bold text-[#545e46]">{currencySymbol}{calculateProjectTotals(project).total.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                      </div>
                  </div>
              ))}
          </div>
      </div>
  );

  const renderTasks = () => (
      <div className="space-y-6">
          <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{t('tasks')}</h2>
              <button onClick={() => setIsTaskModalOpen(true)} className="bg-black text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-gray-800"><Plus size={16}/> {t('newTask')}</button>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">{t('status')}</th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">{t('description')}</th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">{t('projectDetails')}</th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">{t('priority')}</th>
                          <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">{t('dueDate')}</th>
                          <th className="px-6 py-4"></th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                      {tasks.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-gray-400">No tasks found.</td></tr>}
                      {tasks.map(task => (
                          <tr key={task.id} className="hover:bg-gray-50 group">
                              <td className="px-6 py-4"><StatusBadge status={task.status} /></td>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">{task.title}</td>
                              <td className="px-6 py-4 text-sm text-gray-500">{task.project}</td>
                              <td className="px-6 py-4"><span className={`text-xs font-bold ${task.priority === 'High' ? 'text-red-600' : task.priority === 'Medium' ? 'text-orange-600' : 'text-blue-600'}`}>{task.priority}</span></td>
                              <td className="px-6 py-4 text-sm text-gray-500">{new Date(task.dueDate).toLocaleDateString()}</td>
                              <td className="px-6 py-4 text-right">
                                  <button onClick={() => onDeleteTask(task.id)} className="text-gray-400 hover:text-red-600 p-2"><Trash2 size={16}/></button>
                              </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      </div>
  );

  const renderProcurement = () => (
      <div className="space-y-6">
          <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{t('procurement')}</h2>
              <button className="bg-black text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-gray-800"><Plus size={16}/> {t('newPO')}</button>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                  <h3 className="font-bold text-gray-700 text-sm uppercase tracking-wide">Purchase Orders</h3>
              </div>
              <div className="divide-y divide-gray-100">
                  {MOCK_POS.map(po => (
                      <div key={po.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                          <div>
                              <div className="flex items-center gap-2 mb-1">
                                  <span className="font-bold text-gray-900 text-sm">{po.supplier}</span>
                                  <span className="text-xs text-gray-400">• {po.id}</span>
                              </div>
                              <div className="text-xs text-gray-500">{po.project} • {po.items} items</div>
                          </div>
                          <div className="flex items-center gap-4">
                              <span className="font-bold text-sm text-gray-900">{currencySymbol}{po.total.toLocaleString()}</span>
                              <StatusBadge status={po.status} />
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </div>
  );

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
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 ml-9">{t('management')}</div>
        </div>

        <div className="flex-1 px-4 space-y-1">
            <SidebarItem tab="DASHBOARD" icon={LayoutDashboard} label={t('dashboard')} />
            <SidebarItem tab="PROJECTS" icon={FolderKanban} label={t('projects')} />
            <SidebarItem tab="TASKS" icon={CheckSquare} label={t('tasks')} />
            <SidebarItem tab="PROCUREMENT" icon={ShoppingCart} label={t('procurement')} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0 z-10">
            <h1 className="text-lg font-bold text-gray-900 capitalize">{activeTab.toLowerCase()}</h1>
            <div className="flex items-center gap-4">
                <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors"><Bell size={20} /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span></button>
                <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-xs">{businessDetails.contactName.charAt(0)}</div>
            </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
            <div className="max-w-7xl mx-auto">
                {activeTab === 'DASHBOARD' && renderDashboard()}
                {activeTab === 'PROJECTS' && renderProjects()}
                {activeTab === 'TASKS' && renderTasks()}
                {activeTab === 'PROCUREMENT' && renderProcurement()}
            </div>
        </main>
      </div>

      {/* Task Modal */}
      {isTaskModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-in zoom-in-95 duration-200">
                  <div className="flex justify-between items-center p-6 border-b border-gray-100">
                      <h2 className="text-xl font-bold text-gray-900">{t('newTask')}</h2>
                      <button onClick={() => setIsTaskModalOpen(false)}><X className="text-gray-400 hover:text-gray-600" /></button>
                  </div>
                  <div className="p-6 space-y-4">
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('description')}</label>
                          <input type="text" value={newTask.title || ''} onChange={(e) => setNewTask({...newTask, title: e.target.value})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black" placeholder="Task title..." />
                      </div>
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Project</label>
                          <select 
                              value={newTask.project || ''} 
                              onChange={(e) => setNewTask({...newTask, project: e.target.value})}
                              className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black"
                          >
                              <option value="">Select Project...</option>
                              {projects.map(p => <option key={p.id} value={p.clientName}>{p.clientName}</option>)}
                          </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('status')}</label>
                              <select value={newTask.status} onChange={(e) => setNewTask({...newTask, status: e.target.value as any})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black">
                                  <option value="Todo">Todo</option>
                                  <option value="In Progress">In Progress</option>
                                  <option value="Review">Review</option>
                                  <option value="Done">Done</option>
                              </select>
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('priority')}</label>
                              <select value={newTask.priority} onChange={(e) => setNewTask({...newTask, priority: e.target.value as any})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black">
                                  <option value="Low">Low</option>
                                  <option value="Medium">Medium</option>
                                  <option value="High">High</option>
                              </select>
                          </div>
                      </div>
                      <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('dueDate')}</label>
                          <input type="date" value={newTask.dueDate ? newTask.dueDate.split('T')[0] : ''} onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})} className="w-full bg-white border border-gray-200 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-black" />
                      </div>
                  </div>
                  <div className="p-6 border-t border-gray-100 flex justify-end">
                      <button onClick={handleCreateTask} disabled={!newTask.title || !newTask.project} className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-800 disabled:opacity-50">Create Task</button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default ManagementSuite;
