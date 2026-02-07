
import React, { useState, useRef } from 'react';
import { Project, Section, StageUpdate } from '../types';
import { generateId } from '../utils';
import { ArrowLeft, Calendar, Camera, CheckCircle2, Clock, MessageSquare, Plus, Upload, X, ChevronRight, ChevronDown } from 'lucide-react';

interface ProjectScheduleProps {
  project: Project;
  onSave: (project: Project) => void;
  onBack: () => void;
}

const ProjectSchedule: React.FC<ProjectScheduleProps> = ({ project, onSave, onBack }) => {
  const [currentProject, setCurrentProject] = useState<Project>(project);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [updateText, setUpdateText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeSection = currentProject.sections.find(s => s.id === activeSectionId);

  // Group sections logic
  const getPhase = (name: string): string => {
      const lower = name.toLowerCase();
      if (lower.includes('preliminary') || lower.includes('scaffolding') || lower.includes('demolition')) return 'Preparation';
      if (lower.includes('foundation') || lower.includes('ground') || lower.includes('wall') || lower.includes('steel') || lower.includes('lintel')) return 'Structure & Walls';
      if (lower.includes('roof') || lower.includes('fascia') || lower.includes('gutter')) return 'Roof';
      if (lower.includes('plumbing') || lower.includes('electric') || lower.includes('drainage')) return 'Services';
      if (lower.includes('tiling') || lower.includes('finish') || lower.includes('plaster') || lower.includes('decorat') || lower.includes('joinery') || lower.includes('kitchen') || lower.includes('floor')) return 'Tiling & Finishes';
      return 'Other';
  };

  const sectionsByPhase = currentProject.sections.reduce((acc, section) => {
      if (section.items.length > 0) {
          const phase = getPhase(section.name);
          if (!acc[phase]) acc[phase] = [];
          acc[phase].push(section);
      }
      return acc;
  }, {} as Record<string, Section[]>);

  const PHASES_ORDER = ['Preparation', 'Structure & Walls', 'Roof', 'Services', 'Tiling & Finishes', 'Other'];

  const handleUpdateSection = (sectionId: string, updates: Partial<Section>) => {
    setCurrentProject(prev => {
        const updated = {
            ...prev,
            sections: prev.sections.map(s => s.id === sectionId ? { ...s, ...updates } : s),
            lastModified: new Date()
        };
        onSave(updated); // Auto-save
        return updated;
    });
  };

  const handleAddUpdate = (imageUrl?: string) => {
      if (!activeSectionId || (!updateText.trim() && !imageUrl)) return;
      
      const newUpdate: StageUpdate = {
          id: generateId(),
          date: new Date().toISOString(),
          note: updateText,
          imageUrl: imageUrl,
          user: 'User'
      };

      const updatedSections = currentProject.sections.map(s => {
          if (s.id === activeSectionId) {
              return { ...s, updates: [newUpdate, ...(s.updates || [])] };
          }
          return s;
      });

      const updatedProject = { ...currentProject, sections: updatedSections, lastModified: new Date() };
      setCurrentProject(updatedProject);
      onSave(updatedProject);
      setUpdateText('');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
              handleAddUpdate(reader.result as string);
          };
          reader.readAsDataURL(file);
      }
  };

  const getStatusColor = (status: string) => {
      switch(status) {
          case 'Completed': return 'bg-green-500 text-white';
          case 'In Progress': return 'bg-blue-500 text-white';
          case 'Paused': return 'bg-orange-500 text-white';
          default: return 'bg-gray-200 text-gray-600';
      }
  };

  // Helper to render timeline bars
  const renderTimeline = () => {
      return (
          <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 p-6 overflow-x-auto relative hidden lg:block">
              <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-gray-900">Timeline View</h3>
                  <div className="flex gap-4 text-xs">
                      <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-gray-200"></div> Pending</div>
                      <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-blue-500"></div> In Progress</div>
                      <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-green-500"></div> Completed</div>
                  </div>
              </div>
              
              <div className="relative min-w-[600px]">
                  <div className="absolute inset-0 flex justify-between pointer-events-none opacity-10">
                      {[...Array(12)].map((_, i) => <div key={i} className="w-px h-full bg-black"></div>)}
                  </div>
                  
                  <div className="space-y-4 pt-2">
                      {PHASES_ORDER.map(phase => {
                          const sections = sectionsByPhase[phase] || [];
                          if (sections.length === 0) return null;
                          return (
                              <div key={phase} className="mb-4">
                                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 pl-2 border-l-2 border-blue-500">{phase}</div>
                                  {sections.map((section, idx) => {
                                      const width = section.durationWeeks ? section.durationWeeks * 10 : 20; 
                                      const bgClass = section.status === 'Completed' ? 'bg-green-500' : section.status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-200';
                                      
                                      return (
                                          <div key={section.id} className="flex items-center group cursor-pointer mb-2" onClick={() => setActiveSectionId(section.id)}>
                                              <div className="w-48 shrink-0 text-xs font-bold text-gray-600 truncate pr-4 pl-4">{section.name}</div>
                                              <div className="flex-1 relative h-6 bg-gray-50 rounded-full overflow-hidden">
                                                  <div 
                                                      className={`absolute top-1 bottom-1 rounded-full ${bgClass} transition-all duration-500 opacity-80 group-hover:opacity-100 shadow-sm flex items-center px-2`}
                                                      style={{ 
                                                          left: `0%`, 
                                                          width: `${Math.min(width + (section.progress || 0)/2, 100)}%` 
                                                      }}
                                                  >
                                                      <span className="text-[10px] text-white font-bold truncate drop-shadow-md">{section.progress || 0}%</span>
                                                  </div>
                                              </div>
                                          </div>
                                      );
                                  })}
                              </div>
                          );
                      })}
                  </div>
              </div>
          </div>
      );
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      {/* Header */}
      <div className="bg-[#545e46] h-14 shrink-0 flex items-center px-4 justify-between shadow-md z-30">
         <div className="flex items-center gap-4">
            <button onClick={onBack} className="bg-white text-black px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 hover:bg-gray-100 transition-colors shadow-sm"><ArrowLeft size={14} /> Back</button>
            <span className="text-white font-bold text-lg hidden sm:block tracking-wide">Project Schedule & Progress</span>
         </div>
         <div className="text-white text-xs font-bold bg-white/20 px-3 py-1 rounded-full">{currentProject.clientName}</div>
      </div>

      <div className="flex flex-1 overflow-hidden p-4 md:p-6 gap-6">
          {/* Left Panel: Stage List */}
          <div className="w-full lg:w-1/3 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                  <h2 className="font-bold text-gray-900">Stages</h2>
                  <span className="text-xs text-gray-500 font-medium">{currentProject.sections.filter(s => s.status === 'Completed').length} / {currentProject.sections.filter(s => s.items.length > 0).length} Done</span>
              </div>
              <div className="flex-1 overflow-y-auto p-2 space-y-4">
                  {PHASES_ORDER.map(phase => {
                      const sections = sectionsByPhase[phase] || [];
                      if (sections.length === 0) return null;
                      return (
                          <div key={phase}>
                              <div className="px-2 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider sticky top-0 bg-white z-10">{phase}</div>
                              {sections.map(section => (
                                  <div 
                                      key={section.id} 
                                      onClick={() => setActiveSectionId(section.id)}
                                      className={`p-3 rounded-lg border cursor-pointer transition-all mb-2 ${activeSectionId === section.id ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-200' : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'}`}
                                  >
                                      <div className="flex justify-between items-center mb-2">
                                          <span className="font-bold text-sm text-gray-800">{section.name}</span>
                                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getStatusColor(section.status || 'Not Started')}`}>
                                              {section.status || 'Not Started'}
                                          </span>
                                      </div>
                                      <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                                          <div className="bg-green-500 h-full transition-all duration-500" style={{ width: `${section.progress || 0}%` }}></div>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      );
                  })}
              </div>
          </div>

          {/* Right Panel: Details or Gantt */}
          <div className="flex-1 flex flex-col gap-6 overflow-hidden">
              {/* Gantt Chart (Desktop) */}
              {renderTimeline()}

              {/* Active Stage Details (Slide up/over based on selection) */}
              {activeSection ? (
                  <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
                      <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                          <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                              {activeSection.name}
                              {activeSection.status === 'Completed' && <CheckCircle2 size={18} className="text-green-500" />}
                          </h3>
                          <button onClick={() => setActiveSectionId(null)} className="md:hidden"><X size={20} className="text-gray-400"/></button>
                      </div>
                      
                      <div className="flex-1 overflow-y-auto p-6">
                          {/* Controls */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Status</label>
                                  <select 
                                      value={activeSection.status || 'Not Started'} 
                                      onChange={(e) => handleUpdateSection(activeSection.id, { status: e.target.value as any })}
                                      className="w-full p-2 border border-gray-200 bg-white rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                                  >
                                      <option>Not Started</option>
                                      <option>In Progress</option>
                                      <option>Paused</option>
                                      <option>Completed</option>
                                  </select>
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Progress (%)</label>
                                  <input 
                                      type="range" 
                                      min="0" max="100" 
                                      value={activeSection.progress || 0} 
                                      onChange={(e) => handleUpdateSection(activeSection.id, { progress: parseInt(e.target.value) })}
                                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 mt-2"
                                  />
                                  <div className="text-right text-xs font-bold text-blue-600 mt-1">{activeSection.progress || 0}%</div>
                              </div>
                              <div>
                                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Start Date</label>
                                  <input 
                                      type="date" 
                                      value={activeSection.startDate || ''} 
                                      onChange={(e) => handleUpdateSection(activeSection.id, { startDate: e.target.value })}
                                      className="w-full p-2 border border-gray-200 bg-white rounded-lg text-sm outline-none"
                                  />
                              </div>
                          </div>

                          {/* Updates Feed */}
                          <div>
                              <h4 className="font-bold text-sm text-gray-900 mb-4 flex items-center gap-2"><MessageSquare size={16}/> Site Updates & Photos</h4>
                              
                              <div className="flex gap-2 mb-6">
                                  <input 
                                      type="text" 
                                      value={updateText} 
                                      onChange={(e) => setUpdateText(e.target.value)} 
                                      placeholder="Add a comment or note..." 
                                      className="flex-1 border border-gray-200 bg-white rounded-lg px-4 py-2 text-sm outline-none focus:border-blue-500"
                                      onKeyDown={(e) => e.key === 'Enter' && handleAddUpdate()}
                                  />
                                  <button onClick={() => fileInputRef.current?.click()} className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded-lg transition-colors"><Camera size={20} /></button>
                                  <button onClick={() => handleAddUpdate()} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors">Post</button>
                                  <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*"/>
                              </div>

                              <div className="space-y-4">
                                  {activeSection.updates && activeSection.updates.length > 0 ? (
                                      activeSection.updates.map(update => (
                                          <div key={update.id} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                                              <div className="flex justify-between items-start mb-2">
                                                  <span className="text-xs font-bold text-gray-700">{update.user || 'User'}</span>
                                                  <span className="text-[10px] text-gray-400">{new Date(update.date).toLocaleString()}</span>
                                              </div>
                                              {update.note && <p className="text-sm text-gray-800 mb-2">{update.note}</p>}
                                              {update.imageUrl && (
                                                  <img src={update.imageUrl} alt="Update" className="w-full max-w-xs rounded-lg shadow-sm border border-gray-200 mt-2" />
                                              )}
                                          </div>
                                      ))
                                  ) : (
                                      <div className="text-center py-8 text-gray-400 text-sm italic">No updates yet. Start by adding a note or photo.</div>
                                  )}
                              </div>
                          </div>
                      </div>
                  </div>
              ) : (
                  <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex items-center justify-center flex-col text-gray-400 p-8">
                      <Calendar size={48} className="mb-4 opacity-20" />
                      <p>Select a stage from the list to view details and manage progress.</p>
                  </div>
              )}
          </div>
      </div>
    </div>
  );
};

export default ProjectSchedule;
