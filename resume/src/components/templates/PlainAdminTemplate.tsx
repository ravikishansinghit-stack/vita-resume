import React from 'react';
import EditableText from "../EditableText";

interface PlainAdminTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainAdminTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'experience', 'skills', 'education', 'certifications', 'languages']
}: PlainAdminTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-12 shadow-lg min-h-[297mm] resume-wrapper font-sans text-gray-800 ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header - Left Aligned */}
            <header className="mb-8 border-b border-gray-300 pb-6 no-break">
                <h1 className="text-3xl font-bold text-black mb-2 uppercase tracking-wide">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Your Name"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h1>
                <div className="text-sm text-gray-600 space-y-1">
                    {personalInfo?.jobTitle && (
                        <p className="text-lg font-medium text-gray-800 mb-2">
                            <EditableText
                                value={personalInfo.jobTitle}
                                onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                                isEditing={isEditing}
                                placeholder="Administrative Assistant"
                            />
                        </p>
                    )}
                    <div className="flex flex-wrap gap-4">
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
                    </div>
                </div>
            </header>

            {/* Summary */}
            {personalInfo?.summary && (
                <section className="mb-8 no-break">
                    <h2 className="text-md font-bold uppercase text-gray-500 mb-2 tracking-wider">Profile</h2>
                    <div className="text-sm leading-relaxed">
                        <EditableText
                            value={personalInfo.summary}
                            onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                            multiline
                            isEditing={isEditing}
                            className="w-full"
                            placeholder="Summary of qualifications..."
                        />
                    </div>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-md font-bold uppercase text-gray-500 mb-4 tracking-wider">Experience</h2>
                    <div className="space-y-6">
                        {experience.map((exp: any, index: number) => (
                            <div key={index} className="allow-break">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-gray-900">
                                        <EditableText
                                            value={exp.jobTitle || ''}
                                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Job Title"
                                        />
                                    </h3>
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
                                <div className="text-gray-700 mb-2 italic">
                                    <EditableText
                                        value={exp.company || ''}
                                        onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Company"
                                    />
                                </div>
                                <div className="text-sm leading-relaxed pl-4 border-l-2 border-gray-200">
                                    <EditableText
                                        value={exp.description || ''}
                                        onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                                        multiline
                                        isEditing={isEditing}
                                        className="w-full whitespace-pre-line"
                                        placeholder="Responsibilities..."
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
                    <h2 className="text-md font-bold uppercase text-gray-500 mb-4 tracking-wider">Key Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill: string, index: number) => (
                            <span key={index} className="bg-gray-100 px-3 py-1 rounded text-sm text-gray-700">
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
                            </span>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {education?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-md font-bold uppercase text-gray-500 mb-4 tracking-wider">Education</h2>
                    <div className="space-y-2">
                        {education.map((edu: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="font-bold text-gray-900">
                                    <EditableText
                                        value={edu.school || ''}
                                        onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                        isEditing={isEditing}
                                        placeholder="School"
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
                    <h2 className="text-md font-bold uppercase text-gray-500 mb-4 tracking-wider">Certifications</h2>
                    <div className="space-y-2">
                        {certifications.map((cert: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="font-bold text-gray-900">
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
                    <h2 className="text-md font-bold uppercase text-gray-500 mb-4 tracking-wider">Languages</h2>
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

export default PlainAdminTemplate;
