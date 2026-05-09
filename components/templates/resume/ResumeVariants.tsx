import React from 'react';
import { ResumeTemplateProps } from '../../../types';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { ExperienceDescription } from './ExperienceDescription';

// --- TECH TEMPLATE (Dark Mode Code Style) ---
export const TechResume: React.FC<ResumeTemplateProps> = ({ data }) => (
  <div className="w-full min-h-full bg-[#1e1e1e] text-gray-300 font-mono p-8 flex flex-col break-words">
    <div className="border-b border-green-500 pb-6 mb-6 break-inside-avoid">
      <h1 className="text-4xl text-green-400 font-bold mb-2">{`> ${data.personalInfo.fullName}`}</h1>
      <p className="text-xl text-purple-400 mb-4">{`// ${data.personalInfo.title}`}</p>
      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
         {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
         {data.personalInfo.website && <span className="text-blue-400">{data.personalInfo.website}</span>}
         {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
      </div>
    </div>
    
    <div className="grid grid-cols-3 gap-8 flex-grow">
      <div className="col-span-2 space-y-8">
        <div>
           <h3 className="text-green-500 uppercase tracking-wider mb-2">/* Experience */</h3>
           {(data.experience || []).map((exp, i) => (
             <div key={exp.id || i} className="mb-4 border-l-2 border-gray-700 pl-4 break-inside-avoid">
                <div className="flex justify-between">
                   <h4 className="text-white font-bold">{exp.position}</h4>
                   <span className="text-xs text-gray-500">{exp.startDate} - {exp.current ? 'Now' : exp.endDate}</span>
                </div>
                <p className="text-purple-300 text-sm mb-1">{exp.company}</p>
                <ExperienceDescription exp={exp} className="text-sm leading-relaxed text-gray-300" />
             </div>
           ))}
        </div>
      </div>
      <div className="col-span-1 space-y-8">
         <div className="break-inside-avoid">
            <h3 className="text-green-500 uppercase tracking-wider mb-2">/* Skills */</h3>
            <div className="flex flex-wrap gap-2">
               {(data.skills || []).map((s,i) => <span key={i} className="bg-gray-800 px-2 py-1 text-xs rounded text-yellow-500">{s}</span>)}
            </div>
         </div>
         <div className="break-inside-avoid">
            <h3 className="text-green-500 uppercase tracking-wider mb-2">/* Education */</h3>
             {(data.education || []).map((edu, i) => (
                <div key={edu.id || i} className="mb-2">
                   <div className="text-white font-bold">{edu.institution}</div>
                   <div className="text-sm">{edu.degree}</div>
                   <div className="text-xs text-gray-500">{edu.year}</div>
                </div>
             ))}
         </div>
      </div>
    </div>
  </div>
);

// --- EXECUTIVE TEMPLATE (Formal, Header Bar) ---
export const ExecutiveResume: React.FC<ResumeTemplateProps> = ({ data }) => (
  <div className="w-full min-h-full bg-white text-slate-800 font-sans flex flex-col break-words">
    <div className="bg-slate-800 text-white p-12 text-center">
      <h1 className="text-4xl font-serif tracking-widest uppercase mb-2">{data.personalInfo.fullName}</h1>
      <p className="text-sm tracking-[0.2em] text-gray-300 uppercase">{data.personalInfo.title}</p>
    </div>
    <div className="bg-gray-200 p-2 text-center text-sm flex justify-center gap-6 font-medium text-slate-700">
         <span>{data.personalInfo.email}</span>
         <span>{data.personalInfo.phone}</span>
         <span>{data.personalInfo.address}</span>
    </div>
    <div className="p-12 flex-grow">
       {data.personalInfo.summary && (
         <div className="mb-8 text-center max-w-2xl mx-auto break-inside-avoid">
            <p className="italic text-gray-600 leading-relaxed">{data.personalInfo.summary}</p>
         </div>
       )}
       
       <div className="flex gap-12">
          <div className="w-2/3">
             <h3 className="border-b-2 border-slate-800 text-slate-800 font-bold uppercase text-sm mb-6 pb-1">Professional Experience</h3>
             {(data.experience || []).map((exp, i) => (
               <div key={exp.id || i} className="mb-6 break-inside-avoid">
                  <h4 className="font-bold text-lg">{exp.position}</h4>
                  <div className="flex justify-between text-sm text-gray-500 mb-2">
                     <span className="font-semibold text-slate-700">{exp.company}</span>
                     <span>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <ExperienceDescription exp={exp} className="text-sm text-justify leading-relaxed text-gray-700" />
               </div>
             ))}
          </div>
          <div className="w-1/3">
             <h3 className="border-b-2 border-slate-800 text-slate-800 font-bold uppercase text-sm mb-6 pb-1">Education</h3>
             {(data.education || []).map((edu, i) => (
                <div key={edu.id || i} className="mb-4 break-inside-avoid">
                   <div className="font-bold">{edu.institution}</div>
                   <div className="text-sm text-gray-600">{edu.degree}</div>
                   <div className="text-xs text-gray-400">{edu.year}</div>
                </div>
             ))}
             
             <div className="break-inside-avoid">
                <h3 className="border-b-2 border-slate-800 text-slate-800 font-bold uppercase text-sm mt-8 mb-6 pb-1">Core Competencies</h3>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                    {(data.skills || []).map((s,i) => <li key={i}>{s}</li>)}
                </ul>
             </div>
          </div>
       </div>
    </div>
  </div>
);

// --- CREATIVE TEMPLATE (Bold Sidebar Color) ---
export const CreativeResume: React.FC<ResumeTemplateProps> = ({ data }) => (
  <div className="w-full min-h-full bg-white flex break-words">
     <div className="w-1/3 bg-orange-500 text-white p-8 flex flex-col">
        {data.personalInfo.avatar && (
            <img src={data.personalInfo.avatar} className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-white object-cover" />
        )}
        <div className="break-inside-avoid">
            <h3 className="font-bold uppercase tracking-wider mb-4 border-b border-orange-400 pb-2">Contact</h3>
            <div className="text-sm space-y-2 mb-8 break-words">
            <p>{data.personalInfo.email}</p>
            <p>{data.personalInfo.phone}</p>
            <p>{data.personalInfo.address}</p>
            <p>{data.personalInfo.website}</p>
            </div>
        </div>

        <div className="break-inside-avoid">
            <h3 className="font-bold uppercase tracking-wider mb-4 border-b border-orange-400 pb-2">Education</h3>
            <div className="space-y-4 mb-8">
            {(data.education || []).map((edu, i) => (
                <div key={edu.id || i}>
                    <div className="font-bold">{edu.institution}</div>
                    <div className="text-sm opacity-90">{edu.degree}</div>
                    <div className="text-xs opacity-75">{edu.year}</div>
                </div>
            ))}
            </div>
        </div>

        <div className="break-inside-avoid">
            <h3 className="font-bold uppercase tracking-wider mb-4 border-b border-orange-400 pb-2">Skills</h3>
            <div className="flex flex-wrap gap-2">
            {(data.skills || []).map((s,i) => <span key={i} className="bg-orange-600 px-2 py-1 text-xs rounded">{s}</span>)}
            </div>
        </div>
     </div>
     
     <div className="w-2/3 p-12">
        <h1 className="text-5xl font-black text-slate-900 mb-2 uppercase leading-none">{data.personalInfo.fullName}</h1>
        <p className="text-2xl text-orange-500 font-light mb-8">{data.personalInfo.title}</p>
        
        {data.personalInfo.summary && (
           <div className="mb-10 bg-gray-50 p-6 rounded-l-2xl border-l-4 border-orange-500 break-inside-avoid">
              <p className="text-gray-600 leading-relaxed">{data.personalInfo.summary}</p>
           </div>
        )}

        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
           <span className="w-8 h-1 bg-orange-500"></span> Experience
        </h2>
        <div className="space-y-8 pl-4 border-l border-gray-100 ml-4">
           {(data.experience || []).map((exp, i) => (
              <div key={exp.id || i} className="relative break-inside-avoid">
                 <div className="absolute -left-[21px] top-1.5 w-3 h-3 bg-orange-500 rounded-full"></div>
                 <h3 className="text-xl font-bold text-slate-800">{exp.position}</h3>
                 <div className="text-orange-600 font-semibold mb-2">{exp.company} <span className="text-gray-400 font-normal text-sm">| {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span></div>
                 <ExperienceDescription exp={exp} className="text-gray-600 leading-relaxed" />
              </div>
           ))}
        </div>
     </div>
  </div>
);

// --- SCHOLAR TEMPLATE (Academic) ---
export const ScholarResume: React.FC<ResumeTemplateProps> = ({ data }) => (
   <div className="w-full min-h-full bg-[#fdfbf7] text-slate-900 font-serif p-12 break-words">
      <div className="border-b-4 border-double border-slate-900 pb-6 mb-8 text-center break-inside-avoid">
         <h1 className="text-4xl font-bold mb-2">{data.personalInfo.fullName}</h1>
         <div className="text-sm flex justify-center gap-4 text-slate-600 font-sans">
             <span>{data.personalInfo.email}</span>
             <span>{data.personalInfo.phone}</span>
             <span>{data.personalInfo.address}</span>
         </div>
      </div>

      <div className="max-w-4xl mx-auto">
         {/* Education First for Scholar */}
         <section className="mb-8">
            <h3 className="font-bold uppercase text-sm tracking-widest border-b border-gray-300 mb-4 pb-1">Education</h3>
            {(data.education || []).map((edu, i) => (
               <div key={edu.id || i} className="flex justify-between mb-2 break-inside-avoid">
                  <div>
                     <span className="font-bold">{edu.institution}, </span>
                     <span className="italic">{edu.degree}</span>
                  </div>
                  <span className="font-sans text-sm">{edu.year}</span>
               </div>
            ))}
         </section>

         <section className="mb-8">
            <h3 className="font-bold uppercase text-sm tracking-widest border-b border-gray-300 mb-4 pb-1">Experience</h3>
            {(data.experience || []).map((exp, i) => (
               <div key={exp.id || i} className="mb-4 break-inside-avoid">
                  <div className="flex justify-between items-baseline mb-1">
                     <h4 className="font-bold">{exp.company}</h4>
                     <span className="font-sans text-sm">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <p className="italic mb-1">{exp.position}</p>
                  <ExperienceDescription exp={exp} className="text-sm leading-relaxed text-justify" />
               </div>
            ))}
         </section>

         <section className="break-inside-avoid">
            <h3 className="font-bold uppercase text-sm tracking-widest border-b border-gray-300 mb-4 pb-1">Skills & Expertise</h3>
            <p className="text-sm leading-loose">
               {data.skills.join(' • ')}
            </p>
         </section>
      </div>
   </div>
);

// --- TIMELINE TEMPLATE (Left rail) ---
export const TimelineResume: React.FC<ResumeTemplateProps> = ({ data }) => (
   <div className="w-full min-h-full bg-white flex break-words">
      <div className="w-16 bg-slate-100 flex-shrink-0 border-r border-slate-200"></div>
      <div className="flex-grow p-10 relative">
         <div className="absolute top-10 left-0 w-full h-px bg-slate-200 z-0"></div>
         <div className="relative z-10 bg-white inline-block pr-8 mb-12">
            <h1 className="text-5xl font-bold text-slate-900 mb-1">{data.personalInfo.fullName}</h1>
            <p className="text-xl text-indigo-600">{data.personalInfo.title}</p>
         </div>
         
         <div className="grid grid-cols-3 gap-12">
            <div className="col-span-1 border-r border-gray-100 pr-8">
               <div className="mb-8 break-inside-avoid">
                   <h3 className="font-bold text-slate-400 uppercase text-xs tracking-widest mb-4">Contact</h3>
                   <div className="space-y-2 text-sm text-gray-600">
                      <p className="flex items-center gap-2"><Mail size={12}/> {data.personalInfo.email}</p>
                      <p className="flex items-center gap-2"><Phone size={12}/> {data.personalInfo.phone}</p>
                      <p className="flex items-center gap-2"><MapPin size={12}/> {data.personalInfo.address}</p>
                   </div>
               </div>
               <div className="break-inside-avoid">
                   <h3 className="font-bold text-slate-400 uppercase text-xs tracking-widest mb-4">Education</h3>
                   {(data.education || []).map((edu, i) => (
                      <div key={edu.id || i} className="mb-4">
                         <div className="font-bold text-sm text-slate-800">{edu.institution}</div>
                         <div className="text-xs text-gray-500">{edu.degree}</div>
                         <div className="text-xs text-indigo-500 mt-1">{edu.year}</div>
                      </div>
                   ))}
               </div>
            </div>
            <div className="col-span-2">
               <div className="mb-10">
                  <h3 className="font-bold text-slate-400 uppercase text-xs tracking-widest mb-6">Experience</h3>
                  <div className="relative border-l-2 border-indigo-100 ml-3 space-y-8 pb-2">
                     {(data.experience || []).map((exp, i) => (
                        <div key={exp.id || i} className="relative pl-8 break-inside-avoid">
                           <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-indigo-500 border-2 border-white"></div>
                           <h4 className="font-bold text-lg text-slate-800">{exp.position}</h4>
                           <div className="text-sm font-semibold text-indigo-600 mb-2">{exp.company} <span className="text-gray-400 font-normal">| {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span></div>
                           <ExperienceDescription exp={exp} className="text-sm text-gray-600 leading-relaxed" />
                        </div>
                     ))}
                  </div>
               </div>
               <div className="break-inside-avoid">
                  <h3 className="font-bold text-slate-400 uppercase text-xs tracking-widest mb-4">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                     {(data.skills || []).map((s,i) => <span key={i} className="border border-gray-200 px-3 py-1 rounded-full text-xs font-medium text-gray-600">{s}</span>)}
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>
);

// --- COMPACT TEMPLATE (One page optimizer) ---
export const CompactResume: React.FC<ResumeTemplateProps> = ({ data }) => (
   <div className="w-full min-h-full bg-white p-8 text-sm break-words">
      <div className="flex justify-between items-end border-b-2 border-black pb-4 mb-6 break-inside-avoid">
         <div>
            <h1 className="text-3xl font-bold uppercase">{data.personalInfo.fullName}</h1>
            <p className="text-lg font-light">{data.personalInfo.title}</p>
         </div>
         <div className="text-right text-xs space-y-1">
             <p>{data.personalInfo.email}</p>
             <p>{data.personalInfo.phone}</p>
             <p>{data.personalInfo.address}</p>
         </div>
      </div>
      
      <div className="grid grid-cols-4 gap-6">
         <div className="col-span-1">
            <div className="break-inside-avoid">
                <h3 className="font-bold uppercase border-b border-gray-300 mb-2">Skills</h3>
                <div className="flex flex-wrap gap-1 mb-6">
                    {(data.skills || []).map((s,i) => <span key={i} className="text-xs bg-gray-100 px-1 rounded">{s}</span>)}
                </div>
            </div>
            
            <div className="break-inside-avoid">
                <h3 className="font-bold uppercase border-b border-gray-300 mb-2">Education</h3>
                {(data.education || []).map((edu, i) => (
                <div key={edu.id || i} className="mb-3">
                    <div className="font-bold text-xs">{edu.institution}</div>
                    <div className="text-xs italic">{edu.degree}</div>
                    <div className="text-[10px] text-gray-500">{edu.year}</div>
                </div>
                ))}
            </div>
         </div>
         <div className="col-span-3">
             {data.personalInfo.summary && (
                <div className="mb-6 bg-gray-50 p-3 rounded break-inside-avoid">
                   <p className="leading-snug text-gray-700">{data.personalInfo.summary}</p>
                </div>
             )}
             
             <h3 className="font-bold uppercase border-b border-gray-300 mb-4">Experience</h3>
             <div className="space-y-4">
                {(data.experience || []).map((exp, i) => (
                   <div key={exp.id || i} className="break-inside-avoid">
                      <div className="flex justify-between font-bold text-gray-900">
                         <span>{exp.position}</span>
                         <span className="text-xs font-normal text-gray-500">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                      </div>
                      <div className="text-xs font-bold text-gray-500 mb-1">{exp.company}</div>
                      <ExperienceDescription exp={exp} className="text-xs text-gray-700 text-justify" />
                   </div>
                ))}
             </div>
         </div>
      </div>
   </div>
);

// --- SWISS TEMPLATE (Helvetica Grid) ---
export const SwissResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-white p-12 font-sans grid grid-cols-12 gap-8 break-words">
       <div className="col-span-4 border-t-8 border-red-600 pt-8">
          <h1 className="text-5xl font-bold leading-tight mb-4">{(data.personalInfo?.fullName || "").split(" ").map((n,i) => <div key={i}>{n}</div>)}</h1>
          <div className="text-sm font-bold text-gray-400 mb-12 uppercase tracking-widest">{data.personalInfo.title}</div>
          
          <div className="space-y-8">
              <div className="break-inside-avoid">
                  <h3 className="font-bold text-sm mb-2">Contact</h3>
                  <div className="text-sm space-y-1">
                      <p>{data.personalInfo.email}</p>
                      <p>{data.personalInfo.phone}</p>
                      <p>{data.personalInfo.address}</p>
                  </div>
              </div>
              <div className="break-inside-avoid">
                  <h3 className="font-bold text-sm mb-2">Education</h3>
                  {(data.education || []).map((edu, i) => (
                      <div key={edu.id || i} className="mb-4 text-sm">
                          <p className="font-bold">{edu.institution}</p>
                          <p className="text-gray-600">{edu.degree}</p>
                          <p className="text-gray-400 text-xs">{edu.year}</p>
                      </div>
                  ))}
              </div>
              <div className="break-inside-avoid">
                  <h3 className="font-bold text-sm mb-2">Expertise</h3>
                  <ul className="text-sm space-y-1">
                      {(data.skills || []).map((s,i) => <li key={i}>{s}</li>)}
                  </ul>
              </div>
          </div>
       </div>

       <div className="col-span-8 pt-8">
           {data.personalInfo.summary && (
               <div className="mb-12 text-lg font-medium leading-relaxed break-inside-avoid">
                   {data.personalInfo.summary}
               </div>
           )}

           <div>
               <h3 className="font-bold text-xl mb-8">Work Experience</h3>
               {(data.experience || []).map((exp, i) => (
                   <div key={exp.id || i} className="grid grid-cols-4 gap-4 mb-8 border-t border-gray-100 pt-4 break-inside-avoid">
                       <div className="col-span-1 text-sm font-bold text-gray-400">
                           {exp.startDate} <br/> {exp.current ? 'Present' : exp.endDate}
                       </div>
                       <div className="col-span-3">
                           <h4 className="font-bold text-lg">{exp.position}</h4>
                           <p className="text-red-600 font-bold text-sm mb-2">{exp.company}</p>
                           <ExperienceDescription exp={exp} className="text-gray-600 leading-relaxed" />
                       </div>
                   </div>
               ))}
           </div>
       </div>
    </div>
);

// --- BOLD TEMPLATE (Huge typography) ---
export const BoldResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-white text-black p-12 flex flex-col justify-between break-words">
        <div>
            <h1 className="text-[5rem] font-black leading-none mb-4 -ml-1 tracking-tighter">{data.personalInfo.fullName.toUpperCase()}</h1>
            <div className="flex justify-between items-start border-b-4 border-black pb-8 mb-12 break-inside-avoid">
                <p className="text-2xl font-medium">{data.personalInfo.title}</p>
                <div className="text-right font-medium">
                    <p>{data.personalInfo.email}</p>
                    <p>{data.personalInfo.phone}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-16">
                 <div>
                     <h3 className="text-2xl font-black uppercase mb-6 bg-black text-white inline-block px-2">Experience</h3>
                     {(data.experience || []).map((exp, i) => (
                         <div key={exp.id || i} className="mb-8 break-inside-avoid">
                             <h4 className="text-xl font-bold">{exp.position}</h4>
                             <div className="text-sm font-bold mb-2">{exp.company} // {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</div>
                             <ExperienceDescription exp={exp} className="text-sm font-medium leading-relaxed" />
                         </div>
                     ))}
                 </div>
                 <div>
                     <h3 className="text-2xl font-black uppercase mb-6 bg-black text-white inline-block px-2">Profile</h3>
                     <p className="text-lg font-medium leading-relaxed mb-12 break-inside-avoid">{data.personalInfo.summary}</p>

                     <div className="break-inside-avoid">
                        <h3 className="text-2xl font-black uppercase mb-6 bg-black text-white inline-block px-2">Skills</h3>
                        <div className="flex flex-wrap gap-2 mb-12">
                            {(data.skills || []).map((s,i) => <span key={i} className="border-2 border-black px-2 py-1 font-bold">{s}</span>)}
                        </div>
                     </div>

                     <div className="break-inside-avoid">
                        <h3 className="text-2xl font-black uppercase mb-6 bg-black text-white inline-block px-2">Education</h3>
                        {(data.education || []).map((edu, i) => (
                            <div key={edu.id || i} className="mb-4">
                                <div className="font-bold text-lg">{edu.institution}</div>
                                <div className="font-medium">{edu.degree}</div>
                            </div>
                        ))}
                     </div>
                 </div>
            </div>
        </div>
        <div className="text-center text-xs font-bold uppercase tracking-widest pt-8 border-t-2 border-gray-100 break-inside-avoid">
            {data.personalInfo.address} • {data.personalInfo.website}
        </div>
    </div>
);