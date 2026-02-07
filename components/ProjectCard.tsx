
import React from 'react';
import { Project } from '../types';
import { calculateProjectTotals } from '../utils';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const { total } = calculateProjectTotals(project);

  return (
    <div 
      onClick={() => onClick(project)}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
            {project.clientName}
          </h3>
          <div className="flex items-center text-sm text-gray-500 mt-1">
            <MapPin size={14} className="mr-1" />
            {project.address}
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium
          ${project.status === 'Draft' ? 'bg-gray-100 text-gray-700' : ''}
          ${project.status === 'Sent' ? 'bg-blue-100 text-blue-700' : ''}
          ${project.status === 'Approved' ? 'bg-green-100 text-green-700' : ''}
          ${project.status === 'Completed' ? 'bg-purple-100 text-purple-700' : ''}
        `}>
          {project.status}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {project.description}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center text-xs text-gray-400">
          <Calendar size={14} className="mr-1" />
          {new Date(project.lastModified).toLocaleDateString()}
        </div>
        <div className="flex items-center">
          <span className="text-lg font-bold text-gray-900 mr-3">
            {project.currencySymbol}{total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <ChevronRight size={18} className="text-gray-400 group-hover:text-blue-500" />
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
