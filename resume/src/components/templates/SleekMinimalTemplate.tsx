
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface SleekMinimalTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const SleekMinimalTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'experience', 'projects', 'education', 'skills'],
    visibleSections
}: SleekMinimalTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-sans text-slate-700 ${isPDFMode ? 'tight-spacing' : ''}`}>

            {/* Header */}
            <header className="text-center py-12 px-8 bg-slate-50 border-b border-slate-100 no-break">
                <h1 className="text-5xl font-light text-slate-900 mb-3 tracking-wide">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Your Name"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h1>
                <h2 className="text-xl text-slate-500 font-light uppercase tracking-widest mb-6">
                    <EditableText
                        value={personalInfo?.jobTitle || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                        placeholder="Job Title"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h2>

                <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
                    {personalInfo?.email && (
                        <span className="flex items-center gap-2">
                            <EditableText
                                value={personalInfo.email}
                                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                isEditing={isEditing}
                                placeholder="Email"
                            />
                        </span>
                    )}
                    {personalInfo?.phone && (
                        <span className="flex items-center gap-2">
                            <EditableText
                                value={personalInfo.phone}
                                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                isEditing={isEditing}
                                placeholder="Phone"
                            />
                        </span>
                    )}
                    {personalInfo?.location && (
                        <span className="flex items-center gap-2">
                            <EditableText
                                value={personalInfo.location}
                                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                isEditing={isEditing}
                                placeholder="Location"
                            />
                        </span>
                    )}
                    {personalInfo?.linkedIn && (
                        <span className="flex items-center gap-2">
                            <EditableText
                                value={personalInfo.linkedIn}
                                onSave={(value) => onUpdate?.('personalInfo', 'linkedIn', value)}
                                isEditing={isEditing}
                                placeholder="LinkedIn"
                            />
                        </span>
                    )}
                </div>
            </header>

            <div className="p-12 max-w-3xl mx-auto">

                {/* Summary */}
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-12 text-center no-break">
                        <div className="text-slate-600 leading-relaxed text-lg font-light">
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
                    <section className="mb-12 section-break">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8 text-center">
                            Experience
                        </h3>
                        <div className="space-y-10 border-l border-slate-200 pl-8 ml-4 relative">
                            {experience.map((exp: any, index: number) => (
                                <div key={index} className="allow-break relative">
                                    <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-white bg-slate-300"></div>
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                                        <h4 className="font-medium text-xl text-slate-900">
                                            <EditableText
                                                value={exp.jobTitle || ''}
                                                onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Job Title"
                                            />
                                        </h4>
                                        <span className="text-sm text-slate-400 font-light whitespace-nowrap">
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
                                    <div className="text-slate-500 font-medium mb-3">
                                        <EditableText
                                            value={exp.company || ''}
                                            onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Company"
                                        />
                                    </div>
                                    <div className="text-slate-600 leading-relaxed whitespace-pre-line">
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
                    <section className="mb-12 section-break">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8 text-center">
                            Projects
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {projects.map((project: any, index: number) => (
                                <div key={index} className="bg-slate-50 p-6 rounded-lg allow-break">
                                    <h4 className="font-bold text-lg text-slate-900 mb-2">
                                        <EditableText
                                            value={project.name || ''}
                                            onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Project Name"
                                        />
                                    </h4>
                                    <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line mb-3">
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Education */}
                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 text-center">
                                Education
                            </h3>
                            <div className="space-y-6 text-center">
                                {education.map((edu: any, index: number) => (
                                    <div key={index}>
                                        <h4 className="font-medium text-lg text-slate-900">
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="School"
                                            />
                                        </h4>
                                        <div className="text-slate-500 text-sm mb-1">
                                            <EditableText
                                                value={edu.degree || ''}
                                                onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Degree"
                                            />
                                        </div>
                                        <div className="text-slate-400 text-xs">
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

                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 text-center">
                                Skills
                            </h3>
                            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                                {skills.map((skill: string, index: number) => (
                                    <span key={index} className="text-slate-700 font-light">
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
                </div>

            </div>
        </div>
    );
};

export default SleekMinimalTemplate;
