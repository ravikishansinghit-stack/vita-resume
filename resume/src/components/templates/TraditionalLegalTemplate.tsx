
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface TraditionalLegalTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const TraditionalLegalTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['education', 'experience', 'projects', 'skills'],
    visibleSections
}: TraditionalLegalTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-serif text-black ${isPDFMode ? 'tight-spacing' : ''}`}>

            {/* Header - Centered, Caps, Very Formal */}
            <header className="text-center mb-6 no-break pt-10 px-10">
                <h1 className="text-2xl font-bold uppercase tracking-widest mb-2">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Your Name"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h1>

                <div className="text-sm">
                    <div className="flex justify-center flex-wrap gap-x-1">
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
                                • <EditableText
                                    value={personalInfo.phone}
                                    onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                    isEditing={isEditing}
                                    placeholder="Phone"
                                />
                            </span>
                        )}
                        {personalInfo?.email && (
                            <span>
                                • <EditableText
                                    value={personalInfo.email}
                                    onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                    isEditing={isEditing}
                                    placeholder="Email"
                                />
                            </span>
                        )}
                        {personalInfo?.linkedIn && (
                            <span>
                                • <EditableText
                                    value={personalInfo.linkedIn}
                                    onSave={(value) => onUpdate?.('personalInfo', 'linkedIn', value)}
                                    isEditing={isEditing}
                                    placeholder="LinkedIn"
                                />
                            </span>
                        )}
                    </div>
                </div>
            </header>

            <div className="px-10 pb-10">

                {/* Education (Often first for legal) */}
                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section className="mb-6 no-break">
                        <h3 className="text-center font-bold uppercase border-b border-black mb-4 text-sm tracking-wider">
                            Education
                        </h3>
                        <div className="space-y-4">
                            {education.map((edu: any, index: number) => (
                                <div key={index}>
                                    <div className="flex justify-between items-baseline font-bold">
                                        <h4>
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="School"
                                            />
                                        </h4>
                                        <span className="text-sm">
                                            <EditableText
                                                value={edu.graduationDate || ''}
                                                onSave={(value) => onUpdate?.('education', 'graduationDate', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Year"
                                            />
                                        </span>
                                    </div>
                                    <div className="italic">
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

                {/* Experience */}
                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-6 section-break">
                        <h3 className="text-center font-bold uppercase border-b border-black mb-4 text-sm tracking-wider">
                            Legal Experience
                        </h3>
                        <div className="space-y-5">
                            {experience.map((exp: any, index: number) => (
                                <div key={index} className="allow-break">
                                    <div className="flex justify-between items-baseline font-bold">
                                        <h4>
                                            <EditableText
                                                value={exp.company || ''}
                                                onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Company"
                                            />
                                        </h4>
                                        <span className="text-sm">
                                            <EditableText
                                                value={exp.startDate || ''}
                                                onSave={(value) => onUpdate?.('experience', 'startDate', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Start"
                                            />
                                            {' – '}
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
                                    <div className="italic mb-2">
                                        <EditableText
                                            value={exp.jobTitle || ''}
                                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Job Title"
                                        />
                                    </div>
                                    <div className="text-justify leading-snug whitespace-pre-line">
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

                {/* Projects / Publications / Cases */}
                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mb-6 section-break">
                        <h3 className="text-center font-bold uppercase border-b border-black mb-4 text-sm tracking-wider">
                            Representative Matters
                        </h3>
                        <div className="space-y-4">
                            {projects.map((project: any, index: number) => (
                                <div key={index} className="allow-break">
                                    <h4 className="font-bold mb-1 italic">
                                        <EditableText
                                            value={project.name || ''}
                                            onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Matter / Project"
                                        />
                                    </h4>
                                    <div className="text-justify leading-snug whitespace-pre-line">
                                        <EditableText
                                            value={project.description || ''}
                                            onSave={(value) => onUpdate?.('projects', 'description', value, index)}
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

                {/* Skills & Interests */}
                {(visibleSections?.skills !== false) && skills?.length > 0 && (
                    <section className="mb-6 no-break">
                        <h3 className="text-center font-bold uppercase border-b border-black mb-4 text-sm tracking-wider">
                            Skills & Interests
                        </h3>
                        <div className="text-justify leading-snug">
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
                                    {index < skills.length - 1 ? '; ' : ''}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

            </div>
        </div>
    );
};

export default TraditionalLegalTemplate;
