
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface VibrantCreativeTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const VibrantCreativeTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'skills', 'experience', 'projects', 'education'],
    visibleSections
}: VibrantCreativeTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-sans text-gray-800 ${isPDFMode ? 'tight-spacing' : ''}`}>

            {/* Header */}
            <header className="bg-teal-500 text-white p-10 no-break relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                    <h1 className="text-5xl font-black mb-2 tracking-tight">
                        <EditableText
                            value={personalInfo?.fullName || ''}
                            onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                            placeholder="Your Name"
                            isEditing={isEditing}
                            className="inline-block"
                        />
                    </h1>
                    <h2 className="text-2xl font-medium text-teal-100 mb-6">
                        <EditableText
                            value={personalInfo?.jobTitle || ''}
                            onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                            placeholder="Job Title"
                            isEditing={isEditing}
                            className="inline-block"
                        />
                    </h2>

                    <div className="flex flex-wrap gap-6 text-sm font-medium text-teal-50">
                        {personalInfo?.email && (
                            <div className="flex items-center gap-2 bg-teal-600/30 px-3 py-1 rounded-full backdrop-blur-sm">
                                <Mail className="w-4 h-4" />
                                <EditableText
                                    value={personalInfo.email}
                                    onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                    isEditing={isEditing}
                                    placeholder="Email"
                                />
                            </div>
                        )}
                        {personalInfo?.phone && (
                            <div className="flex items-center gap-2 bg-teal-600/30 px-3 py-1 rounded-full backdrop-blur-sm">
                                <Phone className="w-4 h-4" />
                                <EditableText
                                    value={personalInfo.phone}
                                    onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                    isEditing={isEditing}
                                    placeholder="Phone"
                                />
                            </div>
                        )}
                        {personalInfo?.location && (
                            <div className="flex items-center gap-2 bg-teal-600/30 px-3 py-1 rounded-full backdrop-blur-sm">
                                <MapPin className="w-4 h-4" />
                                <EditableText
                                    value={personalInfo.location}
                                    onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                    isEditing={isEditing}
                                    placeholder="Location"
                                />
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-8 p-10">

                {/* Left Column */}
                <div className="col-span-4 space-y-10">

                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-xl font-black text-teal-600 mb-4 border-b-4 border-teal-100 inline-block pb-1">
                                SKILLS
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill: string, index: number) => (
                                    <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-bold rounded-md">
                                        <EditableText
                                            value={skill}
                                            onSave={(value) => {
                                                const updatedSkills = [...skills];
                                                updatedSkills[index] = value;
                                                onUpdate?.('skills', '', updatedSkills.join(','));
                                            }}
                                            isEditing={isEditing}
                                            placeholder="Skill"
                                        />
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Education */}
                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-xl font-black text-teal-600 mb-4 border-b-4 border-teal-100 inline-block pb-1">
                                EDUCATION
                            </h3>
                            <div className="space-y-6">
                                {education.map((edu: any, index: number) => (
                                    <div key={index} className="bg-gray-50 p-4 rounded-lg border-l-4 border-teal-400">
                                        <h4 className="font-bold text-gray-900">
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="School"
                                            />
                                        </h4>
                                        <div className="text-teal-600 text-sm font-bold mb-1">
                                            <EditableText
                                                value={edu.degree || ''}
                                                onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Degree"
                                            />
                                        </div>
                                        <div className="text-gray-500 text-xs font-medium">
                                            <EditableText
                                                value={edu.graduationDate || ''}
                                                onSave={(value) => onUpdate?.('education', 'graduationDate', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Year"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Languages */}
                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-xl font-black text-teal-600 mb-4 border-b-4 border-teal-100 inline-block pb-1">
                                LANGUAGES
                            </h3>
                            <div className="space-y-2">
                                {languages.map((lang: any, index: number) => (
                                    <div key={index} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                                        <span className="font-bold text-gray-800 text-sm">
                                            <EditableText
                                                value={lang.language || ''}
                                                onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Language"
                                            />
                                        </span>
                                        <span className="text-teal-600 text-xs font-bold uppercase">
                                            <EditableText
                                                value={lang.proficiency || ''}
                                                onSave={(value) => onUpdate?.('languages', 'proficiency', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Level"
                                            />
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column */}
                <div className="col-span-8 space-y-10">

                    {/* Summary */}
                    {personalInfo?.summary && (visibleSections?.summary !== false) && (
                        <section className="no-break">
                            <h3 className="text-xl font-black text-teal-600 mb-4 border-b-4 border-teal-100 inline-block pb-1">
                                PROFILE
                            </h3>
                            <div className="text-gray-700 leading-relaxed font-medium">
                                <EditableText
                                    value={personalInfo.summary}
                                    onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                                    multiline
                                    isEditing={isEditing}
                                    className="inline-block w-full"
                                    placeholder="Professional summary..."
                                />
                            </div>
                        </section>
                    )}

                    {/* Experience */}
                    {(visibleSections?.experience !== false) && experience?.length > 0 && (
                        <section className="section-break">
                            <h3 className="text-xl font-black text-teal-600 mb-6 border-b-4 border-teal-100 inline-block pb-1">
                                EXPERIENCE
                            </h3>
                            <div className="space-y-8">
                                {experience.map((exp: any, index: number) => (
                                    <div key={index} className="allow-break group">
                                        <div className="flex justify-between items-baseline mb-2">
                                            <h4 className="font-bold text-xl text-gray-900 group-hover:text-teal-600 transition-colors">
                                                <EditableText
                                                    value={exp.jobTitle || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Job Title"
                                                />
                                            </h4>
                                            <span className="text-sm font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">
                                                <EditableText
                                                    value={exp.startDate || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'startDate', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Start"
                                                />
                                                {' - '}
                                                {exp.current ? 'Present' : (
                                                    <EditableText
                                                        value={exp.endDate || ''}
                                                        onSave={(value) => onUpdate?.('experience', 'endDate', value, index)}
                                                        isEditing={isEditing}
                                                        placeholder="End"
                                                    />
                                                )}
                                            </span>
                                        </div>
                                        <div className="text-teal-500 font-bold mb-3 uppercase tracking-wide text-sm">
                                            <EditableText
                                                value={exp.company || ''}
                                                onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Company"
                                            />
                                        </div>
                                        <div className="text-gray-600 leading-relaxed whitespace-pre-line border-l-2 border-gray-200 pl-4">
                                            <EditableText
                                                value={exp.description || ''}
                                                onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                                                multiline
                                                isEditing={isEditing}
                                                className="w-full"
                                                placeholder="Description..."
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Projects */}
                    {(visibleSections?.projects !== false) && projects?.length > 0 && (
                        <section className="section-break">
                            <h3 className="text-xl font-black text-teal-600 mb-6 border-b-4 border-teal-100 inline-block pb-1">
                                PROJECTS
                            </h3>
                            <div className="grid grid-cols-1 gap-6">
                                {projects.map((project: any, index: number) => (
                                    <div key={index} className="allow-break bg-gray-50 p-6 rounded-xl hover:shadow-md transition-shadow">
                                        <h4 className="font-bold text-lg text-gray-900 mb-2">
                                            <EditableText
                                                value={project.name || ''}
                                                onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Project Name"
                                            />
                                        </h4>
                                        <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line mb-3">
                                            <EditableText
                                                value={project.description || ''}
                                                onSave={(value) => onUpdate?.('projects', 'description', value, index)}
                                                multiline
                                                isEditing={isEditing}
                                                className="w-full"
                                                placeholder="Project description..."
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                </div>
            </div>
        </div>
    );
};

export default VibrantCreativeTemplate;
