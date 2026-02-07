
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Project, BusinessDetails, LabourRate, Country, TemplateData, SalesManager, GlobalPriceList, GlobalPriceItem, RoomDimensions, Worker, LineItemType } from '../types';
import { calculateProjectTotals, WhatsAppIcon, getTranslation, generateId } from '../utils';
import { Plus, Minus, Search, Calculator as CalculatorIcon, Edit, Copy, Trash2, Upload, Image as ImageIcon, MapPin, Menu, X, DollarSign, Home, Briefcase, ChevronDown, ChevronRight, ArrowUpDown, FilePlus, Settings, CheckSquare, Bath, Utensils, Camera, ChevronLeft, UserPlus, Users, MessageSquare, Package, Star, Ruler, HardHat, Phone, Calendar, PenTool, Box, MousePointerClick, Layers, Lightbulb, SortAsc, SortDesc, Contact, Mail, Globe, Check } from 'lucide-react';
import OnSiteBuilder from './OnSiteBuilder';

interface DashboardProps {
  projects: Project[];
  businessDetails: BusinessDetails;
  onUpdateBusinessDetails: (details: BusinessDetails) => void;
  onCreateProject: (templateData?: TemplateData) => void;
  onSelectProject: (project: Project) => void;
  onOpenSchedule: (project: Project) => void;
  defaultLabourRates: LabourRate[];
  onUpdateDefaultLabourRates: (rates: LabourRate[]) => void;
  onDeleteProject: (id: string) => void;
  onDuplicateProject: (project: Project) => void;
  onUpdateProject: (project: Project) => void;
  salesManagers: SalesManager[];
  onUpdateSalesManagers: (managers: SalesManager[]) => void;
  priceLists: GlobalPriceList;
  onUpdatePriceLists: (prices: GlobalPriceList) => void;
  workers: Worker[];
  onUpdateWorkers: (workers: Worker[]) => void;
  onBackToLanding: () => void;
  onGoToWebsite: () => void;
}

type DashboardModal = 'NONE' | 'PRELIM_RATES' | 'TEMPLATE_SELECTION' | 'PROJECT_IMAGES' | 'BUSINESS_DETAILS' | 'FEES_SETTINGS' | 'ADD_MANAGER' | 'ADD_WORKER' | 'GLOBAL_PRICES';
type SortOption = 'DATE_DESC' | 'DATE_ASC' | 'VALUE_DESC' | 'VALUE_ASC' | 'NAME_ASC';
type DashboardView = 'PROJECTS' | 'CRM';

// Custom CSS for Elastic Transition
const ANIMATION_CLASSES = {
    modal: "animate-in zoom-in-95 fade-in duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]",
    slideUp: "animate-in slide-in-from-bottom-8 fade-in duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
    slideRight: "animate-in slide-in-from-left-8 fade-in duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
    cardHover: "transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] hover:scale-[1.02] hover:shadow-xl"
};

// Helper Components for Template Modal
const ModalCounterCard = ({ label, value, onChange, unit, step = 1, min = 0, className = "" }: { label: string, value: number, onChange: (val: number) => void, unit?: string, step?: number, min?: number, className?: string }) => (
    <div className={`bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-between h-36 relative shadow-sm hover:border-gray-300 transition-colors ${className}`}>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</span>
        <div className="flex items-center justify-between w-full">
            <button onClick={() => onChange(Math.max(min, parseFloat((value - step).toFixed(2))))} className="w-10 h-10 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors border border-gray-100">
                <Minus size={18} />
            </button>
            <div className="flex flex-col items-center">
                <span className="text-4xl font-bold text-gray-900 tracking-tight leading-none">{value}</span>
                {unit && <span className="text-xs font-bold text-gray-300 mt-1 uppercase">{unit}</span>}
            </div>
            <button onClick={() => onChange(parseFloat((value + step).toFixed(2)))} className="w-10 h-10 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors border border-gray-100">
                <Plus size={18} />
            </button>
        </div>
    </div>
);

const DimensionInput = ({ label, value, onChange, unit = 'm' }: { label: string, value: number, onChange: (val: number) => void, unit?: string }) => (
    <div className="bg-gray-50 rounded-xl px-3 py-2 flex flex-col items-center border border-gray-200 w-full relative">
        <span className="text-[9px] font-bold text-gray-400 uppercase mb-0.5 tracking-wider">{label}</span>
        <div className="flex items-center w-full justify-between gap-1">
            <button onClick={() => onChange(Math.max(0, parseFloat((value - 0.1).toFixed(2))))} className="text-gray-400 hover:text-black p-1 hover:bg-gray-200 rounded transition-colors"><Minus size={14}/></button>
            <div className="text-xl font-bold text-gray-900 leading-none">{value}</div>
            <button onClick={() => onChange(parseFloat((value + 0.1).toFixed(2)))} className="text-gray-400 hover:text-black p-1 hover:bg-gray-200 rounded transition-colors"><Plus size={14}/></button>
        </div>
        <span className="text-[8px] text-gray-400 font-bold absolute bottom-1 right-2 opacity-50">{unit}</span>
    </div>
);

const ToggleSwitch = ({ checked, onChange, label, colorClass = "bg-[#25D366]" }: { checked: boolean, onChange: (c: boolean) => void, label?: string, colorClass?: string }) => (
    <label className="relative inline-flex items-center cursor-pointer group">
        <input type="checkbox" className="sr-only peer" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <div className={`w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full peer-checked:after:border-white peer-checked:${colorClass}`}></div>
        {label && <span className="ml-3 text-sm font-medium text-gray-900 group-hover:text-black">{label}</span>}
    </label>
);

