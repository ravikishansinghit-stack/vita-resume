
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from "lucide-react";
import EditableText from "../EditableText";

interface ModernTechTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const ModernTechTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'skills', 'experience', 'projects', 'education'],
    visibleSections
}: ModernTechTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-sans text-slate-800 ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header */}
            <header className="bg-slate-900 text-white p-8 no-break">
                <div className="flex justify-between items-start">
                    <div className="flex-1">
                        <h1 className="text-4xl font-bold tracking-tight mb-2">
                            <EditableText
                                value={personalInfo?.fullName || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                                placeholder="Your Name"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h1>
                        <h2 className="text-xl text-blue-400 font-medium mb-4">
                            <EditableText
                                value={personalInfo?.jobTitle || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                                placeholder="Job Title"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h2>
                        <div className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                            <EditableText
                                value={personalInfo?.summary || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                                multiline
                                isEditing={isEditing}
                                className="inline-block w-full"
                                placeholder="Professional summary..."
                            />
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-6 text-sm text-slate-300 border-t border-slate-700 pt-4">
                    {personalInfo?.email && (
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-blue-400" />
                            <EditableText
                                value={personalInfo.email}
                                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                isEditing={isEditing}
                                placeholder="Email"
                            />
                        </div>
                    )}
                    {personalInfo?.phone && (
                        <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-blue-400" />
                            <EditableText
                                value={personalInfo.phone}
                                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                isEditing={isEditing}
                                placeholder="Phone"
                            />
                        </div>
                    )}
                    {personalInfo?.location && (
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-blue-400" />
                            <EditableText
                                value={personalInfo.location}
                                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                isEditing={isEditing}
                                placeholder="Location"
                            />
                        </div>
                    )}
                    {personalInfo?.linkedIn && (
                        <div className="flex items-center gap-2">
                            <Linkedin className="w-4 h-4 text-blue-400" />
                            <EditableText
                                value={personalInfo.linkedIn}
                                onSave={(value) => onUpdate?.('personalInfo', 'linkedIn', value)}
                                isEditing={isEditing}
                                placeholder="LinkedIn"
                            />
                        </div>
                    )}
                    {personalInfo?.portfolio && (
                        <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-blue-400" />
                            <EditableText
                                value={personalInfo.portfolio}
                                onSave={(value) => onUpdate?.('personalInfo', 'portfolio', value)}
                                isEditing={isEditing}
                                placeholder="Portfolio"
                            />
                        </div>
                    )}
                </div>
            </header>

            <div className="p-8 grid grid-cols-12 gap-8">
                {/* Main Content */}
                <div className="col-span-8 space-y-8">

                    {/* Experience */}
                    {(visibleSections?.experience !== false) && experience?.length > 0 && (
                        <section className="section-break">
                            <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider border-b-2 border-blue-500 pb-2 mb-4 inline-block">
                                Experience
                            </h3>
                            <div className="space-y-6">
                                {experience.map((exp: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h4 className="font-bold text-lg text-slate-800">
                                                <EditableText
                                                    value={exp.jobTitle || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Job Title"
                                                />
                                            </h4>
                                            <span className="text-sm font-medium text-slate-500 whitespace-nowrap">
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
                                        <div className="text-blue-600 font-medium mb-2">
                                            <EditableText
                                                value={exp.company || ''}
                                                onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Company"
                                            />
                                        </div>
                                        <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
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
                            <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider border-b-2 border-blue-500 pb-2 mb-4 inline-block">
                                Projects
                            </h3>
                            <div className="space-y-6">
                                {projects.map((project: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <h4 className="font-bold text-lg text-slate-800 mb-1">
                                            <EditableText
                                                value={project.name || ''}
                                                onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Project Name"
                                            />
                                        </h4>
                                        <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line mb-2">
                                            <EditableText
                                                value={project.description || ''}
                                                onSave={(value) => onUpdate?.('projects', 'description', value, index)}
                                                multiline
                                                isEditing={isEditing}
                                                className="w-full"
                                                placeholder="Project description..."
                                            />
                                        </div>
                                        {project.technologies && (
                                            <div className="flex flex-wrap gap-2">
                                                {project.technologies.split(',').map((tech: string, i: number) => (
                                                    <span key={i} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded border border-slate-200">
                                                        {tech.trim()}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Sidebar */}
                <div className="col-span-4 space-y-8">

                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider border-b-2 border-blue-500 pb-2 mb-4 inline-block">
                                Skills
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill: string, index: number) => (
                                    <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full border border-blue-100">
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
                            <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider border-b-2 border-blue-500 pb-2 mb-4 inline-block">
                                Education
                            </h3>
                            <div className="space-y-4">
                                {education.map((edu: any, index: number) => (
                                    <div key={index}>
                                        <h4 className="font-bold text-slate-800">
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="School"
                                            />
                                        </h4>
                                        <div className="text-blue-600 text-sm font-medium mb-1">
                                            <EditableText
                                                value={edu.degree || ''}
                                                onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Degree"
                                            />
                                        </div>
                                        <div className="text-slate-500 text-sm">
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
                            <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider border-b-2 border-blue-500 pb-2 mb-4 inline-block">
                                Languages
                            </h3>
                            <div className="space-y-2">
                                {languages.map((lang: any, index: number) => (
                                    <div key={index} className="flex justify-between items-center text-sm">
                                        <span className="font-medium text-slate-800">
                                            <EditableText
                                                value={lang.language || ''}
                                                onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Language"
                                            />
                                        </span>
                                        <span className="text-slate-500">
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

                    {/* Certifications */}
                    {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wider border-b-2 border-blue-500 pb-2 mb-4 inline-block">
                                Certifications
                            </h3>
                            <div className="space-y-3">
                                {certifications.map((cert: any, index: number) => (
                                    <div key={index} className="text-sm">
                                        <div className="font-bold text-slate-800">
                                            <EditableText
                                                value={cert.name || ''}
                                                onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Certificate"
                                            />
                                        </div>
                                        <div className="text-slate-500">
                                            <EditableText
                                                value={cert.issuer || ''}
                                                onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Issuer"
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

export default ModernTechTemplate;
