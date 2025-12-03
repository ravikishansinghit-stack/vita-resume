
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface CleanProfessionalTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const CleanProfessionalTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'experience', 'education', 'skills', 'projects'],
    visibleSections
}: CleanProfessionalTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-serif text-gray-800 ${isPDFMode ? 'tight-spacing' : ''}`}>
            <div className="grid grid-cols-12 min-h-[297mm]">

                {/* Sidebar */}
                <div className="col-span-4 bg-gray-100 p-8 border-r border-gray-200">
                    {/* Contact Info */}
                    <div className="mb-8 space-y-3 text-sm">
                        {personalInfo?.email && (
                            <div className="flex items-center gap-2 break-all">
                                <Mail className="w-4 h-4 text-gray-600 flex-shrink-0" />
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
                                <Phone className="w-4 h-4 text-gray-600 flex-shrink-0" />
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
                                <MapPin className="w-4 h-4 text-gray-600 flex-shrink-0" />
                                <EditableText
                                    value={personalInfo.location}
                                    onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                    isEditing={isEditing}
                                    placeholder="Location"
                                />
                            </div>
                        )}
                        {personalInfo?.linkedIn && (
                            <div className="flex items-center gap-2 break-all">
                                <Linkedin className="w-4 h-4 text-gray-600 flex-shrink-0" />
                                <EditableText
                                    value={personalInfo.linkedIn}
                                    onSave={(value) => onUpdate?.('personalInfo', 'linkedIn', value)}
                                    isEditing={isEditing}
                                    placeholder="LinkedIn"
                                />
                            </div>
                        )}
                        {personalInfo?.portfolio && (
                            <div className="flex items-center gap-2 break-all">
                                <Globe className="w-4 h-4 text-gray-600 flex-shrink-0" />
                                <EditableText
                                    value={personalInfo.portfolio}
                                    onSave={(value) => onUpdate?.('personalInfo', 'portfolio', value)}
                                    isEditing={isEditing}
                                    placeholder="Portfolio"
                                />
                            </div>
                        )}
                    </div>

                    {/* Education */}
                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section className="mb-8 no-break">
                            <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-4">
                                Education
                            </h3>
                            <div className="space-y-4">
                                {education.map((edu: any, index: number) => (
                                    <div key={index}>
                                        <h4 className="font-bold text-gray-800">
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="School"
                                            />
                                        </h4>
                                        <div className="text-gray-600 text-sm italic mb-1">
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

                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="mb-8 no-break">
                            <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-4">
                                Skills
                            </h3>
                            <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                                {skills.map((skill: string, index: number) => (
                                    <li key={index}>
                                        <EditableText
                                            value={skill}
                                            onSave={(value) => {
                                                const updatedSkills = [...skills];
                                                updatedSkills[index] = value;
                                                onUpdate?.('skills', '', updatedSkills.join(','));
                                            }}
                                            isEditing={isEditing}
                                            placeholder="Skill"
                                            className="inline-block"
                                        />
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* Languages */}
                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section className="mb-8 no-break">
                            <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-1 mb-4">
                                Languages
                            </h3>
                            <div className="space-y-2 text-sm">
                                {languages.map((lang: any, index: number) => (
                                    <div key={index}>
                                        <span className="font-semibold block">
                                            <EditableText
                                                value={lang.language || ''}
                                                onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Language"
                                            />
                                        </span>
                                        <span className="text-gray-500 text-xs">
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

                {/* Main Content */}
                <div className="col-span-8 p-8">
                    {/* Header */}
                    <header className="mb-8 border-b-2 border-gray-800 pb-6 no-break">
                        <h1 className="text-4xl font-bold text-gray-900 mb-2 uppercase tracking-tight">
                            <EditableText
                                value={personalInfo?.fullName || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                                placeholder="Your Name"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h1>
                        <h2 className="text-xl text-gray-600 font-medium italic">
                            <EditableText
                                value={personalInfo?.jobTitle || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                                placeholder="Job Title"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h2>
                    </header>

                    {/* Summary */}
                    {personalInfo?.summary && (visibleSections?.summary !== false) && (
                        <section className="mb-8 no-break">
                            <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-3">
                                Profile
                            </h3>
                            <div className="text-gray-700 leading-relaxed text-sm text-justify">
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
                        <section className="mb-8 section-break">
                            <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-4">
                                Experience
                            </h3>
                            <div className="space-y-6">
                                {experience.map((exp: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h4 className="font-bold text-lg text-gray-800">
                                                <EditableText
                                                    value={exp.company || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Company"
                                                />
                                            </h4>
                                            <span className="text-sm font-medium text-gray-500 italic">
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
                                        <div className="text-gray-700 font-medium mb-2 italic">
                                            <EditableText
                                                value={exp.jobTitle || ''}
                                                onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Job Title"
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

                    {/* Projects */}
                    {(visibleSections?.projects !== false) && projects?.length > 0 && (
                        <section className="mb-8 section-break">
                            <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-4">
                                Projects
                            </h3>
                            <div className="space-y-5">
                                {projects.map((project: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <h4 className="font-bold text-gray-800 mb-1">
                                            <EditableText
                                                value={project.name || ''}
                                                onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Project Name"
                                            />
                                        </h4>
                                        <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line mb-2">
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

export default CleanProfessionalTemplate;
