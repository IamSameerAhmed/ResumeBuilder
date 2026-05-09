import React from 'react';
import { ResumeTemplateProps } from '../../../types';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { ExperienceDescription } from './ExperienceDescription';

export const StartupResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-white text-slate-800 font-sans break-words pb-12">
        <div className="bg-indigo-600 text-white p-12 text-center rounded-b-[4rem] mb-12 shadow-sm break-inside-avoid">
            {data.personalInfo.avatar && (
                <img src={data.personalInfo.avatar} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-indigo-400 object-cover shadow-lg" />
            )}
            <h1 className="text-4xl font-extrabold mb-2">{data.personalInfo.fullName}</h1>
            <p className="text-indigo-200 text-lg font-medium tracking-wide mb-6">{data.personalInfo.title}</p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-indigo-100">
                {data.personalInfo.email && <span className="flex items-center gap-2"><Mail size={16}/>{data.personalInfo.email}</span>}
                {data.personalInfo.phone && <span className="flex items-center gap-2"><Phone size={16}/>{data.personalInfo.phone}</span>}
                {data.personalInfo.address && <span className="flex items-center gap-2"><MapPin size={16}/>{data.personalInfo.address}</span>}
            </div>
        </div>
        <div className="px-12 grid grid-cols-12 gap-12">
            <div className="col-span-8">
                {data.personalInfo.summary && (
                    <div className="mb-10 break-inside-avoid text-gray-600 leading-relaxed text-lg">
                        {data.personalInfo.summary}
                    </div>
                )}
                <div className="mb-10">
                    <h3 className="text-indigo-600 font-bold mb-6 text-2xl">Experience</h3>
                    {(data.experience || []).map((exp, i) => (
                        <div key={exp.id || i} className="mb-8 relative border-l-2 border-indigo-100 pl-6 break-inside-avoid">
                            <div className="absolute -left-[9px] top-2 w-4 h-4 bg-white border-4 border-indigo-500 rounded-full"></div>
                            <h4 className="font-bold text-xl text-slate-900">{exp.position}</h4>
                            <div className="text-indigo-600 font-medium mb-3">{exp.company} <span className="text-gray-400">| {exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span></div>
                            <ExperienceDescription exp={exp} className="text-gray-600 leading-relaxed" />
                        </div>
                    ))}
                </div>
            </div>
            <div className="col-span-4">
                <div className="mb-10 text-right break-inside-avoid">
                    <h3 className="text-indigo-600 font-bold mb-6 text-xl">Expertise</h3>
                    <div className="flex flex-wrap justify-end gap-2">
                        {(data.skills || []).map((s,i) => <span key={i} className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg text-sm font-semibold">{s}</span>)}
                    </div>
                </div>
                <div className="text-right break-inside-avoid">
                    <h3 className="text-indigo-600 font-bold mb-6 text-xl">Education</h3>
                    {(data.education || []).map((edu, i) => (
                        <div key={edu.id || i} className="mb-4">
                            <h4 className="font-bold text-slate-900">{edu.institution}</h4>
                            <p className="text-slate-600">{edu.degree}</p>
                            <p className="text-indigo-400 text-sm font-medium">{edu.year}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

export const ElegantResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-[#fdfaf6] text-[#2c2c2c] font-serif p-16 break-words">
        <h1 className="text-5xl font-light text-center mb-3 tracking-widest uppercase">{data.personalInfo.fullName}</h1>
        <p className="text-center text-sm tracking-[0.3em] uppercase mb-8 text-[#7a7a7a]">{data.personalInfo.title}</p>
        
        <div className="flex justify-center items-center gap-4 text-xs font-sans tracking-wider border-y border-[#e0e0e0] py-4 mb-12 break-inside-avoid">
            {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
            {data.personalInfo.phone && <span className="text-[#a0a0a0]">|</span>}
            {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
            {data.personalInfo.address && <span className="text-[#a0a0a0]">|</span>}
            {data.personalInfo.address && <span>{data.personalInfo.address}</span>}
        </div>

        {data.personalInfo.summary && (
            <div className="max-w-3xl mx-auto text-center mb-16 break-inside-avoid">
                <p className="leading-loose italic text-[#555]">{data.personalInfo.summary}</p>
            </div>
        )}

        <div className="grid grid-cols-2 gap-16">
            <div className="space-y-12">
                <div>
                     <h3 className="text-xl uppercase tracking-widest mb-8 text-center bg-[#fdfaf6] z-10 relative"><span className="bg-[#fdfaf6] px-4">Experience</span></h3>
                     {(data.experience || []).map((exp, i) => (
                         <div key={exp.id || i} className="mb-8 break-inside-avoid">
                             <div className="flex justify-between items-baseline mb-1">
                                 <h4 className="font-bold font-sans text-sm tracking-wide uppercase">{exp.company}</h4>
                                 <span className="font-sans text-xs text-[#888]">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                             </div>
                             <p className="italic text-lg mb-3">{exp.position}</p>
                             <ExperienceDescription exp={exp} className="leading-relaxed text-[#444] text-sm text-justify" />
                         </div>
                     ))}
                </div>
            </div>
            <div className="space-y-12">
                <div>
                     <h3 className="text-xl uppercase tracking-widest mb-8 text-center bg-[#fdfaf6] z-10 relative"><span className="bg-[#fdfaf6] px-4">Education</span></h3>
                     {(data.education || []).map((edu, i) => (
                         <div key={edu.id || i} className="mb-6 text-center break-inside-avoid">
                             <h4 className="font-bold font-sans text-sm tracking-wide uppercase mb-1">{edu.institution}</h4>
                             <p className="italic text-lg mb-1">{edu.degree}</p>
                             <p className="font-sans text-xs text-[#888]">{edu.year}</p>
                         </div>
                     ))}
                </div>
                <div className="break-inside-avoid text-center">
                     <h3 className="text-xl uppercase tracking-widest mb-8 text-center bg-[#fdfaf6] z-10 relative"><span className="bg-[#fdfaf6] px-4">Skills</span></h3>
                     <p className="leading-loose italic text-sm text-[#555]">
                         {data.skills.join(' • ')}
                     </p>
                </div>
            </div>
        </div>
    </div>
);

export const DeveloperResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-slate-50 text-slate-800 font-mono p-10 break-words">
        <div className="mb-10 pb-6 border-b-2 border-slate-200">
            <h1 className="text-4xl font-bold mb-2 text-blue-600">const developer = &quot;{data.personalInfo.fullName}&quot;;</h1>
            <p className="text-slate-500 mb-4">// {data.personalInfo.title}</p>
            <div className="text-sm space-y-1">
               <p><span className="text-blue-500">const</span> email = &quot;{data.personalInfo.email}&quot;;</p>
               <p><span className="text-blue-500">const</span> phone = &quot;{data.personalInfo.phone}&quot;;</p>
               <p><span className="text-blue-500">const</span> location = &quot;{data.personalInfo.address}&quot;;</p>
               {data.personalInfo.website && <p><span className="text-blue-500">const</span> url = &quot;{data.personalInfo.website}&quot;;</p>}
            </div>
        </div>

        <div className="flex gap-10">
            <div className="w-2/3 space-y-8">
               <div className="break-inside-avoid">
                  <h3 className="text-xl font-bold mb-6 text-blue-600">developer.experience.map()</h3>
                  <div className="space-y-6">
                      {(data.experience || []).map((exp, i) => (
                          <div key={exp.id || i} className="border border-slate-200 bg-white p-5 shadow-sm break-inside-avoid">
                              <h4 className="font-bold text-lg">{exp.position} <span className="text-blue-500">@</span> <span className="text-slate-600">{exp.company}</span></h4>
                              <p className="text-sm text-slate-400 mb-3">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                              <ExperienceDescription exp={exp} className="text-sm leading-relaxed" />
                          </div>
                      ))}
                  </div>
               </div>
            </div>
            <div className="w-1/3 space-y-8">
               <div className="break-inside-avoid">
                  <h3 className="text-xl font-bold mb-6 text-blue-600">Object.keys(skills)</h3>
                  <div className="flex flex-wrap gap-2">
                      {(data.skills || []).map((s,i) => <span key={i} className="bg-slate-200 text-slate-700 px-2 py-1 text-xs">{s}</span>)}
                  </div>
               </div>
               <div className="break-inside-avoid">
                   <h3 className="text-xl font-bold mb-6 text-blue-600">developer.education</h3>
                   {(data.education || []).map((edu, i) => (
                       <div key={edu.id || i} className="mb-4 text-sm">
                           <div className="font-bold">&gt; {edu.institution}</div>
                           <div className="text-slate-600 pl-3">{edu.degree}</div>
                           <div className="text-slate-400 pl-3 text-xs">{edu.year}</div>
                       </div>
                   ))}
               </div>
            </div>
        </div>
    </div>
);

export const NeonResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-slate-900 text-gray-300 font-sans p-12 break-words">
        <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-2 uppercase">{data.personalInfo.fullName}</h1>
        <p className="text-xl text-cyan-400 font-bold tracking-widest uppercase mb-10">{data.personalInfo.title}</p>
        
        <div className="flex flex-wrap gap-6 text-sm font-mono mb-12 border-l-4 border-fuchsia-500 pl-4 py-2 break-inside-avoid">
            <p className="text-fuchsia-300">{data.personalInfo.email}</p>
            <p className="text-cyan-300">{data.personalInfo.phone}</p>
            <p className="text-fuchsia-300">{data.personalInfo.address}</p>
            <p className="text-cyan-300">{data.personalInfo.website}</p>
        </div>

        {data.personalInfo.summary && (
            <p className="text-gray-400 leading-relaxed mb-12 text-lg max-w-4xl break-inside-avoid">{data.personalInfo.summary}</p>
        )}

        <div className="grid grid-cols-3 gap-12">
            <div className="col-span-2 space-y-10">
                <h3 className="text-2xl font-bold text-fuchsia-500 uppercase tracking-widest border-b border-gray-800 pb-2">Experience</h3>
                {(data.experience || []).map((exp, i) => (
                    <div key={exp.id || i} className="break-inside-avoid">
                        <div className="flex justify-between items-end mb-2">
                            <h4 className="font-bold text-xl text-white">{exp.position}</h4>
                            <span className="text-cyan-500 font-mono text-sm">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                        </div>
                        <p className="text-fuchsia-400 font-bold mb-3">{exp.company}</p>
                        <ExperienceDescription exp={exp} className="text-sm leading-relaxed text-gray-400" />
                    </div>
                ))}
            </div>
            <div className="col-span-1 space-y-10">
                <div className="break-inside-avoid">
                    <h3 className="text-2xl font-bold text-cyan-500 uppercase tracking-widest border-b border-gray-800 pb-2 mb-6">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {(data.skills || []).map((s,i) => <span key={i} className="border border-cyan-500/50 text-cyan-300 px-3 py-1 rounded-full text-xs font-bold bg-cyan-900/20 shadow-[0_0_10px_rgba(34,211,238,0.2)]">{s}</span>)}
                    </div>
                </div>
                <div className="break-inside-avoid">
                    <h3 className="text-2xl font-bold text-fuchsia-500 uppercase tracking-widest border-b border-gray-800 pb-2 mb-6">Education</h3>
                    {(data.education || []).map((edu, i) => (
                        <div key={edu.id || i} className="mb-4 border-l-2 border-cyan-500 pl-4">
                            <h4 className="font-bold text-white mb-1">{edu.institution}</h4>
                            <p className="text-gray-400 text-sm mb-1">{edu.degree}</p>
                            <p className="text-fuchsia-400 font-mono text-xs">{edu.year}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

export const MinimalResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-white text-black font-sans p-16 break-words">
        <div className="max-w-3xl mb-16 break-inside-avoid">
            <h1 className="text-3xl font-normal mb-2">{data.personalInfo.fullName}</h1>
            <p className="text-gray-500">{data.personalInfo.title}</p>
            <div className="mt-6 space-y-1 text-sm text-gray-400">
                <p>{data.personalInfo.email}</p>
                <p>{data.personalInfo.phone}</p>
            </div>
        </div>

        <div className="grid grid-cols-4 gap-8 mb-16 break-inside-avoid">
            <div className="col-span-1 text-sm text-gray-400 font-medium">Summary</div>
            <div className="col-span-3 text-sm leading-relaxed text-gray-800">{data.personalInfo.summary}</div>
        </div>

        <div className="grid grid-cols-4 gap-8 mb-16">
            <div className="col-span-1 text-sm text-gray-400 font-medium break-inside-avoid">Experience</div>
            <div className="col-span-3 space-y-10">
                {(data.experience || []).map((exp, i) => (
                    <div key={exp.id || i} className="break-inside-avoid">
                        <div className="flex justify-between font-normal mb-1">
                            <span>{exp.position}, {exp.company}</span>
                            <span className="text-gray-400 text-sm">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                        </div>
                        <ExperienceDescription exp={exp} className="text-sm leading-relaxed text-gray-500 mt-2" />
                    </div>
                ))}
            </div>
        </div>

        <div className="grid grid-cols-4 gap-8 mb-16 break-inside-avoid">
            <div className="col-span-1 text-sm text-gray-400 font-medium">Education</div>
            <div className="col-span-3 space-y-4">
                {(data.education || []).map((edu, i) => (
                    <div key={edu.id || i} className="flex justify-between text-sm">
                        <span>{edu.degree}, {edu.institution}</span>
                        <span className="text-gray-400">{edu.year}</span>
                    </div>
                ))}
            </div>
        </div>

        <div className="grid grid-cols-4 gap-8 break-inside-avoid">
            <div className="col-span-1 text-sm text-gray-400 font-medium">Skills</div>
            <div className="col-span-3 text-sm text-gray-800 leading-relaxed">
                {data.skills.join(', ')}
            </div>
        </div>
    </div>
);

export const CorporateResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-slate-50 text-slate-800 font-sans break-words bg-white">
        <div className="bg-slate-800 text-white p-10 flex justify-between items-center break-inside-avoid">
             <div>
                 <h1 className="text-3xl font-bold uppercase tracking-wide mb-1">{data.personalInfo.fullName}</h1>
                 <p className="text-blue-300 font-medium">{data.personalInfo.title}</p>
             </div>
             <div className="space-y-1 text-sm text-right font-medium">
                 <p>{data.personalInfo.email}</p>
                 <p>{data.personalInfo.phone}</p>
                 <p>{data.personalInfo.address}</p>
             </div>
        </div>
        
        <div className="p-10 flex gap-8">
            <div className="w-3/4 pr-8 border-r border-slate-200">
                {data.personalInfo.summary && (
                    <div className="mb-8 break-inside-avoid">
                        <h3 className="text-slate-800 font-bold uppercase border-b-2 border-slate-800 inline-block mb-4 pb-1">Professional Profile</h3>
                        <p className="text-sm leading-relaxed text-gray-700">{data.personalInfo.summary}</p>
                    </div>
                )}
                
                <div>
                     <h3 className="text-slate-800 font-bold uppercase border-b-2 border-slate-800 inline-block mb-6 pb-1">Career History</h3>
                     <div className="space-y-8">
                         {(data.experience || []).map((exp, i) => (
                             <div key={exp.id || i} className="break-inside-avoid">
                                 <h4 className="font-bold text-lg text-slate-900">{exp.position}</h4>
                                 <div className="flex justify-between items-center mb-3">
                                     <span className="text-blue-600 font-bold">{exp.company}</span>
                                     <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 font-bold rounded">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                                 </div>
                                 <ExperienceDescription exp={exp} className="text-sm leading-relaxed" />
                             </div>
                         ))}
                     </div>
                </div>
            </div>
            
            <div className="w-1/4">
                <div className="mb-8 break-inside-avoid">
                     <h3 className="text-slate-800 font-bold uppercase border-b-2 border-slate-800 inline-block mb-4 pb-1">Education</h3>
                     {(data.education || []).map((edu, i) => (
                         <div key={edu.id || i} className="mb-4">
                             <div className="font-bold text-sm">{edu.degree}</div>
                             <div className="text-xs text-gray-600">{edu.institution}</div>
                             <div className="text-xs text-blue-600 font-bold mt-1">{edu.year}</div>
                         </div>
                     ))}
                </div>
                
                <div className="break-inside-avoid">
                     <h3 className="text-slate-800 font-bold uppercase border-b-2 border-slate-800 inline-block mb-4 pb-1">Skills</h3>
                     <ul className="text-sm space-y-2 text-gray-700 list-disc list-inside">
                         {(data.skills || []).map((s,i) => <li key={i}>{s}</li>)}
                     </ul>
                </div>
            </div>
        </div>
    </div>
);

export const DesignerResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-[#f4f4f0] text-black font-sans p-12 break-words grid grid-cols-12 gap-8">
        <div className="col-span-4 flex flex-col justify-between break-inside-avoid">
            <div>
                {data.personalInfo.avatar && (
                    <img src={data.personalInfo.avatar} className="w-full object-cover grayscale mb-8" />
                )}
                <h1 className="text-6xl font-black leading-[0.85] uppercase tracking-tighter mb-4">{data.personalInfo.fullName.replace(' ', '\n')}</h1>
                <p className="text-2xl font-serif italic text-gray-500 mb-8">{data.personalInfo.title}</p>
                <div className="space-y-4 text-sm font-bold uppercase tracking-widest text-gray-400">
                    <p>{data.personalInfo.email}</p>
                    <p>{data.personalInfo.phone}</p>
                    <p>{data.personalInfo.address}</p>
                </div>
            </div>
            <div className="mt-12 text-6xl font-black text-gray-200 uppercase tracking-tighter self-start transform -rotate-90 origin-bottom-left absolute bottom-12 -left-12">Resume</div>
        </div>
        <div className="col-span-8 bg-white p-12 shadow-xl border border-gray-100">
             {data.personalInfo.summary && (
                 <div className="mb-12 break-inside-avoid">
                     <p className="text-xl font-medium leading-snug">{data.personalInfo.summary}</p>
                 </div>
             )}
             
             <div className="mb-12">
                 <h3 className="text-gray-400 font-bold uppercase tracking-widest mb-6">Experience</h3>
                 <div className="space-y-8">
                     {(data.experience || []).map((exp, i) => (
                         <div key={exp.id || i} className="break-inside-avoid border-l-4 border-black pl-6 py-2">
                             <div className="flex justify-between items-baseline mb-2">
                                 <h4 className="text-2xl font-bold">{exp.position}</h4>
                                 <span className="font-mono text-sm text-gray-500">{exp.startDate}—{exp.current ? 'Present' : exp.endDate}</span>
                             </div>
                             <p className="font-medium text-gray-600 mb-4">{exp.company}</p>
                             <ExperienceDescription exp={exp} className="leading-relaxed" />
                         </div>
                     ))}
                 </div>
             </div>
             
             <div className="grid grid-cols-2 gap-8 break-inside-avoid">
                 <div>
                     <h3 className="text-gray-400 font-bold uppercase tracking-widest mb-6">Education</h3>
                     {(data.education || []).map((edu, i) => (
                         <div key={edu.id || i} className="mb-4">
                             <h4 className="font-bold text-lg">{edu.degree}</h4>
                             <p className="text-gray-600">{edu.institution}</p>
                             <p className="font-mono text-xs text-gray-400 mt-1">{edu.year}</p>
                         </div>
                     ))}
                 </div>
                 <div>
                     <h3 className="text-gray-400 font-bold uppercase tracking-widest mb-6">Capabilities</h3>
                     <div className="flex flex-wrap gap-2">
                         {(data.skills || []).map((s,i) => <span key={i} className="bg-black text-white px-3 py-1 text-sm font-bold uppercase">{s}</span>)}
                     </div>
                 </div>
             </div>
        </div>
    </div>
);

export const VibrantResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-white text-gray-800 font-sans flex flex-col break-words relative overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-yellow-300 to-pink-500 rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-tr from-cyan-300 to-blue-500 rounded-full blur-[100px] opacity-20"></div>
        
        <div className="relative z-10 p-12">
             <div className="text-center mb-16 break-inside-avoid">
                 <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 mb-4">{data.personalInfo.fullName}</h1>
                 <p className="text-2xl font-bold text-gray-600 mb-6">{data.personalInfo.title}</p>
                 <div className="bg-white/50 backdrop-blur-md inline-flex flex-wrap justify-center gap-6 px-8 py-3 rounded-full border border-gray-100 shadow-sm text-sm font-semibold">
                     <span>{data.personalInfo.email}</span>
                     <span>{data.personalInfo.phone}</span>
                     <span>{data.personalInfo.address}</span>
                 </div>
             </div>
             
             <div className="grid grid-cols-2 gap-12">
                 <div className="space-y-12">
                     <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-white break-inside-avoid">
                         <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-orange-400 mb-6 uppercase tracking-wider">Profile</h3>
                         <p className="leading-relaxed font-medium text-gray-700">{data.personalInfo.summary}</p>
                     </div>
                     
                     <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-white break-inside-avoid">
                         <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500 mb-6 uppercase tracking-wider">Education</h3>
                         {(data.education || []).map((edu, i) => (
                             <div key={edu.id || i} className="mb-4">
                                 <h4 className="font-bold text-lg">{edu.degree}</h4>
                                 <p className="text-gray-600">{edu.institution}</p>
                                 <span className="inline-block bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs font-bold mt-2">{edu.year}</span>
                             </div>
                         ))}
                     </div>
                     
                     <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-white break-inside-avoid">
                         <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500 mb-6 uppercase tracking-wider">Skills</h3>
                         <div className="flex flex-wrap gap-2">
                             {(data.skills || []).map((s,i) => <span key={i} className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">{s}</span>)}
                         </div>
                     </div>
                 </div>
                 
                 <div className="space-y-6">
                     <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-yellow-500 mb-2 uppercase tracking-wider pl-4">Experience</h3>
                     {(data.experience || []).map((exp, i) => (
                         <div key={exp.id || i} className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-white break-inside-avoid transition-transform">
                             <div className="flex justify-between items-start mb-2">
                                 <h4 className="font-bold text-xl text-gray-800">{exp.position}</h4>
                                 <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-500">{exp.startDate} - {exp.endDate}</span>
                             </div>
                             <p className="font-bold text-gray-500 mb-4">{exp.company}</p>
                             <ExperienceDescription exp={exp} className="leading-relaxed text-gray-600" />
                         </div>
                     ))}
                 </div>
             </div>
        </div>
    </div>
);

export const MonochromeResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-white text-black font-sans p-16 break-words border-8 border-black">
        <header className="flex justify-between items-end border-b-8 border-black pb-6 mb-10 break-inside-avoid">
            <div>
                <h1 className="text-5xl font-black uppercase tracking-tighter leading-none mb-2">{data.personalInfo.fullName}</h1>
                <p className="text-2xl font-bold uppercase">{data.personalInfo.title}</p>
            </div>
            <div className="text-right font-bold text-sm space-y-1 uppercase tracking-tight">
                <p>{data.personalInfo.address}</p>
                <p>{data.personalInfo.email}</p>
                <p>{data.personalInfo.phone}</p>
            </div>
        </header>

        {data.personalInfo.summary && (
            <div className="text-xl font-medium leading-relaxed border-b-4 border-black pb-10 mb-10 break-inside-avoid">
                {data.personalInfo.summary}
            </div>
        )}

        <div className="grid grid-cols-3 gap-10">
            <div className="col-span-2 space-y-10">
                 <h2 className="text-3xl font-black uppercase tracking-tighter border-b-4 border-black pb-2 inline-block">Experience</h2>
                 {(data.experience || []).map((exp, i) => (
                     <div key={exp.id || i} className="break-inside-avoid">
                         <div className="flex justify-between items-baseline mb-1">
                             <h3 className="text-2xl font-bold uppercase">{exp.position}</h3>
                             <span className="font-black text-sm">{exp.startDate}—{exp.current ? 'PRESENT' : exp.endDate}</span>
                         </div>
                         <p className="text-lg font-bold mb-3 underline decoration-4 underline-offset-4">{exp.company}</p>
                         <ExperienceDescription exp={exp} className="text-base font-medium leading-relaxed" />
                     </div>
                 ))}
            </div>
            <div className="col-span-1 space-y-10 border-l-4 border-black pl-10">
                 <div className="break-inside-avoid">
                     <h2 className="text-3xl font-black uppercase tracking-tighter border-b-4 border-black pb-2 mb-6 inline-block">Education</h2>
                     {(data.education || []).map((edu, i) => (
                         <div key={edu.id || i} className="mb-6">
                             <h3 className="font-bold text-xl uppercase leading-tight mb-1">{edu.degree}</h3>
                             <p className="font-medium text-lg mb-1">{edu.institution}</p>
                             <p className="font-black text-sm">{edu.year}</p>
                         </div>
                     ))}
                 </div>
                 <div className="break-inside-avoid">
                     <h2 className="text-3xl font-black uppercase tracking-tighter border-b-4 border-black pb-2 mb-6 inline-block">Skills</h2>
                     <div className="flex flex-col gap-2 font-bold text-lg uppercase tracking-tight">
                         {(data.skills || []).map((s,i) => <div key={i}>{s}</div>)}
                     </div>
                 </div>
            </div>
        </div>
    </div>
);

export const JournalResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full bg-[#fcfcf0] text-slate-700 font-serif p-10 break-words relative overflow-hidden" style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #e5e5d0 31px, #e5e5d0 32px)', backgroundPositionY: '8px' }}>
        <div className="absolute left-10 top-0 bottom-0 w-0.5 bg-red-400"></div>
        <div className="absolute left-11 top-0 bottom-0 w-0.5 bg-red-400"></div>
        
        <div className="pl-16 relative z-10 pt-4">
            <header className="mb-12 break-inside-avoid">
                <h1 className="text-5xl font-black text-slate-800 tracking-tight italic mb-2">{data.personalInfo.fullName}</h1>
                <p className="text-xl font-bold bg-yellow-200 inline-block px-2 -ml-2 -rotate-1 mb-4">{data.personalInfo.title}</p>
                <div className="text-sm font-sans space-y-1 text-slate-500 font-medium">
                    <p>{data.personalInfo.email} • {data.personalInfo.phone}</p>
                    <p>{data.personalInfo.address}</p>
                </div>
            </header>

            {data.personalInfo.summary && (
                <div className="mb-12 text-lg italic text-slate-600 leading-[32px] break-inside-avoid">
                    {data.personalInfo.summary}
                </div>
            )}

            <div className="mb-12">
                <h2 className="text-2xl font-black uppercase tracking-wider mb-6 text-slate-900 border-b-2 border-slate-900 border-dashed pb-2 inline-block">Experience</h2>
                <div className="space-y-8">
                    {(data.experience || []).map((exp, i) => (
                        <div key={exp.id || i} className="break-inside-avoid">
                            <div className="bg-slate-800 text-white font-sans text-xs font-bold uppercase px-3 py-1 inline-block rounded-br-lg mb-2">
                                {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-1">{exp.position}</h3>
                            <p className="text-slate-500 font-sans font-bold text-sm mb-3 underline decoration-wavy decoration-slate-300">{exp.company}</p>
                            <ExperienceDescription exp={exp} className="leading-[32px] font-medium" />
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-8 break-inside-avoid">
                <div>
                    <h2 className="text-2xl font-black uppercase tracking-wider mb-6 text-slate-900 border-b-2 border-slate-900 border-dashed pb-2 inline-block">Education</h2>
                    {(data.education || []).map((edu, i) => (
                        <div key={edu.id || i} className="mb-4">
                            <h3 className="font-bold text-lg text-slate-900">{edu.degree}</h3>
                            <p className="font-medium">{edu.institution}</p>
                            <p className="font-sans text-xs font-bold text-slate-400 mt-1">{edu.year}</p>
                        </div>
                    ))}
                </div>
                <div>
                    <h2 className="text-2xl font-black uppercase tracking-wider mb-6 text-slate-900 border-b-2 border-slate-900 border-dashed pb-2 inline-block">Skills</h2>
                    <ul className="list-disc list-inside space-y-2 leading-[32px] font-medium">
                        {(data.skills || []).map((s,i) => <li key={i} className="marker:text-red-400">{s}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    </div>
);

export const SidebarDarkResume: React.FC<ResumeTemplateProps> = ({ data }) => (
    <div className="w-full min-h-full flex font-sans break-words bg-transparent text-gray-800 p-[8mm]">
        <div className="w-[35%] bg-[#363636] text-gray-200 p-8 pr-6 break-inside-avoid shadow-lg rounded-tl-lg rounded-bl-lg relative z-10 border-r border-[#363636] overflow-hidden">
            <h1 className="text-[32px] font-normal text-white uppercase tracking-widest mb-10 leading-[1.2]">
                {(data.personalInfo?.fullName || "").split(" ").map((name, i) => <div key={i}>{name}</div>)}
            </h1>

            <div className="mb-10">
                <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-widest border-b border-gray-500 pb-2 mb-4">Contact</h3>
                <div className="text-[11px] space-y-4 font-medium">
                    {data.personalInfo.phone && <div className="flex items-center gap-3"><span className="bg-gray-100 text-[#363636] p-1.5 rounded-full"><Phone size={12} fill="currentColor"/></span>{data.personalInfo.phone}</div>}
                    {data.personalInfo.email && <div className="flex items-center gap-3"><span className="bg-gray-100 text-[#363636] p-1.5 rounded-full"><Mail size={12} fill="currentColor"/></span><span className="truncate">{data.personalInfo.email}</span></div>}
                    {data.personalInfo.address && <div className="flex items-center gap-3"><span className="bg-gray-100 text-[#363636] p-1.5 rounded-full"><MapPin size={12} fill="currentColor"/></span>{data.personalInfo.address}</div>}
                </div>
            </div>

            <div>
                <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-widest border-b border-gray-500 pb-2 mb-4">Skills</h3>
                <ul className="text-[11px] space-y-1.5 list-disc list-outside ml-3 mt-2 font-medium marker:text-gray-400">
                    {(data.skills || []).map((s,i) => <li key={i} className="pl-1 leading-relaxed">{s}</li>)}
                </ul>
            </div>
        </div>

        <div className="w-[65%] p-10 pl-12 bg-white rounded-tr-lg rounded-br-lg shadow-sm">
            {data.personalInfo.summary && (
                <div className="mb-8 break-inside-avoid">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-[#555] border-b border-gray-400 pb-2 mb-4">Professional Summary</h3>
                    <p className="text-[11px] leading-[1.8] text-gray-800 font-medium">{data.personalInfo.summary}</p>
                </div>
            )}

            <div className="mb-8">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#555] border-b border-gray-400 pb-2 mb-4">Experience</h3>
                <div className="space-y-6">
                    {(data.experience || []).map((exp, i) => (
                        <div key={exp.id || i} className="break-inside-avoid">
                            <div className="text-[11px] text-gray-500 mb-1 font-medium">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</div>
                            <h4 className="font-bold text-[13px] text-gray-900 mb-0.5">{exp.position}</h4>
                            <div className="text-[12px] text-gray-700 mb-2 font-medium">{exp.company}</div>
                            <ExperienceDescription exp={exp} className="text-[11px] leading-[1.8] text-gray-800 font-medium" bulletClassName="list-disc list-outside ml-3 mt-1.5 space-y-1 marker:text-gray-600 [&>li]:pl-1" />
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#555] border-b border-gray-400 pb-2 mb-4">Education</h3>
                <div className="space-y-4">
                    {(data.education || []).map((edu, i) => (
                        <div key={edu.id || i} className="break-inside-avoid">
                            <div className="text-[11px] text-gray-500 mb-1 font-medium">{edu.year}</div>
                            <h4 className="font-bold text-[13px] text-gray-900 mb-0.5">{edu.degree}</h4>
                            <div className="text-[12px] text-gray-700 font-medium">{edu.institution}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);