const Dashboard: React.FC<DashboardProps> = ({ 
  projects, 
  businessDetails, 
  onUpdateBusinessDetails, 
  onCreateProject, 
  onSelectProject, 
  onOpenSchedule,
  defaultLabourRates,
  onUpdateDefaultLabourRates,
  onDeleteProject,
  onDuplicateProject,
  onUpdateProject,
  salesManagers,
  onUpdateSalesManagers,
  priceLists,
  onUpdatePriceLists,
  workers,
  onUpdateWorkers,
  onBackToLanding,
  onGoToWebsite
}) => {
  // ... (State and logic remains the same)
  const [localBusinessDetails, setLocalBusinessDetails] = useState<BusinessDetails>(businessDetails);
  const [localLabourRates, setLocalLabourRates] = useState<LabourRate[]>(defaultLabourRates);
  const [localPriceLists, setLocalPriceLists] = useState<GlobalPriceList>(priceLists);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const managerAvatarInputRef = useRef<HTMLInputElement>(null);
  const workerAvatarInputRef = useRef<HTMLInputElement>(null);
  const [selectedProjectIdForUpload, setSelectedProjectIdForUpload] = useState<string | null>(null);
  const [editingDesignProject, setEditingDesignProject] = useState<Project | undefined>(undefined);
  
  const [currentView, setCurrentView] = useState<DashboardView>('PROJECTS');
  const [isFeesMenuOpen, setIsFeesMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<DashboardModal>('NONE');
  const [showOnSiteBuilder, setShowOnSiteBuilder] = useState(false);

  const [sortOption, setSortOption] = useState<SortOption>('DATE_DESC');
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedManagerId, setSelectedManagerId] = useState<string | null>(null);

  const [managerFormId, setManagerFormId] = useState<string | null>(null); 
  const [managerFormName, setManagerFormName] = useState('');
  const [managerFormAvatar, setManagerFormAvatar] = useState<string>('');

  const [workerFormId, setWorkerFormId] = useState<string | null>(null);
  const [workerFormName, setWorkerFormName] = useState('');
  const [workerFormPhone, setWorkerFormPhone] = useState('');
  const [workerFormRole, setWorkerFormRole] = useState('');
  const [workerFormAvatar, setWorkerFormAvatar] = useState<string>('');

  const [activePriceCategory, setActivePriceCategory] = useState<keyof GlobalPriceList>('Demolition');

  const [templateSelection, setTemplateSelection] = useState<TemplateData>({
      type: 'Template',
      fullRenovation: true, 
      fullRenovationDetails: { totalSqm: 50, floors: 1 },
      rewire: false,
      newPlumbing: true,
      bathrooms: 1,
      bathroomDims: [{ length: 1.7, width: 1.9, height: 2.4 }],
      kitchens: 1,
      kitchenDims: [{ length: 2.0, width: 1.2, height: 2.4 }],
      quality: 'Medium'
  });

  const [galleryState, setGalleryState] = useState<{ projectId: string; type: 'BEFORE' | 'AFTER'; index: number } | null>(null);

  const t = (key: any) => getTranslation(businessDetails.country, key);
  const currencySymbol = businessDetails.country === 'ES' ? '€' : '£';

  // ... (Calculations and Handlers remain the same - reusing logic for brevity)
  const filteredProjects = useMemo(() => {
      let result = projects.filter(p => {
          const pCountry = p.country || 'UK';
          const countryMatch = pCountry === businessDetails.country;
          const managerMatch = selectedManagerId ? salesManagers.find(m => m.id === selectedManagerId)?.name === p.salesManager : true;
          const searchMatch = searchQuery ? p.clientName.toLowerCase().includes(searchQuery.toLowerCase()) || p.address.toLowerCase().includes(searchQuery.toLowerCase()) : true;
          return countryMatch && managerMatch && searchMatch;
      });
      result.sort((a, b) => {
          switch (sortOption) {
              case 'DATE_DESC': return new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime();
              case 'DATE_ASC': return new Date(a.lastModified).getTime() - new Date(b.lastModified).getTime();
              case 'VALUE_DESC': return calculateProjectTotals(b).total - calculateProjectTotals(a).total;
              case 'VALUE_ASC': return calculateProjectTotals(a).total - calculateProjectTotals(b).total;
              case 'NAME_ASC': return a.clientName.localeCompare(b.clientName);
              default: return 0;
          }
      });
      return result;
  }, [projects, businessDetails.country, selectedManagerId, salesManagers, searchQuery, sortOption]);

  const clientList = useMemo(() => {
      const clients: Record<string, { name: string, email: string, phone: string, address: string, totalProjects: number, totalValue: number, lastActive: Date }> = {};
      projects.forEach(p => {
          const name = p.clientDetails.name || p.clientName;
          if (!name) return;
          if (!clients[name]) {
              clients[name] = { name, email: p.clientDetails.email || '', phone: p.clientDetails.phone || '', address: p.clientDetails.addressLine1 || p.address || '', totalProjects: 0, totalValue: 0, lastActive: new Date(p.lastModified) };
          }
          clients[name].totalProjects += 1;
          clients[name].totalValue += calculateProjectTotals(p).total;
          const pDate = new Date(p.lastModified);
          if (pDate > clients[name].lastActive) clients[name].lastActive = pDate;
      });
      let list = Object.values(clients);
      if (searchQuery) {
          const q = searchQuery.toLowerCase();
          list = list.filter(c => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
      }
      return list.sort((a, b) => b.lastActive.getTime() - a.lastActive.getTime());
  }, [projects, searchQuery]);

  const filteredWorkers = useMemo(() => workers.filter(w => w.country === businessDetails.country), [workers, businessDetails.country]);

  const handleSaveBusinessDetails = () => { onUpdateBusinessDetails(localBusinessDetails); setActiveModal('NONE'); };
  const handleSaveRates = () => { onUpdateDefaultLabourRates(localLabourRates); setActiveModal('NONE'); };
  const handleSavePrices = () => { onUpdatePriceLists(localPriceLists); setActiveModal('NONE'); };
  const handleUpdateRate = (id: string, field: keyof LabourRate, value: any) => { setLocalLabourRates(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r)); };
  const handleUpdatePriceItem = (category: keyof GlobalPriceList, index: number, field: keyof GlobalPriceItem, value: any) => { setLocalPriceLists(prev => { const newList = [...prev[category]]; newList[index] = { ...newList[index], [field]: value }; return { ...prev, [category]: newList }; }); };
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => { const file = event.target.files?.[0]; if (file && selectedProjectIdForUpload) { const reader = new FileReader(); reader.onloadend = () => { const project = projects.find(p => p.id === selectedProjectIdForUpload); if (project) { onUpdateProject({ ...project, imageUrl: reader.result as string }); } setSelectedProjectIdForUpload(null); }; reader.readAsDataURL(file); } };
  const triggerImageUpload = (projectId: string) => { setSelectedProjectIdForUpload(projectId); setTimeout(() => { fileInputRef.current?.click(); }, 0); };
  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>, setFunction: (val: string) => void) => { const file = event.target.files?.[0]; if (file) { const reader = new FileReader(); reader.onloadend = () => { setFunction(reader.result as string); }; reader.readAsDataURL(file); } };
  const handleSaveManager = () => { if (!managerFormName.trim()) return; if (managerFormId) { const updatedManagers = salesManagers.map(m => m.id === managerFormId ? { ...m, name: managerFormName, imageUrl: managerFormAvatar } : m ); onUpdateSalesManagers(updatedManagers); } else { const newManager: SalesManager = { id: generateId(), name: managerFormName, imageUrl: managerFormAvatar }; onUpdateSalesManagers([...salesManagers, newManager]); } setManagerFormId(null); setManagerFormName(''); setManagerFormAvatar(''); setActiveModal('NONE'); };
  const handleSaveWorker = () => { if (!workerFormName.trim()) return; if (workerFormId) { const updatedWorkers = workers.map(w => w.id === workerFormId ? { ...w, name: workerFormName, phone: workerFormPhone, role: workerFormRole, imageUrl: workerFormAvatar } : w ); onUpdateWorkers(updatedWorkers); } else { const newWorker: Worker = { id: generateId(), name: workerFormName, phone: workerFormPhone, role: workerFormRole, imageUrl: workerFormAvatar, country: businessDetails.country }; onUpdateWorkers([...workers, newWorker]); } setWorkerFormId(null); setWorkerFormName(''); setWorkerFormPhone(''); setWorkerFormRole(''); setWorkerFormAvatar(''); setActiveModal('NONE'); };
  const handleEditManagerClick = (manager: SalesManager) => { setManagerFormId(manager.id); setManagerFormName(manager.name); setManagerFormAvatar(manager.imageUrl); };
  const handleEditWorkerClick = (worker: Worker) => { setWorkerFormId(worker.id); setWorkerFormName(worker.name); setWorkerFormPhone(worker.phone); setWorkerFormRole(worker.role); setWorkerFormAvatar(worker.imageUrl); };
  const handleDeleteManager = (id: string) => { const updated = salesManagers.filter(m => m.id !== id); onUpdateSalesManagers(updated); };
  const handleDeleteWorker = (id: string) => { const updated = workers.filter(w => w.id !== id); onUpdateWorkers(updated); };
  const handleCreateWithTemplate = () => { onCreateProject(templateSelection); setActiveModal('NONE'); setTemplateSelection({ type: 'Template', fullRenovation: true, fullRenovationDetails: { totalSqm: 50, floors: 1 }, rewire: false, newPlumbing: true, bathrooms: 1, bathroomDims: [{ length: 1.7, width: 1.9, height: 2.4 }], kitchens: 1, kitchenDims: [{ length: 2.0, width: 1.2, height: 2.4 }], quality: 'Medium' }); };
  const handleCreateFromOnSite = (newProject: Project) => { onUpdateProject(newProject); setShowOnSiteBuilder(false); setEditingDesignProject(undefined); onSelectProject(newProject); };
  const handleOpenDesign = (project: Project) => { setEditingDesignProject(project); setShowOnSiteBuilder(true); };
  const adjustRoomCount = (type: 'bathroom' | 'kitchen', delta: number) => { setTemplateSelection(prev => { const isBath = type === 'bathroom'; const currentCount = isBath ? prev.bathrooms : prev.kitchens; const currentDims = isBath ? prev.bathroomDims : prev.kitchenDims; let newCount = currentCount + delta; if (newCount < 0) newCount = 0; let newDims = [...currentDims]; if (delta > 0) { const defaultDim = isBath ? { length: 1.7, width: 1.7, height: 2.4 } : { length: 2.0, width: 1.0, height: 2.4 }; newDims.push(defaultDim); } else if (delta < 0 && newDims.length > 0) newDims.pop(); return { ...prev, [isBath ? 'bathrooms' : 'kitchens']: newCount, [isBath ? 'bathroomDims' : 'kitchenDims']: newDims }; }); };
  const updateRoomDim = (type: 'bathroom' | 'kitchen', index: number, field: keyof RoomDimensions, value: number) => { setTemplateSelection(prev => { const isBath = type === 'bathroom'; const dims = isBath ? [...prev.bathroomDims] : [...prev.kitchenDims]; if (dims[index]) dims[index] = { ...dims[index], [field]: value }; return { ...prev, [isBath ? 'bathroomDims' : 'kitchenDims']: dims }; }); };
  const openGallery = (projectId: string, type: 'BEFORE' | 'AFTER') => { setGalleryState({ projectId, type, index: 0 }); setActiveModal('PROJECT_IMAGES'); };
  const handleGalleryUpload = (event: React.ChangeEvent<HTMLInputElement>) => { const file = event.target.files?.[0]; if (file && galleryState) { const reader = new FileReader(); reader.onloadend = () => { const project = projects.find(p => p.id === galleryState.projectId); if (project) { const newImage = reader.result as string; const updatedProject = { ...project }; if (galleryState.type === 'BEFORE') updatedProject.beforeImages = [...(updatedProject.beforeImages || []), newImage]; else updatedProject.afterImages = [...(updatedProject.afterImages || []), newImage]; onUpdateProject(updatedProject); } }; reader.readAsDataURL(file); } };

  const getSortLabel = (opt: SortOption) => { switch(opt) { case 'DATE_DESC': return t('sort') + ': Newest'; case 'DATE_ASC': return t('sort') + ': Oldest'; case 'VALUE_DESC': return t('sort') + ': Value (High)'; case 'VALUE_ASC': return t('sort') + ': Value (Low)'; case 'NAME_ASC': return t('sort') + ': Name (A-Z)'; } };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* ... (Existing JSX for Header, Sidebar, Main Content, other modals) ... */}
      <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*"/>
      <input type="file" ref={galleryInputRef} onChange={handleGalleryUpload} className="hidden" accept="image/*"/>
      <input type="file" ref={managerAvatarInputRef} onChange={(e) => handleAvatarUpload(e, setManagerFormAvatar)} className="hidden" accept="image/*"/>
      <input type="file" ref={workerAvatarInputRef} onChange={(e) => handleAvatarUpload(e, setWorkerFormAvatar)} className="hidden" accept="image/*"/>

      {showOnSiteBuilder && <OnSiteBuilder businessDetails={businessDetails} existingProject={editingDesignProject} onClose={() => { setShowOnSiteBuilder(false); setEditingDesignProject(undefined); }} onSave={handleCreateFromOnSite} />}

      {/* OBLISK Header */}
      <div className="bg-[#545e46] h-64 w-full flex flex-col items-center justify-center shadow-lg relative overflow-visible group z-10">
         <button onClick={onBackToLanding} className="absolute top-6 left-6 flex items-center gap-2 text-white/50 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest z-50"><ChevronLeft size={14} /> {t('backToSuite')}</button>
         <div className="z-10 text-center select-none pt-4">
             <h1 className="text-white text-6xl font-bold tracking-[0.2em] uppercase mb-3 drop-shadow-md">OBLISK</h1>
             <p className="text-white/90 text-xl tracking-[0.5em] uppercase font-light drop-shadow-sm">quote calculator & CRM</p>
         </div>
         <img src="https://file-service-alpha.internal.replit.com/ri/user-65004383/e13f41a8-65b2-4d51-89e4-84c1f93f545a" alt="Texture" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay blur-sm scale-110 pointer-events-none"/>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-10 md:mt-8">
        <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-64 shrink-0">
                <div className="bg-white rounded-xl shadow-sm p-2 sticky top-8">
                    <nav className="space-y-1 mb-2">
                        <button onClick={() => setCurrentView('PROJECTS')} className={`w-full text-left px-4 py-2.5 text-sm font-medium rounded-md transition-colors flex items-center gap-3 ${currentView === 'PROJECTS' ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'}`}><Home size={16} /> {t('projects')}</button>
                        <button onClick={() => setCurrentView('CRM')} className={`w-full text-left px-4 py-2.5 text-sm font-medium rounded-md transition-colors flex items-center gap-3 ${currentView === 'CRM' ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'}`}><Contact size={16} /> CRM</button>
                        <button onClick={() => setActiveModal('BUSINESS_DETAILS')} className="w-full text-left px-4 py-2.5 text-sm font-medium rounded-md transition-colors flex items-center gap-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900"><Briefcase size={16} /> {t('businessDetails')}</button>
                    </nav>
                    <div className="border-t border-gray-100 pt-2">
                        <button onClick={() => setIsFeesMenuOpen(!isFeesMenuOpen)} className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50 rounded-md transition-colors uppercase tracking-wider"><span className="flex items-center gap-2"><DollarSign size={14} /> {t('feesSettings')}</span>{isFeesMenuOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}</button>
                        {isFeesMenuOpen && (<nav className="space-y-1 pl-2 mt-1 animate-in slide-in-from-top-2"><button onClick={() => setActiveModal('FEES_SETTINGS')} className="w-full text-left px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900"><CalculatorIcon size={14} /> {t('labourRates')}</button><button onClick={() => setActiveModal('PRELIM_RATES')} className="w-full text-left px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900"><Settings size={14} /> {t('prelimRates')}</button><button onClick={() => setActiveModal('GLOBAL_PRICES')} className="w-full text-left px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-3 text-gray-500 hover:bg-gray-50 hover:text-gray-900"><Package size={14} /> {t('materialPrices')}</button></nav>)}
                    </div>
                    <div className="border-t border-gray-100 pt-4 mt-2 px-2"><div className="flex items-center justify-between mb-3 px-2"><span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2"><HardHat size={12}/> {t('workers')}</span><button onClick={() => { setWorkerFormId(null); setWorkerFormName(''); setWorkerFormPhone(''); setWorkerFormRole(''); setWorkerFormAvatar(''); setActiveModal('ADD_WORKER'); }} className="text-gray-400 hover:text-blue-600 transition-colors"><Plus size={14} /></button></div><div className="grid grid-cols-4 gap-2">{filteredWorkers.map(worker => (<button key={worker.id} onClick={() => { setWorkerFormId(worker.id); setWorkerFormName(worker.name); setWorkerFormPhone(worker.phone); setWorkerFormRole(worker.role); setWorkerFormAvatar(worker.imageUrl); setActiveModal('ADD_WORKER'); }} className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 hover:border-gray-400 transition-all" title={worker.name}>{worker.imageUrl ? <img src={worker.imageUrl} alt={worker.name} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs">{worker.name.charAt(0)}</div>}</button>))}</div></div>
                    <div className="border-t border-gray-100 pt-4 mt-2 px-2"><div className="flex items-center justify-between mb-3 px-2"><span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t('salesManagersTitle')}</span><button onClick={() => { setManagerFormId(null); setManagerFormName(''); setManagerFormAvatar(''); setActiveModal('ADD_MANAGER'); }} className="text-gray-400 hover:text-blue-600 transition-colors"><Plus size={14} /></button></div><div className="grid grid-cols-4 gap-2"><button onClick={() => setSelectedManagerId(null)} className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${selectedManagerId === null ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-gray-400'}`} title="All Projects"><Users size={16} /></button>{salesManagers.map(manager => (<button key={manager.id} onClick={() => setSelectedManagerId(manager.id)} className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${selectedManagerId === manager.id ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-400'}`} title={manager.name}>{manager.imageUrl ? <img src={manager.imageUrl} alt={manager.name} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">{manager.name.charAt(0)}</div>}</button>))}</div></div>
                    <div className="border-t border-gray-100 pt-4 mt-2"><button onClick={onGoToWebsite} className="w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-gray-900 flex items-center gap-2 transition-colors"><Globe size={14} /> Visit Main Website</button></div>
                </div>
            </div>

            <div className="flex-1 pb-20">
                <div className="space-y-6">
                     <div className="flex justify-between items-end mb-6"><h3 className="text-2xl font-bold text-gray-900">{currentView === 'PROJECTS' ? t('projects') : 'Client Relationship Management'}</h3></div>
                     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 bg-white border border-gray-200 p-2 rounded-lg shadow-sm relative z-20">
                        <div className="flex gap-2 w-full sm:flex-1">
                            <div className="relative w-full"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} /><input type="text" placeholder={currentView === 'PROJECTS' ? t('searchQuotes') : "Search clients..."} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 bg-transparent border-none rounded-md focus:ring-0 outline-none text-sm" /></div>
                            {currentView === 'PROJECTS' && (<div className="relative"><button onClick={() => setIsSortMenuOpen(!isSortMenuOpen)} className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium transition-colors whitespace-nowrap"><ArrowUpDown size={14} /> {getSortLabel(sortOption).split(':')[1]}</button>{isSortMenuOpen && (<div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50 animate-in fade-in zoom-in-95"><button onClick={() => { setSortOption('DATE_DESC'); setIsSortMenuOpen(false); }} className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${sortOption === 'DATE_DESC' ? 'font-bold text-black' : 'text-gray-600'}`}>Newest First {sortOption === 'DATE_DESC' && <CheckSquare size={14}/>}</button><button onClick={() => { setSortOption('DATE_ASC'); setIsSortMenuOpen(false); }} className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${sortOption === 'DATE_ASC' ? 'font-bold text-black' : 'text-gray-600'}`}>Oldest First {sortOption === 'DATE_ASC' && <CheckSquare size={14}/>}</button><div className="border-t border-gray-100 my-1"></div><button onClick={() => { setSortOption('VALUE_DESC'); setIsSortMenuOpen(false); }} className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${sortOption === 'VALUE_DESC' ? 'font-bold text-black' : 'text-gray-600'}`}>Value (High to Low) {sortOption === 'VALUE_DESC' && <CheckSquare size={14}/>}</button><button onClick={() => { setSortOption('VALUE_ASC'); setIsSortMenuOpen(false); }} className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${sortOption === 'VALUE_ASC' ? 'font-bold text-black' : 'text-gray-600'}`}>Value (Low to High) {sortOption === 'VALUE_ASC' && <CheckSquare size={14}/>}</button><div className="border-t border-gray-100 my-1"></div><button onClick={() => { setSortOption('NAME_ASC'); setIsSortMenuOpen(false); }} className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${sortOption === 'NAME_ASC' ? 'font-bold text-black' : 'text-gray-600'}`}>Name (A-Z) {sortOption === 'NAME_ASC' && <CheckSquare size={14}/>}</button></div>)}</div>)}
                        </div>
                        {currentView === 'PROJECTS' && (<div className="flex items-center gap-3 w-full sm:w-auto"><button onClick={() => { setEditingDesignProject(undefined); setShowOnSiteBuilder(true); }} className="bg-white border-2 border-[#545e46] text-[#545e46] hover:bg-[#545e46] hover:text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-sm transition-all whitespace-nowrap"><PenTool size={14} /> Visual Quote</button><button onClick={() => setActiveModal('TEMPLATE_SELECTION')} className="bg-[#545e46] hover:bg-[#3e4634] text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap"><FilePlus size={14} /> Quote with template</button><button onClick={() => onCreateProject()} className="bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap"><Plus size={14} /> {t('createNewQuote')}</button></div>)}
                     </div>

                     {currentView === 'PROJECTS' ? (
                         <div className="space-y-6">{filteredProjects.map((project) => (<div key={project.id} onClick={() => onSelectProject(project)} className="bg-white rounded-xl shadow-sm border border-gray-200 p-0 flex flex-col md:flex-row hover:shadow-md transition-all cursor-pointer group overflow-hidden min-h-[14rem]"><div className="w-full md:w-56 bg-gray-200 relative group/image shrink-0 md:min-h-full" onClick={(e) => { e.stopPropagation(); triggerImageUpload(project.id); }}>{project.imageUrl ? <img src={project.imageUrl} alt="Project" className="absolute inset-0 w-full h-full object-cover" /> : <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-gray-400 p-4 text-center"><ImageIcon size={24} /><span className="text-xs font-medium">{t('addPhoto')}</span ></div>}<div className="absolute inset-0 bg-black/20 opacity-0 group-hover:image:opacity-100 transition-opacity flex items-center justify-center z-10"><Upload className="text-white" size={24} /></div><div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 flex bg-white/90 backdrop-blur-md p-1 rounded-full shadow-sm border border-gray-200" onClick={(e) => e.stopPropagation()}><button onClick={() => openGallery(project.id, 'BEFORE')} className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors text-gray-600">Before</button><button onClick={() => openGallery(project.id, 'AFTER')} className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors text-gray-600">After</button></div></div><div className="flex-1 p-5 flex flex-col justify-between"><div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4"><div className="flex-1"><div className="flex items-start gap-2 mb-1"><input type="text" value={project.clientName} onChange={(e) => onUpdateProject({...project, clientName: e.target.value})} onClick={(e) => e.stopPropagation()} className="text-lg font-bold text-gray-900 bg-white border border-transparent hover:border-gray-200 focus:border-blue-500 rounded px-1 -ml-1 outline-none transition-all w-full leading-tight"/>{project.source === 'OnSiteBuilder' && (<span className="bg-purple-100 text-purple-700 p-1 rounded-md shrink-0 mt-1" title="Designed with OnSite Builder"><Box size={14}/></span>)}</div><div className="flex flex-col gap-1 mt-1 text-sm text-gray-500"><span>{t('created')}: {new Date(project.lastModified).toLocaleDateString()}</span><a href={`https://maps.google.com/?q=${encodeURIComponent(project.address || '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-blue-600 transition-colors w-fit" onClick={(e) => e.stopPropagation()}><MapPin size={14} /><span>{project.address || 'No Address Set'}</span></a><div className="flex items-center gap-1 mt-2" onClick={(e) => e.stopPropagation()}>{t('salesManager')}: <select value={project.salesManager} onChange={(e) => onUpdateProject({...project, salesManager: e.target.value})} className="font-semibold text-gray-700 bg-white border border-gray-200 hover:border-blue-500 focus:border-blue-500 rounded px-2 py-1 text-sm outline-none transition-all ml-2"><option value="">Not Assigned</option>{salesManagers.map(m => (<option key={m.id} value={m.name}>{m.name}</option>))}</select></div></div></div><div className="flex flex-col sm:items-end gap-2"><span className="text-xl font-bold text-[#545e46]">{project.currencySymbol}{calculateProjectTotals(project).total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span><div className="flex items-center gap-2 mt-2" onClick={(e) => e.stopPropagation()}><MessageSquare size={14} className="text-gray-400" /><select value={project.followUpStatus || 'No Comment'} onChange={(e) => onUpdateProject({...project, followUpStatus: e.target.value as any})} className={`text-xs font-bold px-2 py-1 rounded border outline-none cursor-pointer transition-colors ${project.followUpStatus === 'Quote Accepted' ? 'bg-green-100 text-green-700 border-green-200' : project.followUpStatus === 'Quote Rejected' ? 'bg-red-100 text-red-700 border-red-200' : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'}`}><option value="No Comment">No Comment</option><option value="Quote Accepted">Quote Accepted</option><option value="Quote Rejected">Quote Rejected</option></select></div>{project.clientDetails.phone && (<a href={`https://wa.me/${project.clientDetails.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white font-bold text-xs px-3 py-1.5 bg-[#25D366] hover:bg-[#128C7E] rounded-full transition-colors shadow-sm mt-1" onClick={(e) => e.stopPropagation()}><WhatsAppIcon size={14} className="text-white" /><span>{t('contact')} {project.clientDetails.name || 'Client'}</span></a>)}</div></div><div className="flex flex-wrap items-center justify-end mt-4 pt-4 border-t border-gray-100"><div className="flex items-center gap-4"><button onClick={(e) => { e.stopPropagation(); handleOpenDesign(project); }} className="text-purple-600 hover:text-purple-800 text-xs font-bold uppercase tracking-wide flex items-center gap-1.5 bg-purple-50 px-2 py-1 rounded hover:bg-purple-100 transition-colors"><Box size={14} /> Layout</button><button onClick={(e) => { e.stopPropagation(); onOpenSchedule(project); }} className="text-blue-600 hover:text-blue-800 text-xs font-bold uppercase tracking-wide flex items-center gap-1.5 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors"><Calendar size={14} /> Schedule</button><button onClick={(e) => { e.stopPropagation(); onSelectProject(project); }} className="text-gray-600 hover:text-black text-xs font-bold uppercase tracking-wide flex items-center gap-1.5"><Edit size={14} /> {t('edit')}</button><button onClick={(e) => { e.stopPropagation(); onDuplicateProject(project); }} className="text-gray-600 hover:text-black text-xs font-bold uppercase tracking-wide flex items-center gap-1.5"><Copy size={14} /> {t('duplicate')}</button><button onClick={(e) => { e.stopPropagation(); onDeleteProject(project.id); }} className="text-gray-400 hover:text-red-600 text-xs font-bold uppercase tracking-wide flex items-center gap-1.5 transition-colors"><Trash2 size={14} /> {t('delete')}</button></div></div></div></div>))}</div>
                     ) : (
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-500">{clientList.length > 0 ? clientList.map((client, idx) => (<div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between hover:shadow-md transition-all group"><div><div className="flex justify-between items-start mb-4"><div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-bold text-lg">{client.name.substring(0, 2).toUpperCase()}</div><div className="text-right"><div className="text-2xl font-bold text-gray-900">{client.totalProjects}</div><div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Active Projects</div></div></div><h3 className="text-lg font-bold text-gray-900 mb-1">{client.name}</h3><div className="space-y-2 mt-4 text-sm text-gray-600">{client.phone && <div className="flex items-center gap-2"><Phone size={14} className="text-gray-400"/> {client.phone}</div>}{client.email && <div className="flex items-center gap-2"><Mail size={14} className="text-gray-400"/> {client.email}</div>}{client.address && <div className="flex items-center gap-2"><MapPin size={14} className="text-gray-400"/> <span className="truncate">{client.address}</span></div>}</div></div><div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center"><div className="text-xs text-gray-400 font-medium">Last active: {client.lastActive.toLocaleDateString()}</div><div className="text-right"><div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Value</div><div className="text-sm font-bold text-[#545e46]">{currencySymbol}{client.totalValue.toLocaleString(undefined, {maximumFractionDigits: 0})}</div></div></div></div>)) : (<div className="col-span-full text-center py-20 text-gray-400 flex flex-col items-center gap-4"><Users size={48} className="opacity-20"/><p>No clients found. Add projects to populate your CRM.</p></div>)}</div>
                     )}
                     
                     {currentView === 'PROJECTS' && (<div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-400 text-xs font-medium">{new Date().toLocaleDateString(businessDetails.country === 'ES' ? 'es-ES' : 'en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} • {filteredProjects.length} {t('projects').toLowerCase()} shown</div>)}
                </div>
            </div>
        </div>
      </div>
      
      {/* TEMPLATE SELECTION MODAL - EXACT REPLICA OF REQUESTED DESIGN */}
      {activeModal === 'TEMPLATE_SELECTION' && (
         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
             <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto no-scrollbar animate-in zoom-in-95 duration-300 flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-100 sticky top-0 bg-white z-20">
                    <h2 className="text-xl font-bold text-gray-900">{t('selectTemplate')}</h2>
                    <button onClick={() => setActiveModal('NONE')} className="text-gray-400 hover:text-black transition-colors"><X size={20} /></button>
                </div>
                
                <div className="p-6 space-y-6 bg-white">
                    
                    {/* Full Renovation Toggle - CLEAN WHITE CARD STYLE */}
                    <div className="border border-gray-200 rounded-xl p-5 flex items-center justify-between bg-white shadow-sm">
                        <div>
                            <h3 className="font-bold text-gray-900 text-base">Full Renovation</h3>
                            <p className="text-xs text-gray-500 mt-1">Includes demo, plastering, decorating, electrics</p>
                        </div>
                        <ToggleSwitch checked={templateSelection.fullRenovation} onChange={(c) => setTemplateSelection({...templateSelection, fullRenovation: c})} />
                    </div>

                    {/* Stats Grid - LARGE COUNTER CARDS */}
                    <div className="grid grid-cols-2 gap-4">
                        <ModalCounterCard label="TOTAL SQM" value={templateSelection.fullRenovationDetails.totalSqm} unit="m2" onChange={(v) => setTemplateSelection({...templateSelection, fullRenovationDetails: {...templateSelection.fullRenovationDetails, totalSqm: v}})} step={5} />
                        <ModalCounterCard label="FLOORS" value={templateSelection.fullRenovationDetails.floors} unit="lvls" onChange={(v) => setTemplateSelection({...templateSelection, fullRenovationDetails: {...templateSelection.fullRenovationDetails, floors: v}})} />
                    </div>

                    {/* Wiring / Plumbing Toggles - Clean Row Style */}
                    <div className="grid grid-cols-2 gap-4">
                        <div onClick={() => setTemplateSelection({...templateSelection, rewire: !templateSelection.rewire})} className={`border rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all ${templateSelection.rewire ? 'border-blue-500 bg-blue-50/50' : 'border-gray-200 hover:border-gray-300'}`}>
                            <span className="text-sm font-bold text-gray-900">New Wiring</span>
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${templateSelection.rewire ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-300'}`}>
                                {templateSelection.rewire && <Check size={12} className="text-white" strokeWidth={3} />}
                            </div>
                        </div>
                        <div onClick={() => setTemplateSelection({...templateSelection, newPlumbing: !templateSelection.newPlumbing})} className={`border rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all ${templateSelection.newPlumbing ? 'border-blue-500 bg-blue-50/50' : 'border-gray-200 hover:border-gray-300'}`}>
                            <span className="text-sm font-bold text-gray-900">New Plumbing</span>
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${templateSelection.newPlumbing ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-300'}`}>
                                {templateSelection.newPlumbing && <Check size={12} className="text-white" strokeWidth={3} />}
                            </div>
                        </div>
                    </div>

                    {/* Bathrooms Section - SPECIFIC UI */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">NUMBER OF BATHROOMS</span>
                            <div className="flex items-center bg-gray-100 rounded-lg p-1">
                                <button onClick={() => adjustRoomCount('bathroom', -1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-white rounded shadow-sm transition-all"><Minus size={14}/></button>
                                <span className="w-8 text-center font-bold text-sm">{templateSelection.bathrooms}</span>
                                <button onClick={() => adjustRoomCount('bathroom', 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-white rounded shadow-sm transition-all"><Plus size={14}/></button>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {templateSelection.bathroomDims.map((dim, idx) => (
                                <div key={idx} className="flex gap-4 items-center animate-in slide-in-from-top-2">
                                    <span className="text-sm font-bold text-gray-400 w-12 shrink-0">Bath {idx+1}</span>
                                    <div className="flex gap-2 flex-1">
                                        <DimensionInput label="LENGTH" value={dim.length} onChange={(v) => updateRoomDim('bathroom', idx, 'length', v)} />
                                        <DimensionInput label="WIDTH" value={dim.width} onChange={(v) => updateRoomDim('bathroom', idx, 'width', v)} />
                                    </div>
                                    <div className="bg-gray-50 rounded-xl w-24 flex flex-col items-center justify-center border border-gray-100 h-full py-1">
                                        <span className="text-sm font-bold text-gray-900">{(dim.length * dim.width).toFixed(1)} m²</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Kitchens Section - SPECIFIC UI */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">NUMBER OF KITCHENS</span>
                            <div className="flex items-center bg-gray-100 rounded-lg p-1">
                                <button onClick={() => adjustRoomCount('kitchen', -1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-white rounded shadow-sm transition-all"><Minus size={14}/></button>
                                <span className="w-8 text-center font-bold text-sm">{templateSelection.kitchens}</span>
                                <button onClick={() => adjustRoomCount('kitchen', 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-white rounded shadow-sm transition-all"><Plus size={14}/></button>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {templateSelection.kitchenDims.map((dim, idx) => (
                                <div key={idx} className="flex gap-4 items-center animate-in slide-in-from-top-2">
                                    <span className="text-sm font-bold text-gray-400 w-12 shrink-0">Kit {idx+1}</span>
                                    <div className="flex gap-2 flex-1">
                                        <DimensionInput label="LENGTH" value={dim.length} onChange={(v) => updateRoomDim('kitchen', idx, 'length', v)} />
                                        <DimensionInput label="WIDTH" value={dim.width} onChange={(v) => updateRoomDim('kitchen', idx, 'width', v)} />
                                    </div>
                                    <div className="bg-gray-50 rounded-xl w-24 flex flex-col items-center justify-center border border-gray-100 h-full py-1">
                                        <span className="text-sm font-bold text-gray-900">{(dim.length * dim.width).toFixed(1)} m²</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quality Selector - SEGMENTED CONTROL */}
                    <div>
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-3">QUALITY</span>
                        <div className="flex bg-gray-100 p-1.5 rounded-xl">
                            <button className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all duration-200 ${templateSelection.quality === 'Basic' ? 'bg-white text-black shadow-md' : 'text-gray-500 hover:text-gray-900'}`} onClick={() => setTemplateSelection({...templateSelection, quality: 'Basic'})}>Basic</button>
                            <button className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all duration-200 ${templateSelection.quality === 'Medium' ? 'bg-[#545e46] text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`} onClick={() => setTemplateSelection({...templateSelection, quality: 'Medium'})}>Medium</button>
                            <button className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all duration-200 ${templateSelection.quality === 'Premium' ? 'bg-white text-black shadow-md' : 'text-gray-500 hover:text-gray-900'}`} onClick={() => setTemplateSelection({...templateSelection, quality: 'Premium'})}>Premium</button>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-3 text-center font-medium">
                            {templateSelection.quality === 'Basic' && "Laminated panels / standard finish"}
                            {templateSelection.quality === 'Medium' && "Normal ceramic tiles"}
                            {templateSelection.quality === 'Premium' && "Large format porcelain / stone"}
                        </p>
                    </div>

                </div>
                
                {/* Footer CTA */}
                <div className="p-6 border-t border-gray-100 bg-white sticky bottom-0 z-20">
                    <button onClick={handleCreateWithTemplate} className="w-full bg-black text-white px-6 py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg text-sm uppercase tracking-wide">
                        Create new quote
                    </button>
                </div>
             </div>
         </div>
      )}
      
      {/* ... (Other modals kept unchanged) ... */}
      {activeModal === 'PRELIM_RATES' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-lg ${ANIMATION_CLASSES.modal}`}><div className="flex justify-between items-center p-6 border-b border-gray-100"><h2 className="text-xl font-bold text-gray-900">{t('prelimRates')}</h2><button onClick={() => setActiveModal('NONE')}><X className="text-gray-400 hover:text-gray-600" /></button></div><div className="p-6 overflow-y-auto max-h-[60vh] bg-white"><div className="space-y-4">{Object.entries(localBusinessDetails.preliminaryRates).map(([key, value]) => (<div key={key} className="flex justify-between items-center"><label className="text-sm font-medium text-gray-700 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</label><div className="flex items-center gap-2"><span className="text-gray-400 text-sm">{currencySymbol}</span><input type="number" value={value} onChange={(e) => setLocalBusinessDetails({...localBusinessDetails, preliminaryRates: {...localBusinessDetails.preliminaryRates, [key]: parseFloat(e.target.value) || 0}})} className="w-24 p-2 border border-gray-200 rounded text-right text-sm font-bold bg-gray-50 focus:bg-white focus:ring-2 focus:ring-black outline-none transition-all" /></div></div>))}</div></div><div className="p-6 border-t border-gray-100 flex justify-end"><button onClick={handleSaveBusinessDetails} className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-800">Save Rates</button></div></div></div>)}
      {activeModal === 'FEES_SETTINGS' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto ${ANIMATION_CLASSES.modal}`}><div className="flex justify-between items-center p-6 border-b border-gray-100"><h2 className="text-xl font-bold text-gray-900">{t('labourRates')}</h2><button onClick={() => setActiveModal('NONE')}><X className="text-gray-400 hover:text-gray-600" /></button></div><div className="p-6"><div className="space-y-4">{localLabourRates.map((rate) => (<div key={rate.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors"><div className="flex-1"><input type="text" value={rate.role} onChange={(e) => handleUpdateRate(rate.id, 'role', e.target.value)} className="w-full bg-transparent font-bold text-sm text-gray-900 outline-none" /></div><div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded border border-gray-200"><span className="text-xs text-gray-400">{currencySymbol}</span><input type="number" value={rate.rate} onChange={(e) => handleUpdateRate(rate.id, 'rate', parseFloat(e.target.value) || 0)} className="w-16 text-right font-bold text-sm outline-none" /></div><input type="text" value={rate.unit} onChange={(e) => handleUpdateRate(rate.id, 'unit', e.target.value)} className="w-20 text-xs text-gray-500 text-right bg-transparent outline-none" /></div>))}</div></div><div className="p-6 border-t border-gray-100 flex justify-end"><button onClick={handleSaveRates} className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-800">Update All Rates</button></div></div></div>)}
      {activeModal === 'PROJECT_IMAGES' && galleryState && (<div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"><button onClick={() => setActiveModal('NONE')} className="absolute top-6 right-6 text-white hover:text-gray-300"><X size={32} /></button><div className="max-w-5xl w-full h-full flex flex-col items-center justify-center"><h2 className="text-white text-xl font-bold mb-4">{galleryState.type === 'BEFORE' ? 'Before Photos' : 'After Photos'}</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full overflow-y-auto max-h-[80vh] p-4">{(galleryState.type === 'BEFORE' ? projects.find(p => p.id === galleryState.projectId)?.beforeImages : projects.find(p => p.id === galleryState.projectId)?.afterImages)?.map((img, idx) => (<div key={idx} className="aspect-square rounded-lg overflow-hidden border border-white/20"><img src={img} className="w-full h-full object-cover" /></div>))}<div onClick={() => galleryInputRef.current?.click()} className="aspect-square rounded-lg border-2 border-dashed border-white/30 flex flex-col items-center justify-center text-white/50 cursor-pointer hover:border-white hover:text-white transition-all"><Upload size={32} /><span className="text-sm font-bold mt-2">Upload</span></div></div></div></div>)}
      {activeModal === 'ADD_MANAGER' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-md ${ANIMATION_CLASSES.modal}`}><div className="flex justify-between items-center p-6 border-b border-gray-100"><h2 className="text-xl font-bold text-gray-900">{managerFormId ? 'Edit Manager' : t('addManager')}</h2><button onClick={() => setActiveModal('NONE')}><X className="text-gray-400 hover:text-gray-600" /></button></div><div className="p-6 space-y-6"><div className="flex justify-center"><div onClick={() => managerAvatarInputRef.current?.click()} className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-gray-400 overflow-hidden relative group">{managerFormAvatar ? <img src={managerFormAvatar} className="w-full h-full object-cover" /> : <Camera size={24} className="text-gray-400" />}<div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold">CHANGE</div></div></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label><input type="text" value={managerFormName} onChange={(e) => setManagerFormName(e.target.value)} className="w-full bg-white border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-black" placeholder="John Doe" /></div>{managerFormId && <button onClick={() => { handleDeleteManager(managerFormId); setActiveModal('NONE'); }} className="text-red-500 text-xs font-bold hover:underline flex items-center gap-1"><Trash2 size={12}/> Remove Manager</button>}</div><div className="p-6 border-t border-gray-100 flex justify-end"><button onClick={handleSaveManager} disabled={!managerFormName} className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-800 disabled:opacity-50">Save</button></div></div></div>)}
      {activeModal === 'ADD_WORKER' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-md ${ANIMATION_CLASSES.modal}`}><div className="flex justify-between items-center p-6 border-b border-gray-100"><h2 className="text-xl font-bold text-gray-900">{workerFormId ? 'Edit Worker' : t('addWorker')}</h2><button onClick={() => setActiveModal('NONE')}><X className="text-gray-400 hover:text-gray-600" /></button></div><div className="p-6 space-y-4"><div className="flex justify-center mb-4"><div onClick={() => workerAvatarInputRef.current?.click()} className="w-20 h-20 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-gray-400 overflow-hidden relative group">{workerFormAvatar ? <img src={workerFormAvatar} className="w-full h-full object-cover" /> : <UserPlus size={24} className="text-gray-400" />}</div></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label><input type="text" value={workerFormName} onChange={(e) => setWorkerFormName(e.target.value)} className="w-full bg-white border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-black" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('role')}</label><input type="text" value={workerFormRole} onChange={(e) => setWorkerFormRole(e.target.value)} className="w-full bg-white border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-black" placeholder="Electrician, Plumber..." /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone</label><input type="text" value={workerFormPhone} onChange={(e) => setWorkerFormPhone(e.target.value)} className="w-full bg-white border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-black" /></div>{workerFormId && <button onClick={() => { handleDeleteWorker(workerFormId); setActiveModal('NONE'); }} className="text-red-500 text-xs font-bold hover:underline flex items-center gap-1"><Trash2 size={12}/> Remove Worker</button>}</div><div className="p-6 border-t border-gray-100 flex justify-end"><button onClick={handleSaveWorker} disabled={!workerFormName} className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-800 disabled:opacity-50">Save Worker</button></div></div></div>)}
      {activeModal === 'GLOBAL_PRICES' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col ${ANIMATION_CLASSES.modal}`}><div className="flex justify-between items-center p-6 border-b border-gray-100 shrink-0"><h2 className="text-xl font-bold text-gray-900">{t('materialPrices')}</h2><button onClick={() => setActiveModal('NONE')}><X className="text-gray-400 hover:text-gray-600" /></button></div><div className="flex flex-1 overflow-hidden"><div className="w-48 bg-gray-50 border-r border-gray-100 overflow-y-auto p-2 space-y-1">{Object.keys(localPriceLists).map((cat) => (<button key={cat} onClick={() => setActivePriceCategory(cat as keyof GlobalPriceList)} className={`w-full text-left px-3 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors ${activePriceCategory === cat ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-200'}`}>{cat}</button>))}</div><div className="flex-1 overflow-y-auto p-6"><table className="w-full text-sm"><thead><tr className="text-left text-gray-500 border-b border-gray-100"><th className="pb-3 pl-2 font-bold w-1/2">Item Name</th><th className="pb-3 text-right font-bold">Unit</th><th className="pb-3 text-right font-bold">Buy Price ({currencySymbol})</th><th className="pb-3 text-right font-bold">Sell Price ({currencySymbol})</th></tr></thead><tbody className="divide-y divide-gray-50">{localPriceLists[activePriceCategory].map((item, idx) => (<tr key={idx} className="hover:bg-gray-50 group"><td className="py-2 pl-2"><input type="text" value={item.name} onChange={(e) => handleUpdatePriceItem(activePriceCategory, idx, 'name', e.target.value)} className="w-full bg-transparent outline-none font-medium text-gray-900" /></td><td className="py-2 text-right text-gray-500">{item.unit}</td><td className="py-2 text-right"><input type="number" value={item.buyPrice || 0} onChange={(e) => handleUpdatePriceItem(activePriceCategory, idx, 'buyPrice', parseFloat(e.target.value) || 0)} className="w-20 text-right bg-transparent outline-none border-b border-transparent focus:border-blue-500 transition-colors" /></td><td className="py-2 text-right font-bold"><input type="number" value={item.sellPrice || 0} onChange={(e) => handleUpdatePriceItem(activePriceCategory, idx, 'sellPrice', parseFloat(e.target.value) || 0)} className="w-20 text-right bg-transparent outline-none border-b border-transparent focus:border-green-500 transition-colors text-gray-900" /></td></tr>))}</tbody></table></div></div><div className="p-6 border-t border-gray-100 flex justify-end shrink-0"><button onClick={handleSavePrices} className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-800">Save Prices</button></div></div></div>)}
      {activeModal === 'BUSINESS_DETAILS' && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"><div className={`bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto no-scrollbar ${ANIMATION_CLASSES.modal}`}><div className="flex justify-between items-center p-6 border-b border-gray-100"><h2 className="text-xl font-bold text-gray-900">{t('businessDetails')}</h2><button onClick={() => setActiveModal('NONE')}><X className="text-gray-400 hover:text-gray-600" /></button></div><div className="p-6 space-y-4"><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('businessNameLabel')}</label><input type="text" value={localBusinessDetails.businessName} onChange={(e) => setLocalBusinessDetails({...localBusinessDetails, businessName: e.target.value})} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('addressLine1')}</label><input type="text" value={localBusinessDetails.addressLine1} onChange={(e) => setLocalBusinessDetails({...localBusinessDetails, addressLine1: e.target.value})} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('addressLine2')}</label><input type="text" value={localBusinessDetails.addressLine2} onChange={(e) => setLocalBusinessDetails({...localBusinessDetails, addressLine2: e.target.value})} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('townCity')}</label><input type="text" value={localBusinessDetails.townCity} onChange={(e) => setLocalBusinessDetails({...localBusinessDetails, townCity: e.target.value})} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('postcode')}</label><input type="text" value={localBusinessDetails.postcode} onChange={(e) => setLocalBusinessDetails({...localBusinessDetails, postcode: e.target.value})} className="w-full bg-white border border-gray-200 p-2 rounded outline-none focus:ring-1 focus:ring-blue-500" /></div></div><hr className="border-gray-100" /><h3 className="font-bold text-sm uppercase text-gray-400">Bank Details</h3><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('bankName')}</label><input type="text" value={localBusinessDetails.bankName || ''} onChange={(e) => setLocalBusinessDetails({...localBusinessDetails, bankName: e.target.value})} className="w-full bg-white border border-gray-200 p-2 rounded outline-none" /></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('accountNumber')}</label><input type="text" value={localBusinessDetails.accountNumber || ''} onChange={(e) => setLocalBusinessDetails({...localBusinessDetails, accountNumber: e.target.value})} className="w-full bg-white border border-gray-200 p-2 rounded outline-none" /></div><div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">{t('sortCode')}</label><input type="text" value={localBusinessDetails.sortCode || ''} onChange={(e) => setLocalBusinessDetails({...localBusinessDetails, sortCode: e.target.value})} className="w-full bg-white border border-gray-200 p-2 rounded outline-none" /></div></div></div><div className="p-6 border-t border-gray-100 flex justify-end"><button onClick={handleSaveBusinessDetails} className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-800">Save Changes</button></div></div></div>)}
      
    </div>
  );
};

export default Dashboard;
