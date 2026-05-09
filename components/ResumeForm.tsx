import React, { useState } from 'react';
import { ResumeData, Experience, Education } from '../types';
import { Input, TextArea } from './ui/Input';
import { Plus, Trash2, Upload, X, Briefcase, GraduationCap, User, Wand2, Loader2, Sparkles } from 'lucide-react';
import { parseResumeFromPdf } from '../utils/resumeParser';
import { enhanceResumeWithAI } from '../utils/ai';

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export const ResumeForm: React.FC<ResumeFormProps> = ({ data, onChange }) => {
  const [isParsing, setIsParsing] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);

  const updatePersonalInfo = (field: keyof ResumeData['personalInfo'], value: string) => {
    onChange({ ...data, personalInfo: { ...data.personalInfo, [field]: value } });
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updatePersonalInfo('avatar', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.type !== 'application/pdf') {
          alert('Please upload a PDF file.');
          return;
      }

      setIsParsing(true);
      try {
          const parsedData = await parseResumeFromPdf(file);
          
          // Merge parsed data with existing data safely
          const newData = { ...data };
          if (parsedData.personalInfo) {
              newData.personalInfo = { ...newData.personalInfo, ...parsedData.personalInfo };
          }
          if (parsedData.skills && parsedData.skills.length > 0) {
              newData.skills = parsedData.skills;
          }
          if (parsedData.experience && parsedData.experience.length > 0) {
              newData.experience = parsedData.experience;
          }
          if (parsedData.education && parsedData.education.length > 0) {
              newData.education = parsedData.education;
          }

          onChange(newData);
          alert('Resume data extracted successfully! Please review the details.');
      } catch (error: any) {
          console.error("Resume parsing error:", error);
          alert(`Failed to parse PDF: ${error.message || 'Unknown error'}`);
      } finally {
          setIsParsing(false);
          // Reset file input
          e.target.value = '';
      }
  };

  // --- Experience Logic ---
  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    onChange({ ...data, experience: [newExp, ...data.experience] }); // Add to top
  };

  const removeExperience = (index: number) => {
    const newExp = data.experience.filter((_, i) => i !== index);
    onChange({ ...data, experience: newExp });
  };

  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    const newExp = [...data.experience];
    newExp[index] = { ...newExp[index], [field]: value };
    onChange({ ...data, experience: newExp });
  };

  // --- Education Logic ---
  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      year: ''
    };
    onChange({ ...data, education: [newEdu, ...data.education] });
  };

  const removeEducation = (index: number) => {
    const newEdu = data.education.filter((_, i) => i !== index);
    onChange({ ...data, education: newEdu });
  };

  const updateEducation = (index: number, field: keyof Education, value: any) => {
    const newEdu = [...data.education];
    newEdu[index] = { ...newEdu[index], [field]: value };
    onChange({ ...data, education: newEdu });
  };

  // --- Skills Logic ---
  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      // Split by comma
      const val = e.target.value;
      const skillsArray = val.split(',').map(s => s.trim()).filter(s => s !== '');
      onChange({ ...data, skills: skillsArray });
  };

  const handleEnhance = async () => {
      setIsEnhancing(true);
      try {
          const enhancedData = await enhanceResumeWithAI(data);
          onChange(enhancedData);
          alert('Resume enhanced successfully! Please review the changes.');
      } catch (error: any) {
          alert(error.message || 'Failed to enhance resume.');
      } finally {
          setIsEnhancing(false);
      }
  };

  return (
    <div className="space-y-8 pb-10">
      
      {/* Smart Actions Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-100">
              <div className="mb-4">
                  <h3 className="font-bold text-blue-900 flex items-center gap-2">
                      <Wand2 size={18} /> Auto-Fill from Resume
                  </h3>
                  <p className="text-sm text-blue-700 mt-1">Extract data from an existing PDF.</p>
              </div>
              <label className={`w-full cursor-pointer bg-white text-blue-600 font-semibold py-2 px-4 border border-blue-200 rounded-lg shadow-sm hover:bg-blue-50 transition-all flex justify-center items-center gap-2 ${isParsing ? 'opacity-70 pointer-events-none' : ''}`}>
                  {isParsing ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
                  <span>{isParsing ? 'Extracting...' : 'Upload PDF'}</span>
                  <input type="file" accept="application/pdf" className="hidden" onChange={handleResumeUpload} disabled={isParsing} />
              </label>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-fuchsia-50 p-6 rounded-lg border border-purple-100">
              <div className="mb-4">
                  <h3 className="font-bold text-purple-900 flex items-center gap-2">
                      <Sparkles size={18} /> Enhance with AI
                  </h3>
                  <p className="text-sm text-purple-700 mt-1">Rewrite summary and experience for impact.</p>
              </div>
              <button 
                  onClick={handleEnhance}
                  disabled={isEnhancing}
                  className={`w-full bg-white text-purple-600 font-semibold py-2 px-4 border border-purple-200 rounded-lg shadow-sm hover:bg-purple-50 transition-all flex justify-center items-center gap-2 ${isEnhancing ? 'opacity-70 pointer-events-none' : ''}`}
              >
                  {isEnhancing ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                  <span>{isEnhancing ? 'Enhancing...' : 'Enhance Resume'}</span>
              </button>
          </div>
      </div>

      {/* Personal Info */}
      <section className="space-y-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 border-b pb-2 mb-4">
            <User className="text-purple-600" size={20} />
            <h3 className="text-lg font-bold text-gray-800">Personal Information</h3>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6">
            <div className="shrink-0">
                 <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center overflow-hidden bg-gray-50 relative group">
                    {data.personalInfo.avatar ? (
                        <>
                         <img src={data.personalInfo.avatar} alt="Avatar" className="w-full h-full object-cover" />
                         <button 
                            onClick={() => updatePersonalInfo('avatar', '')}
                            className="absolute inset-0 bg-black/50 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <X size={20} />
                        </button>
                        </>
                    ) : (
                        <div className="text-center p-2">
                             <Upload size={20} className="mx-auto text-gray-400 mb-1" />
                             <span className="text-[10px] text-gray-400">Photo</span>
                        </div>
                    )}
                     <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleAvatarUpload} 
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        title="Upload Photo"
                    />
                 </div>
            </div>
            <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Full Name" value={data.personalInfo.fullName} onChange={(e) => updatePersonalInfo('fullName', e.target.value)} />
                <Input label="Job Title" value={data.personalInfo.title} onChange={(e) => updatePersonalInfo('title', e.target.value)} />
                <Input label="Email" value={data.personalInfo.email} onChange={(e) => updatePersonalInfo('email', e.target.value)} />
                <Input label="Phone" value={data.personalInfo.phone} onChange={(e) => updatePersonalInfo('phone', e.target.value)} />
                <Input label="Address (City, Country)" value={data.personalInfo.address} onChange={(e) => updatePersonalInfo('address', e.target.value)} />
                <Input label="Website / Portfolio" value={data.personalInfo.website || ''} onChange={(e) => updatePersonalInfo('website', e.target.value)} />
            </div>
        </div>
        <div>
            <TextArea 
                label="Professional Summary" 
                value={data.personalInfo.summary} 
                onChange={(e) => updatePersonalInfo('summary', e.target.value)} 
                rows={4}
            />
        </div>
      </section>

      {/* Experience */}
      <section className="space-y-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex justify-between items-center border-b pb-2 mb-4">
            <div className="flex items-center gap-2">
                <Briefcase className="text-blue-600" size={20} />
                <h3 className="text-lg font-bold text-gray-800">Experience</h3>
            </div>
            <button onClick={addExperience} className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
                <Plus size={16} /> Add Position
            </button>
        </div>

        <div className="space-y-6">
            {(data.experience || []).map((exp, index) => (
                <div key={exp.id || `exp-${index}`} className="p-4 bg-gray-50 rounded-lg border border-gray-100 relative group">
                     <button 
                        onClick={() => removeExperience(index)}
                        className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                        title="Remove Position"
                    >
                        <Trash2 size={16} />
                    </button>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3 pr-8">
                        <Input label="Company" value={exp.company} onChange={(e) => updateExperience(index, 'company', e.target.value)} />
                        <Input label="Position" value={exp.position} onChange={(e) => updateExperience(index, 'position', e.target.value)} />
                        <div className="flex gap-2">
                            <Input label="Start Date" type="month" value={exp.startDate} onChange={(e) => updateExperience(index, 'startDate', e.target.value)} />
                            <div className="flex-1">
                                <Input 
                                    label="End Date" 
                                    type="month" 
                                    value={exp.endDate} 
                                    disabled={exp.current}
                                    onChange={(e) => updateExperience(index, 'endDate', e.target.value)} 
                                />
                                <div className="mt-2 flex items-center gap-2">
                                    <input 
                                        type="checkbox" 
                                        id={`curr-${exp.id}`}
                                        checked={exp.current}
                                        onChange={(e) => updateExperience(index, 'current', e.target.checked)}
                                        className="rounded text-blue-600 focus:ring-blue-500"
                                    />
                                    <label htmlFor={`curr-${exp.id}`} className="text-xs text-gray-600">I currently work here</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <TextArea 
                        label="Description / Achievements" 
                        value={exp.description} 
                        onChange={(e) => updateExperience(index, 'description', e.target.value)} 
                    />
                    <div className="mt-2 flex items-center gap-2">
                        <input 
                            type="checkbox" 
                            id={`bullets-${exp.id}`}
                            checked={exp.useBullets || false}
                            onChange={(e) => updateExperience(index, 'useBullets', e.target.checked)}
                            className="rounded text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor={`bullets-${exp.id}`} className="text-sm text-gray-600">Format description as bullet points</label>
                    </div>
                </div>
            ))}
            {data.experience.length === 0 && (
                <div className="text-center py-8 text-gray-400 text-sm italic">
                    No experience added yet. Upload your resume to auto-fill.
                </div>
            )}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex justify-between items-center border-b pb-2 mb-4">
            <div className="flex items-center gap-2">
                <GraduationCap className="text-green-600" size={20} />
                <h3 className="text-lg font-bold text-gray-800">Education</h3>
            </div>
            <button onClick={addEducation} className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
                <Plus size={16} /> Add Education
            </button>
        </div>

        <div className="space-y-4">
             {(data.education || []).map((edu, index) => (
                <div key={edu.id || `edu-${index}`} className="p-4 bg-gray-50 rounded-lg border border-gray-100 relative">
                     <button 
                        onClick={() => removeEducation(index)}
                        className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                        title="Remove"
                    >
                        <Trash2 size={16} />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
                         <Input label="Institution" value={edu.institution} onChange={(e) => updateEducation(index, 'institution', e.target.value)} />
                         <Input label="Degree" value={edu.degree} onChange={(e) => updateEducation(index, 'degree', e.target.value)} />
                         <Input label="Year" value={edu.year} onChange={(e) => updateEducation(index, 'year', e.target.value)} />
                    </div>
                </div>
             ))}
        </div>
      </section>

       {/* Skills */}
       <section className="space-y-4 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Skills</h3>
            <Input 
                label="Skills (Comma separated)" 
                placeholder="e.g. Photoshop, Leadership, Project Management"
                value={data.skills.join(', ')} 
                onChange={handleSkillsChange}
            />
            <div className="flex flex-wrap gap-2 mt-2">
                {(data.skills || []).map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md border border-gray-200">
                        {skill}
                    </span>
                ))}
            </div>
       </section>
    </div>
  );
};
