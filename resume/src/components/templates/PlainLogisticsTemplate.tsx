import React from 'react';
import EditableText from "../EditableText";

interface PlainLogisticsTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainLogisticsTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'experience', 'skills', 'education', 'certifications', 'languages']
}: PlainLogisticsTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-10 shadow-lg min-h-[297mm] resume-wrapper font-sans text-black ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header */}
            <header className="mb-8 border-b-2 border-black pb-4 no-break">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl font-bold uppercase tracking-tighter">
                            <EditableText
                                value={personalInfo?.fullName || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                                placeholder="NAME"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h1>
                        <p className="text-xl font-medium text-gray-700">
                            <EditableText
                                value={personalInfo?.jobTitle || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                                isEditing={isEditing}
                                placeholder="Supply Chain Manager"
                            />
                        </p>
                    </div>
                    <div className="text-right text-sm">
                        {personalInfo?.phone && (
                            <div className="mb-1">
                                <EditableText
                                    value={personalInfo.phone}
                                    onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                    isEditing={isEditing}
                                    placeholder="Phone"
                                />
                            </div>
                        )}
                        {personalInfo?.email && (
                            <div className="mb-1">
                                <EditableText
                                    value={personalInfo.email}
                                    onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                    isEditing={isEditing}
                                    placeholder="Email"
                                />
                            </div>
                        )}
                        {personalInfo?.location && (
                            <div>
                                <EditableText
                                    value={personalInfo.location}
                                    onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                    isEditing={isEditing}
                                    placeholder="Location"
                                />
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Summary */}
            {personalInfo?.summary && (
                <section className="mb-8 no-break">
                    <h2 className="text-lg font-bold uppercase bg-gray-100 p-2 mb-3 border-l-4 border-black">Executive Summary</h2>
                    <div className="text-sm leading-relaxed p-2">
                        <EditableText
                            value={personalInfo.summary}
                            onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                            multiline
                            isEditing={isEditing}
                            className="w-full"
                            placeholder="Summary..."
                        />
                    </div>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-lg font-bold uppercase bg-gray-100 p-2 mb-4 border-l-4 border-black">Work History</h2>
                    <div className="space-y-6 p-2">
                        {experience.map((exp: any, index: number) => (
                            <div key={index} className="allow-break">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-lg">
                                        <EditableText
                                            value={exp.jobTitle || ''}
                                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Role"
                                        />
                                    </h3>
                                    <span className="text-sm font-bold">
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
                                <div className="text-gray-700 font-medium mb-2">
                                    <EditableText
                                        value={exp.company || ''}
                                        onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Company"
                                    />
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
                    <h2 className="text-lg font-bold uppercase bg-gray-100 p-2 mb-3 border-l-4 border-black">Skills</h2>
                    <div className="p-2 text-sm">
                        <EditableText
                            value={skills.join(' • ')}
                            onSave={(value) => onUpdate?.('skills', '', value)}
                            isEditing={isEditing}
                            multiline
                            className="w-full"
                            placeholder="Skills..."
                        />
                    </div>
                </section>
            )}

            {/* Education */}
            {education?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-lg font-bold uppercase bg-gray-100 p-2 mb-4 border-l-4 border-black">Education</h2>
                    <div className="space-y-4 p-2">
                        {education.map((edu: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="font-bold">
                                    <EditableText
                                        value={edu.school || ''}
                                        onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Institution"
                                    />
                                </div>
                                <div className="text-sm">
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
                    <h2 className="text-lg font-bold uppercase bg-gray-100 p-2 mb-4 border-l-4 border-black">Certifications</h2>
                    <div className="space-y-4 p-2">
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
                                <div className="text-sm">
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
                    <h2 className="text-lg font-bold uppercase bg-gray-100 p-2 mb-3 border-l-4 border-black">Languages</h2>
                    <div className="p-2 text-sm flex flex-wrap gap-4">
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

export default PlainLogisticsTemplate;
