
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface CorporateClassicTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const CorporateClassicTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'experience', 'education', 'skills', 'projects'],
    visibleSections
}: CorporateClassicTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-serif text-black ${isPDFMode ? 'tight-spacing' : ''}`}>

            {/* Header */}
            <header className="text-center border-b-2 border-black pb-4 mb-6 no-break pt-8 px-8">
                <h1 className="text-3xl font-bold uppercase tracking-wider mb-2">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Your Name"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h1>

                <div className="flex flex-wrap justify-center gap-4 text-sm mb-2">
                    {personalInfo?.location && (
                        <span>
                            <EditableText
                                value={personalInfo.location}
                                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                isEditing={isEditing}
                                placeholder="Location"
                            />
                        </span>
                    )}
                    {personalInfo?.phone && (
                        <span>
                            | <EditableText
                                value={personalInfo.phone}
                                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                isEditing={isEditing}
                                placeholder="Phone"
                            />
                        </span>
                    )}
                    {personalInfo?.email && (
                        <span>
                            | <EditableText
                                value={personalInfo.email}
                                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                isEditing={isEditing}
                                placeholder="Email"
                            />
                        </span>
                    )}
                    {personalInfo?.linkedIn && (
                        <span>
                            | <EditableText
                                value={personalInfo.linkedIn}
                                onSave={(value) => onUpdate?.('personalInfo', 'linkedIn', value)}
                                isEditing={isEditing}
                                placeholder="LinkedIn"
                            />
                        </span>
                    )}
                </div>
            </header>

            <div className="px-8 pb-8">

                {/* Summary */}
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-6 no-break">
                        <h3 className="text-sm font-bold uppercase border-b border-black mb-3">
                            Professional Summary
                        </h3>
                        <div className="text-justify leading-snug">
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
                    <section className="mb-6 section-break">
                        <h3 className="text-sm font-bold uppercase border-b border-black mb-4">
                            Professional Experience
                        </h3>
                        <div className="space-y-5">
                            {experience.map((exp: any, index: number) => (
                                <div key={index} className="allow-break">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-lg">
                                            <EditableText
                                                value={exp.company || ''}
                                                onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Company"
                                            />
                                        </h4>
                                        <span className="text-sm font-medium">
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
                                    <div className="italic font-medium mb-2">
                                        <EditableText
                                            value={exp.jobTitle || ''}
                                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Job Title"
                                        />
                                    </div>
                                    <div className="leading-snug whitespace-pre-line pl-4">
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

                {/* Education */}
                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section className="mb-6 no-break">
                        <h3 className="text-sm font-bold uppercase border-b border-black mb-4">
                            Education
                        </h3>
                        <div className="space-y-3">
                            {education.map((edu: any, index: number) => (
                                <div key={index} className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold">
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="School"
                                            />
                                        </h4>
                                        <div className="italic">
                                            <EditableText
                                                value={edu.degree || ''}
                                                onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Degree"
                                            />
                                        </div>
                                    </div>
                                    <div className="text-sm">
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
                    <section className="mb-6 no-break">
                        <h3 className="text-sm font-bold uppercase border-b border-black mb-3">
                            Skills
                        </h3>
                        <div className="text-sm leading-relaxed">
                            <span className="font-bold">Core Competencies: </span>
                            {skills.map((skill: string, index: number) => (
                                <span key={index}>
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
                                    {index < skills.length - 1 ? ', ' : ''}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects */}
                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mb-6 section-break">
                        <h3 className="text-sm font-bold uppercase border-b border-black mb-4">
                            Key Projects
                        </h3>
                        <div className="space-y-4">
                            {projects.map((project: any, index: number) => (
                                <div key={index} className="allow-break">
                                    <h4 className="font-bold mb-1">
                                        <EditableText
                                            value={project.name || ''}
                                            onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Project Name"
                                        />
                                    </h4>
                                    <div className="leading-snug whitespace-pre-line pl-4">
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
    );
};

export default CorporateClassicTemplate;
