import React from 'react';
import EditableText from "../EditableText";

interface PlainITTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainITTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'skills', 'experience', 'projects', 'education', 'certifications', 'languages']
}: PlainITTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-10 shadow-lg min-h-[297mm] resume-wrapper font-mono text-sm text-gray-800 ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header */}
            <header className="mb-8 border-b border-gray-400 pb-4 no-break">
                <h1 className="text-2xl font-bold mb-2">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Name"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h1>
                {personalInfo?.jobTitle && (
                    <h2 className="text-xl font-medium text-gray-700 mb-2">
                        <EditableText
                            value={personalInfo.jobTitle}
                            onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                            placeholder="Job Title"
                            isEditing={isEditing}
                            className="inline-block"
                        />
                    </h2>
                )}
                <div className="flex flex-wrap gap-4 text-xs">
                    {personalInfo?.email && (
                        <span>
                            <EditableText
                                value={personalInfo.email}
                                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                isEditing={isEditing}
                                placeholder="Email"
                            />
                        </span>
                    )}
                    {personalInfo?.phone && (
                        <span>
                            <EditableText
                                value={personalInfo.phone}
                                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                isEditing={isEditing}
                                placeholder="Phone"
                            />
                        </span>
                    )}
                    {personalInfo?.linkedIn && (
                        <span>
                            <EditableText
                                value={personalInfo.linkedIn}
                                onSave={(value) => onUpdate?.('personalInfo', 'linkedIn', value)}
                                isEditing={isEditing}
                                placeholder="LinkedIn"
                            />
                        </span>
                    )}
                    {personalInfo?.website && (
                        <span>
                            <EditableText
                                value={personalInfo.website}
                                onSave={(value) => onUpdate?.('personalInfo', 'website', value)}
                                isEditing={isEditing}
                                placeholder="Portfolio"
                            />
                        </span>
                    )}
                </div>
            </header>

            {/* Technical Skills - Priority for IT */}
            {skills?.length > 0 && (
                <section className="mb-6 no-break">
                    <h2 className="font-bold uppercase border-b border-gray-300 mb-2">Technical Skills</h2>
                    <div className="text-xs leading-relaxed">
                        <EditableText
                            value={skills.join(' | ')}
                            onSave={(value) => onUpdate?.('skills', '', value)}
                            isEditing={isEditing}
                            multiline
                            className="w-full"
                            placeholder="Languages, Frameworks, Tools..."
                        />
                    </div>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="font-bold uppercase border-b border-gray-300 mb-4">Experience</h2>
                    <div className="space-y-5">
                        {experience.map((exp: any, index: number) => (
                            <div key={index} className="allow-break">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold">
                                        <EditableText
                                            value={exp.jobTitle || ''}
                                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Role"
                                        />
                                    </h3>
                                    <span className="text-xs">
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
                                <div className="text-xs mb-2 italic">
                                    <EditableText
                                        value={exp.company || ''}
                                        onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Company"
                                    />
                                </div>
                                <div className="text-xs leading-relaxed pl-2 border-l border-gray-300">
                                    <EditableText
                                        value={exp.description || ''}
                                        onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                                        multiline
                                        isEditing={isEditing}
                                        className="w-full whitespace-pre-line"
                                        placeholder="Details..."
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {projects?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="font-bold uppercase border-b border-gray-300 mb-4">Projects</h2>
                    <div className="space-y-4">
                        {projects.map((project: any, index: number) => (
                            <div key={index} className="allow-break">
                                <h3 className="font-bold text-xs">
                                    <EditableText
                                        value={project.name || ''}
                                        onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Project Name"
                                    />
                                </h3>
                                <div className="text-xs leading-relaxed">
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

            {/* Education */}
            {education?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="font-bold uppercase border-b border-gray-300 mb-4">Education</h2>
                    <div className="space-y-2">
                        {education.map((edu: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="font-bold">
                                    <EditableText
                                        value={edu.school || ''}
                                        onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                        isEditing={isEditing}
                                        placeholder="University"
                                    />
                                </div>
                                <div className="text-xs">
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

            {/* Certifications */}
            {certifications?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="font-bold uppercase border-b border-gray-300 mb-4">Certifications</h2>
                    <div className="space-y-2">
                        {certifications.map((cert: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="font-bold">
                                    <EditableText
                                        value={cert.name || ''}
                                        onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Certification"
                                    />
                                </div>
                                <div className="text-xs">
                                    <EditableText
                                        value={cert.issuer || ''}
                                        onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Issuer"
                                    />
                                    {cert.date && (
                                        <span>, {cert.date}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Languages */}
            {languages?.length > 0 && (
                <section className="mb-6 no-break">
                    <h2 className="font-bold uppercase border-b border-gray-300 mb-4">Languages</h2>
                    <div className="flex flex-wrap gap-4 text-xs">
                        {languages.map((lang: any, index: number) => (
                            <div key={index} className="flex items-center">
                                <span className="font-bold mr-1">
                                    <EditableText
                                        value={lang.language || ''}
                                        onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Language"
                                    />
                                </span>
                                <span className="text-gray-600">
                                    (<EditableText
                                        value={lang.proficiency || ''}
                                        onSave={(value) => onUpdate?.('languages', 'proficiency', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Proficiency"
                                    />)
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default PlainITTemplate;
