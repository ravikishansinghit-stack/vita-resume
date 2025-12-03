
import { Mail, Phone, MapPin, Globe, Linkedin, ExternalLink } from "lucide-react";
import EditableText from "../EditableText";

interface PortfolioFocusTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const PortfolioFocusTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['projects', 'skills', 'experience', 'education', 'summary'],
    visibleSections
}: PortfolioFocusTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-sans text-gray-800 ${isPDFMode ? 'tight-spacing' : ''}`}>

            {/* Header */}
            <header className="bg-indigo-50 p-10 no-break">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-5xl font-bold text-indigo-900 mb-2">
                            <EditableText
                                value={personalInfo?.fullName || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                                placeholder="Your Name"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h1>
                        <h2 className="text-2xl text-indigo-600 font-medium mb-6">
                            <EditableText
                                value={personalInfo?.jobTitle || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                                placeholder="Job Title"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h2>
                    </div>

                    <div className="text-right space-y-2 text-sm text-gray-600">
                        {personalInfo?.email && (
                            <div className="flex items-center justify-end gap-2">
                                <EditableText
                                    value={personalInfo.email}
                                    onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                    isEditing={isEditing}
                                    placeholder="Email"
                                />
                                <Mail className="w-4 h-4 text-indigo-400" />
                            </div>
                        )}
                        {personalInfo?.phone && (
                            <div className="flex items-center justify-end gap-2">
                                <EditableText
                                    value={personalInfo.phone}
                                    onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                    isEditing={isEditing}
                                    placeholder="Phone"
                                />
                                <Phone className="w-4 h-4 text-indigo-400" />
                            </div>
                        )}
                        {personalInfo?.portfolio && (
                            <div className="flex items-center justify-end gap-2 font-bold text-indigo-600">
                                <EditableText
                                    value={personalInfo.portfolio}
                                    onSave={(value) => onUpdate?.('personalInfo', 'portfolio', value)}
                                    isEditing={isEditing}
                                    placeholder="Portfolio URL"
                                />
                                <Globe className="w-4 h-4" />
                            </div>
                        )}
                    </div>
                </div>

                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <div className="mt-6 text-gray-600 leading-relaxed max-w-3xl">
                        <EditableText
                            value={personalInfo.summary}
                            onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                            multiline
                            isEditing={isEditing}
                            className="inline-block w-full"
                            placeholder="Professional summary..."
                        />
                    </div>
                )}
            </header>

            <div className="p-10">

                {/* Projects (Highlighted) */}
                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mb-12 section-break">
                        <h3 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-2">
                            <span className="w-8 h-1 bg-indigo-500 rounded-full"></span>
                            Featured Projects
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {projects.map((project: any, index: number) => (
                                <div key={index} className="allow-break bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow hover:border-indigo-200">
                                    <div className="flex justify-between items-start mb-3">
                                        <h4 className="font-bold text-xl text-gray-900">
                                            <EditableText
                                                value={project.name || ''}
                                                onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Project Name"
                                            />
                                        </h4>
                                        <ExternalLink className="w-5 h-5 text-gray-400" />
                                    </div>
                                    <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line mb-4 h-auto">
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
                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {project.technologies.split(',').map((tech: string, i: number) => (
                                                <span key={i} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded">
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

                <div className="grid grid-cols-12 gap-10">

                    {/* Main Column */}
                    <div className="col-span-8 space-y-10">
                        {/* Experience */}
                        {(visibleSections?.experience !== false) && experience?.length > 0 && (
                            <section className="section-break">
                                <h3 className="text-xl font-bold text-indigo-900 mb-6 flex items-center gap-2">
                                    <span className="w-8 h-1 bg-indigo-500 rounded-full"></span>
                                    Work Experience
                                </h3>
                                <div className="space-y-8 border-l-2 border-indigo-100 pl-6 ml-2">
                                    {experience.map((exp: any, index: number) => (
                                        <div key={index} className="allow-break relative">
                                            <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-indigo-500 border-2 border-white"></div>
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h4 className="font-bold text-lg text-gray-900">
                                                    <EditableText
                                                        value={exp.jobTitle || ''}
                                                        onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                        isEditing={isEditing}
                                                        placeholder="Job Title"
                                                    />
                                                </h4>
                                                <span className="text-sm font-medium text-gray-500">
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
                                            <div className="text-indigo-600 font-medium mb-2">
                                                <EditableText
                                                    value={exp.company || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Company"
                                                />
                                            </div>
                                            <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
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
                    </div>

                    {/* Sidebar Column */}
                    <div className="col-span-4 space-y-10">

                        {/* Skills */}
                        {(visibleSections?.skills !== false) && skills?.length > 0 && (
                            <section className="no-break">
                                <h3 className="text-xl font-bold text-indigo-900 mb-6 flex items-center gap-2">
                                    <span className="w-8 h-1 bg-indigo-500 rounded-full"></span>
                                    Skills
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {skills.map((skill: string, index: number) => (
                                        <span key={index} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg">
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
                                <h3 className="text-xl font-bold text-indigo-900 mb-6 flex items-center gap-2">
                                    <span className="w-8 h-1 bg-indigo-500 rounded-full"></span>
                                    Education
                                </h3>
                                <div className="space-y-6">
                                    {education.map((edu: any, index: number) => (
                                        <div key={index}>
                                            <h4 className="font-bold text-gray-900">
                                                <EditableText
                                                    value={edu.school || ''}
                                                    onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="School"
                                                />
                                            </h4>
                                            <div className="text-indigo-600 text-sm font-medium mb-1">
                                                <EditableText
                                                    value={edu.degree || ''}
                                                    onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Degree"
                                                />
                                            </div>
                                            <div className="text-gray-500 text-xs">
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
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PortfolioFocusTemplate;
