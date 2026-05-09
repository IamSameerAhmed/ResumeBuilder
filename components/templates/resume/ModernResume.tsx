import React from 'react';
import { ResumeTemplateProps } from '../../../types';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { ExperienceDescription } from './ExperienceDescription';

export const ModernResume: React.FC<ResumeTemplateProps> = ({ data }) => {
  const { personalInfo, experience = [], education = [], skills = [] } = data || {};

  return (
    <div className="w-full min-h-full bg-white text-slate-800 font-sans flex flex-col relative break-words">
      
      {/* Header */}
      <div className="bg-slate-900 text-white p-10 flex gap-8 items-center">
         {personalInfo.avatar && (
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white/20 shrink-0">
                <img src={personalInfo.avatar} alt={personalInfo.fullName} className="w-full h-full object-cover" />
            </div>
         )}
         <div className="flex-grow">
            <h1 className="text-4xl font-bold tracking-tight mb-2">{personalInfo.fullName}</h1>
            <p className="text-xl text-blue-200 font-medium mb-4">{personalInfo.title}</p>
            
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
                {personalInfo.email && (
                    <div className="flex items-center gap-2">
                        <Mail size={14} /> <span>{personalInfo.email}</span>
                    </div>
                )}
                {personalInfo.phone && (
                    <div className="flex items-center gap-2">
                        <Phone size={14} /> <span>{personalInfo.phone}</span>
                    </div>
                )}
                {personalInfo.address && (
                    <div className="flex items-center gap-2">
                        <MapPin size={14} /> <span>{personalInfo.address}</span>
                    </div>
                )}
                 {personalInfo.website && (
                    <div className="flex items-center gap-2">
                        <Globe size={14} /> <span>{personalInfo.website}</span>
                    </div>
                )}
            </div>
         </div>
      </div>

      <div className="flex-grow flex flex-col md:flex-row">
          
          {/* Left Column (Main Content) */}
          <div className="w-full md:w-2/3 p-10 pr-6 border-r border-gray-100">
                
                {/* Summary */}
                {personalInfo.summary && (
                    <div className="mb-8 break-inside-avoid">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 border-b border-gray-100 pb-1">Profile</h3>
                        <p className="text-sm leading-relaxed text-gray-700">{personalInfo.summary}</p>
                    </div>
                )}

                {/* Experience */}
                {experience.length > 0 && (
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 border-b border-gray-100 pb-1">Experience</h3>
                        <div className="space-y-6">
                            {experience.map((exp, i) => (
                                <div key={exp.id || i} className="break-inside-avoid">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-slate-900 text-lg">{exp.position}</h4>
                                        <span className="text-xs font-semibold bg-gray-100 px-2 py-0.5 rounded text-gray-600 whitespace-nowrap">
                                            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                        </span>
                                    </div>
                                    <p className="text-blue-600 font-medium text-sm mb-2">{exp.company}</p>
                                    <ExperienceDescription exp={exp} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
          </div>

          {/* Right Column (Sidebar) */}
          <div className="w-full md:w-1/3 p-10 pl-6 bg-slate-50 min-h-full border-l border-gray-100">
                
                {/* Education */}
                {education.length > 0 && (
                    <div className="mb-10 break-inside-avoid">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 border-b border-gray-200 pb-1">Education</h3>
                        <div className="space-y-4">
                            {education.map((edu, i) => (
                                <div key={edu.id || i} className="break-inside-avoid">
                                    <h4 className="font-bold text-slate-800">{edu.institution}</h4>
                                    <p className="text-sm text-gray-600">{edu.degree}</p>
                                    <p className="text-xs text-gray-400 mt-1">{edu.year}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Skills */}
                {skills.length > 0 && (
                     <div className="break-inside-avoid">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 border-b border-gray-200 pb-1">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill, index) => (
                                <span key={index} className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium text-slate-700 shadow-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
          </div>
      </div>
    </div>
  );
};