import React from 'react';
import EditableText from "../EditableText";

interface PlainEngineeringTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainEngineeringTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'skills', 'experience', 'projects', 'education', 'certifications', 'languages']
}: PlainEngineeringTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-10 shadow-lg min-h-[297mm] resume-wrapper font-sans text-gray-900 ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header */}
            <header className="text-center border-b-2 border-gray-300 pb-4 mb-6 no-break">
                <h1 className="text-3xl font-bold uppercase tracking-wide mb-2">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="FULL NAME"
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
                <div className="text-sm flex justify-center flex-wrap gap-4 text-gray-700">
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
                        <span>•
                            <EditableText
                                value={personalInfo.phone}
                                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                isEditing={isEditing}
                                className="ml-2"
                                placeholder="Phone"
                            />
                        </span>
                    )}
                    {personalInfo?.email && (
                        <span>•
                            <EditableText
                                value={personalInfo.email}
                                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                isEditing={isEditing}
                                className="ml-2"
                                placeholder="Email"
                            />
                        </span>
                    )}
                    {personalInfo?.linkedIn && (
                        <span>•
                            <EditableText
                                value={personalInfo.linkedIn}
                                onSave={(value) => onUpdate?.('personalInfo', 'linkedIn', value)}
                                isEditing={isEditing}
                                className="ml-2"
                                placeholder="LinkedIn"
                            />
                        </span>
                    )}
                </div>
            </header>

            {/* Summary */}
            {personalInfo?.summary && (
                <section className="mb-6 no-break">
                    <h2 className="text-md font-bold uppercase border-b border-gray-300 mb-2">Professional Summary</h2>
                    <div className="text-sm leading-relaxed text-justify">
                        <EditableText
                            value={personalInfo.summary}
                            onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                            multiline
                            isEditing={isEditing}
                            className="w-full"
                            placeholder="Engineering summary..."
                        />
                    </div>
                </section>
            )}

            {/* Skills - Grouped if possible, but here just list */}
            {skills?.length > 0 && (
                <section className="mb-6 no-break">
                    <h2 className="text-md font-bold uppercase border-b border-gray-300 mb-2">Technical Skills</h2>
                    <div className="text-sm">
                        <EditableText
                            value={skills.join(' | ')}
                            onSave={(value) => onUpdate?.('skills', '', value)}
                            isEditing={isEditing}
                            multiline
                            className="w-full"
                            placeholder="CAD, Python, MATLAB, Project Management..."
                        />
                    </div>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="text-md font-bold uppercase border-b border-gray-300 mb-4">Engineering Experience</h2>
                    <div className="space-y-5">
                        {experience.map((exp: any, index: number) => (
                            <div key={index} className="allow-break">
                                <div className="flex justify-between font-bold text-sm">
                                    <h3>
                                        <EditableText
                                            value={exp.company || ''}
                                            onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Company"
                                        />
                                    </h3>
                                    <span>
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
                                <div className="italic text-sm mb-1">
                                    <EditableText
                                        value={exp.jobTitle || ''}
                                        onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Job Title"
                                    />
                                </div>
                                <div className="text-sm leading-relaxed pl-4">
                                    <EditableText
                                        value={exp.description || ''}
                                        onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                                        multiline
                                        isEditing={isEditing}
                                        className="w-full whitespace-pre-line"
                                        placeholder="Engineering projects and achievements..."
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
                    <h2 className="text-md font-bold uppercase border-b border-gray-300 mb-4">Key Projects</h2>
                    <div className="space-y-4">
                        {projects.map((project: any, index: number) => (
                            <div key={index} className="allow-break">
                                <h3 className="font-bold text-sm">
                                    <EditableText
                                        value={project.name || ''}
                                        onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Project Name"
                                    />
                                </h3>
                                <div className="text-sm leading-relaxed">
                                    <EditableText
                                        value={project.description || ''}
                                        onSave={(value) => onUpdate?.('projects', 'description', value, index)}
                                        multiline
                                        isEditing={isEditing}
                                        className="w-full"
                                        placeholder="Project details..."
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
                    <h2 className="text-md font-bold uppercase border-b border-gray-300 mb-4">Education</h2>
                    <div className="space-y-2">
                        {education.map((edu: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between text-sm">
                                    <span className="font-bold">
                                        <EditableText
                                            value={edu.school || ''}
                                            onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                            isEditing={isEditing}
                                            placeholder="University"
                                        />
                                    </span>
                                    <span>
                                        <EditableText
                                            value={edu.graduationDate || ''}
                                            onSave={(value) => onUpdate?.('education', 'graduationDate', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Year"
                                        />
                                    </span>
                                </div>
                                <div className="text-sm italic">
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
                    <h2 className="text-md font-bold uppercase border-b border-gray-300 mb-4">Certifications</h2>
                    <div className="space-y-2">
                        {certifications.map((cert: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="font-bold text-sm">
                                    <EditableText
                                        value={cert.name || ''}
                                        onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Certification"
                                    />
                                </div>
                                <div className="text-sm italic">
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
                    <h2 className="text-md font-bold uppercase border-b border-gray-300 mb-4">Languages</h2>
                    <div className="flex flex-wrap gap-4 text-sm">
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

export default PlainEngineeringTemplate;
