import { GoogleGenAI, Type, Schema } from '@google/genai';
import { ResumeData } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const enhanceResumeWithAI = async (resumeData: ResumeData): Promise<ResumeData> => {
    try {
        // Strip avatar to save tokens and prevent large payload issues
        const { personalInfo, ...rest } = resumeData;
        const { avatar, ...personalInfoWithoutAvatar } = personalInfo;
        const resumeToEnhance = {
            ...rest,
            personalInfo: personalInfoWithoutAvatar
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `You are an expert resume writer. I will provide you with JSON representing a user's resume.
Your task is to enhance the textual descriptions in the resume to make them more professional, impactful, and appealing. 
- Rewrite the professional summary to be compelling.
- Rewrite the experience descriptions into strong bullet points using action verbs and measurable results where possible. Ensure 'useBullets' is set to true. Provide the description as a single string with each bullet separated by a newline character (\\n) and prefixed with a '•' or '-'.
- Fix any grammar, spelling, or phrasing issues in the descriptions, jobs, and titles.
- Do NOT make up new facts, companies, or timeline dates. Only enhance the existing information.
- Return the enhanced data using the provided JSON schema. Ensure every field matches the original structure except the rewritten parts.

Here is the resume data:
${JSON.stringify(resumeToEnhance, null, 2)}`,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        personalInfo: {
                            type: Type.OBJECT,
                            properties: {
                                fullName: { type: Type.STRING },
                                email: { type: Type.STRING },
                                phone: { type: Type.STRING },
                                address: { type: Type.STRING },
                                title: { type: Type.STRING },
                                website: { type: Type.STRING },
                                summary: { type: Type.STRING }
                            },
                        },
                        experience: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    id: { type: Type.STRING },
                                    company: { type: Type.STRING },
                                    position: { type: Type.STRING },
                                    startDate: { type: Type.STRING },
                                    endDate: { type: Type.STRING },
                                    current: { type: Type.BOOLEAN },
                                    description: { type: Type.STRING },
                                    useBullets: { type: Type.BOOLEAN }
                                }
                            }
                        },
                        education: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    id: { type: Type.STRING },
                                    institution: { type: Type.STRING },
                                    degree: { type: Type.STRING },
                                    year: { type: Type.STRING }
                                }
                            }
                        },
                        skills: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        }
                    }
                }
            }
        });

        if (response.text) {
            const parsedData = JSON.parse(response.text) as Partial<ResumeData>;
            
            const enhancedData: ResumeData = {
                ...resumeData,
                personalInfo: {
                    ...resumeData.personalInfo,
                    ...(parsedData.personalInfo || {}),
                    avatar: avatar // Restore avatar
                },
                experience: (parsedData.experience || resumeData.experience || []).map((exp, i) => ({ ...exp, id: exp.id || resumeData.experience?.[i]?.id || crypto.randomUUID() })),
                education: (parsedData.education || resumeData.education || []).map((edu, i) => ({ ...edu, id: edu.id || resumeData.education?.[i]?.id || crypto.randomUUID() })),
                skills: parsedData.skills || resumeData.skills || [],
            };
            return enhancedData;
        }
        return resumeData;
    } catch (error) {
        console.error('Failed to enhance resume with AI:', error);
        throw new Error('Failed to enhance resume. Please try again.');
    }
};
