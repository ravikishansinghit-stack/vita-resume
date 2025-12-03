import React from 'react';
import EditableText from "../EditableText";

interface PlainHRTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainHRTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'experience', 'skills', 'education', 'certifications', 'languages']
}: PlainHRTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-12 shadow-lg min-h-[297mm] resume-wrapper font-sans text-gray-900 ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header - Centered with Line */}
            <header className="text-center mb-10 no-break">
                <h1 className="text-3xl font-bold uppercase tracking-wide mb-2">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="YOUR NAME"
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
                <div className="w-24 h-1 bg-gray-800 mx-auto mb-4"></div>
                <div className="text-sm flex justify-center gap-6 text-gray-600">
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
                </div>
            </header>

            {/* Summary */}
            {personalInfo?.summary && (
                <section className="mb-8 no-break text-center max-w-2xl mx-auto">
                    <div className="text-sm leading-relaxed italic text-gray-700">
                        <EditableText
                            value={personalInfo.summary}
                            onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                            multiline
                            isEditing={isEditing}
                            className="w-full text-center"
                            placeholder="HR Professional Summary..."
                        />
                    </div>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-6 pb-2">Professional Experience</h2>
                    <div className="space-y-8">
                        {experience.map((exp: any, index: number) => (
                            <div key={index} className="allow-break">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-lg">
                                        <EditableText
                                            value={exp.company || ''}
                                            onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Company"
                                        />
                                    </h3>
                                    <span className="text-sm text-gray-500">
                                        <EditableText
                                            value={exp.location || ''}
                                            onSave={(value) => onUpdate?.('experience', 'location', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Location"
                                        />
                                    </span>
                                </div>
                                <div className="flex justify-between items-baseline mb-3">
                                    <span className="italic font-medium text-gray-700">
                                        <EditableText
                                            value={exp.jobTitle || ''}
                                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Title"
                                        />
                                    </span>
                                    <span className="text-sm text-gray-500">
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
                                <div className="text-sm leading-relaxed">
                                    <EditableText
                                        value={exp.description || ''}
                                        onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                                        multiline
                                        isEditing={isEditing}
                                        className="w-full whitespace-pre-line"
                                        placeholder="Achievements..."
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {skills?.length > 0 && (
                <section className="mb-8 no-break">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-2">Core Competencies</h2>
                    <div className="grid grid-cols-3 gap-y-2 gap-x-4 text-sm">
                        {skills.map((skill: string, index: number) => (
                            <div key={index} className="flex items-center">
                                <span className="mr-2 text-gray-400">▪</span>
                                <EditableText
                                    value={skill || ''}
                                    onSave={(value) => {
                                        const updatedSkills = [...skills];
                                        updatedSkills[index] = value;
                                        onUpdate?.('skills', '', updatedSkills.join(','));
                                    }}
                                    isEditing={isEditing}
                                    className="inline-block"
                                    placeholder="Skill"
                                />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {education?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-2">Education</h2>
                    <div className="space-y-4">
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
                                <div className="text-sm text-gray-700">
                                    <EditableText
                                        value={edu.degree || ''}
                                        onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Degree"
                                    />
                                    {edu.graduationDate && (
                                        <span>, {edu.graduationDate}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Certifications */}
            {certifications?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-2">Certifications</h2>
                    <div className="space-y-4">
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
                                <div className="text-sm text-gray-700">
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
                <section className="mb-8 no-break">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-2">Languages</h2>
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

export default PlainHRTemplate;
