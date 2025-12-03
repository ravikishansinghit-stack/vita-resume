import React from 'react';
import EditableText from "../EditableText";

interface PlainConstructionTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainConstructionTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'experience', 'skills', 'education', 'certifications', 'languages']
}: PlainConstructionTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-10 shadow-lg min-h-[297mm] resume-wrapper font-sans text-gray-900 ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header - Boxed */}
            <header className="border-4 border-gray-800 p-6 mb-8 text-center no-break">
                <h1 className="text-3xl font-black uppercase tracking-widest mb-2">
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
                <div className="text-sm font-bold flex justify-center flex-wrap gap-4 uppercase">
                    {personalInfo?.location && (
                        <span>
                            <EditableText
                                value={personalInfo.location}
                                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                isEditing={isEditing}
                                placeholder="LOCATION"
                            />
                        </span>
                    )}
                    {personalInfo?.phone && (
                        <span>
                            <EditableText
                                value={personalInfo.phone}
                                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                isEditing={isEditing}
                                placeholder="PHONE"
                            />
                        </span>
                    )}
                    {personalInfo?.email && (
                        <span>
                            <EditableText
                                value={personalInfo.email}
                                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                isEditing={isEditing}
                                placeholder="EMAIL"
                            />
                        </span>
                    )}
                </div>
            </header>

            {/* Summary */}
            {personalInfo?.summary && (
                <section className="mb-8 no-break">
                    <h2 className="text-xl font-black uppercase border-b-4 border-gray-800 mb-4">Objective</h2>
                    <div className="text-sm font-medium leading-relaxed">
                        <EditableText
                            value={personalInfo.summary}
                            onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                            multiline
                            isEditing={isEditing}
                            className="w-full"
                            placeholder="Objective..."
                        />
                    </div>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-xl font-black uppercase border-b-4 border-gray-800 mb-4">Experience</h2>
                    <div className="space-y-6">
                        {experience.map((exp: any, index: number) => (
                            <div key={index} className="allow-break">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-lg uppercase">
                                        <EditableText
                                            value={exp.jobTitle || ''}
                                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                            isEditing={isEditing}
                                            placeholder="ROLE"
                                        />
                                    </h3>
                                    <span className="text-sm font-bold">
                                        <EditableText
                                            value={exp.startDate || ''}
                                            onSave={(value) => onUpdate?.('experience', 'startDate', value, index)}
                                            isEditing={isEditing}
                                            placeholder="START"
                                        />
                                        {' - '}
                                        {exp.current ? 'Present' : (
                                            <EditableText
                                                value={exp.endDate || ''}
                                                onSave={(value) => onUpdate?.('experience', 'endDate', value, index)}
                                                isEditing={isEditing}
                                                placeholder="END"
                                            />
                                        )}
                                    </span>
                                </div>
                                <div className="font-bold text-gray-600 mb-2">
                                    <EditableText
                                        value={exp.company || ''}
                                        onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                        isEditing={isEditing}
                                        placeholder="COMPANY"
                                    />
                                </div>
                                <div className="text-sm leading-relaxed">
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
                    <h2 className="text-xl font-black uppercase border-b-4 border-gray-800 mb-4">Skills</h2>
                    <div className="flex flex-wrap gap-2 text-sm font-bold">
                        {skills.map((skill: string, index: number) => (
                            <span key={index} className="border-2 border-gray-800 px-2 py-1">
                                <EditableText
                                    value={skill || ''}
                                    onSave={(value) => {
                                        const updatedSkills = [...skills];
                                        updatedSkills[index] = value;
                                        onUpdate?.('skills', '', updatedSkills.join(','));
                                    }}
                                    isEditing={isEditing}
                                    className="inline-block"
                                    placeholder="SKILL"
                                />
                            </span>
                        ))}
                    </div>
                </section>
            )}

            {/* Certifications */}
            {certifications?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-xl font-black uppercase border-b-4 border-gray-800 mb-4">Certifications</h2>
                    <div className="space-y-4">
                        {certifications.map((cert: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="font-bold uppercase">
                                    <EditableText
                                        value={cert.name || ''}
                                        onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                        isEditing={isEditing}
                                        placeholder="CERTIFICATION"
                                    />
                                </div>
                                <div className="text-sm">
                                    <EditableText
                                        value={cert.issuer || ''}
                                        onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)}
                                        isEditing={isEditing}
                                        placeholder="ISSUER"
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

            {/* Education */}
            {education?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-xl font-black uppercase border-b-4 border-gray-800 mb-4">Education</h2>
                    <div className="space-y-4">
                        {education.map((edu: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="font-bold uppercase">
                                    <EditableText
                                        value={edu.school || ''}
                                        onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                        isEditing={isEditing}
                                        placeholder="INSTITUTION"
                                    />
                                </div>
                                <div className="text-sm">
                                    <EditableText
                                        value={edu.degree || ''}
                                        onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                        isEditing={isEditing}
                                        placeholder="DEGREE"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Languages */}
            {languages?.length > 0 && (
                <section className="mb-8 no-break">
                    <h2 className="text-xl font-black uppercase border-b-4 border-gray-800 mb-4">Languages</h2>
                    <div className="flex flex-wrap gap-4 text-sm font-bold">
                        {languages.map((lang: any, index: number) => (
                            <div key={index} className="border-2 border-gray-800 px-2 py-1">
                                <EditableText
                                    value={lang.language || ''}
                                    onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                                    isEditing={isEditing}
                                    placeholder="LANGUAGE"
                                />
                                <span className="text-gray-600 ml-1">
                                    (<EditableText
                                        value={lang.proficiency || ''}
                                        onSave={(value) => onUpdate?.('languages', 'proficiency', value, index)}
                                        isEditing={isEditing}
                                        placeholder="PROFICIENCY"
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

export default PlainConstructionTemplate;
