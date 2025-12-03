
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface SimpleEntryTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const SimpleEntryTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['education', 'skills', 'projects', 'experience', 'summary'],
    visibleSections
}: SimpleEntryTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-sans text-gray-700 ${isPDFMode ? 'tight-spacing' : ''}`}>

            {/* Header */}
            <header className="border-b border-gray-200 p-8 no-break">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Your Name"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h1>
                <div className="text-lg text-gray-500 mb-4">
                    <EditableText
                        value={personalInfo?.jobTitle || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                        placeholder="Target Role / Student"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    {personalInfo?.email && (
                        <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            <EditableText
                                value={personalInfo.email}
                                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                isEditing={isEditing}
                                placeholder="Email"
                            />
                        </span>
                    )}
                    {personalInfo?.phone && (
                        <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            <EditableText
                                value={personalInfo.phone}
                                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                isEditing={isEditing}
                                placeholder="Phone"
                            />
                        </span>
                    )}
                    {personalInfo?.location && (
                        <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <EditableText
                                value={personalInfo.location}
                                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                isEditing={isEditing}
                                placeholder="Location"
                            />
                        </span>
                    )}
                    {personalInfo?.linkedIn && (
                        <span className="flex items-center gap-1">
                            <Linkedin className="w-3 h-3" />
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

            <div className="p-8 space-y-8">

                {/* Education (Prioritized for Entry Level) */}
                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section className="no-break">
                        <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">
                            Education
                        </h3>
                        <div className="space-y-4">
                            {education.map((edu: any, index: number) => (
                                <div key={index}>
                                    <div className="flex justify-between items-baseline">
                                        <h4 className="font-bold text-gray-800">
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="School"
                                            />
                                        </h4>
                                        <span className="text-sm text-gray-500">
                                            <EditableText
                                                value={edu.graduationDate || ''}
                                                onSave={(value) => onUpdate?.('education', 'graduationDate', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Year"
                                            />
                                        </span>
                                    </div>
                                    <div className="text-gray-600">
                                        <EditableText
                                            value={edu.degree || ''}
                                            onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Degree"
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
                        <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">
                            Skills
                        </h3>
                        <div className="flex flex-wrap gap-x-8 gap-y-2">
                            {skills.map((skill: string, index: number) => (
                                <span key={index} className="list-item list-inside marker:text-gray-400">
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
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects */}
                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="section-break">
                        <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">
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
                                    <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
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

                {/* Experience */}
                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="section-break">
                        <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">
                            Experience
                        </h3>
                        <div className="space-y-5">
                            {experience.map((exp: any, index: number) => (
                                <div key={index} className="allow-break">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-gray-800">
                                            <EditableText
                                                value={exp.jobTitle || ''}
                                                onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Job Title"
                                            />
                                        </h4>
                                        <span className="text-sm text-gray-500">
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
                                    <div className="text-gray-600 font-medium mb-2">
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

                {/* Summary (Optional for Entry Level) */}
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="no-break">
                        <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">
                            About
                        </h3>
                        <div className="text-gray-600 leading-relaxed text-sm">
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

            </div>
        </div>
    );
};

export default SimpleEntryTemplate;
