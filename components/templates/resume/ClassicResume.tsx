import React from 'react';
import { ResumeTemplateProps } from '../../../types';
import { ExperienceDescription } from './ExperienceDescription';

export const ClassicResume: React.FC<ResumeTemplateProps> = ({ data }) => {
  const { personalInfo, experience = [], education = [], skills = [] } = data || {};

  return (
    <div className="w-full min-h-full bg-white text-slate-900 font-serif p-12 flex flex-col break-words">
      
      {/* Header */}
      <div className="text-center border-b-2 border-slate-800 pb-8 mb-8 break-inside-avoid">
         
         {personalInfo.avatar && (
            <div className="flex justify-center mb-6">
                <div className="w-32 h-32 overflow-hidden rounded-full border border-gray-200 shadow-sm">
                    <img src={personalInfo.avatar} alt={personalInfo.fullName} className="w-full h-full object-cover" />
                </div>
            </div>
         )}

         <h1 className="text-4xl font-bold uppercase tracking-widest mb-3">{personalInfo.fullName}</h1>
         <p className="text-lg italic text-slate-600 mb-4">{personalInfo.title}</p>
         
         <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-700 font-sans">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.email && personalInfo.phone && <span>|</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {(personalInfo.email || personalInfo.phone) && personalInfo.address && <span>|</span>}
            {personalInfo.address && <span>{personalInfo.address}</span>}
         </div>
         {personalInfo.website && (
             <div className="mt-2 text-sm text-blue-800 font-sans underline">
                 {personalInfo.website}
             </div>
         )}
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-8 break-inside-avoid">
            <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-3 pb-1">Professional Summary</h3>
            <p className="leading-relaxed text-slate-800 text-sm text-justify">
                {personalInfo.summary}
            </p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-8">
            <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">Work Experience</h3>
            <div className="space-y-6">
                {experience.map((exp, i) => (
                    <div key={exp.id || i} className="break-inside-avoid">
                        <div className="flex justify-between items-baseline mb-1 font-sans">
                            <h4 className="font-bold text-base text-slate-900">{exp.company}</h4>
                            <span className="text-sm italic text-slate-600">
                                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                            </span>
                        </div>
                        <p className="font-bold italic text-sm mb-2">{exp.position}</p>
                        <ExperienceDescription exp={exp} className="text-sm leading-relaxed" />
                    </div>
                ))}
            </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-8 break-inside-avoid">
             <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">Education</h3>
             <div className="space-y-3">
                {education.map((edu, i) => (
                    <div key={edu.id || i} className="flex justify-between items-baseline break-inside-avoid">
                        <div>
                            <h4 className="font-bold">{edu.institution}</h4>
                            <p className="italic text-sm">{edu.degree}</p>
                        </div>
                        <span className="text-sm font-sans text-slate-600">{edu.year}</span>
                    </div>
                ))}
             </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="break-inside-avoid">
            <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">Skills</h3>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
                {skills.map((skill, i) => (
                    <span key={i} className="text-sm border-b border-gray-100 pb-0.5">
                        {skill}
                    </span>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};