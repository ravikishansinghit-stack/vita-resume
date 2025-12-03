import React from 'react';
import EditableText from "../EditableText";

interface PlainBankingTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainBankingTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages']
}: PlainBankingTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-12 shadow-lg min-h-[297mm] resume-wrapper font-serif text-gray-900 ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header */}
            <header className="text-center border-b-2 border-gray-800 pb-6 mb-8 no-break">
                <h1 className="text-3xl font-bold uppercase tracking-wider mb-2">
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
                <div className="text-sm flex justify-center flex-wrap gap-4 text-gray-700">
                    {personalInfo?.location && (
                        <span>
                            <EditableText
                                value={personalInfo.location}
                                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                isEditing={isEditing}
                                placeholder="City, State"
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
                    <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-3 pb-1">Professional Summary</h2>
                    <div className="text-sm leading-relaxed text-justify">
                        <EditableText
                            value={personalInfo.summary}
                            onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                            multiline
                            isEditing={isEditing}
                            className="w-full"
                            placeholder="Professional summary..."
                        />
                    </div>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-4 pb-1">Professional Experience</h2>
                    <div className="space-y-5">
                        {experience.map((exp: any, index: number) => (
                            <div key={index} className="allow-break">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-md">
                                        <EditableText
                                            value={exp.company || ''}
                                            onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Company Name"
                                        />
                                    </h3>
                                    <span className="text-sm italic">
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
                                <div className="flex justify-between items-baseline mb-2">
                                    <span className="italic font-medium">
                                        <EditableText
                                            value={exp.jobTitle || ''}
                                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Job Title"
                                        />
                                    </span>
                                    <span className="text-sm text-gray-600">
                                        <EditableText
                                            value={exp.location || ''}
                                            onSave={(value) => onUpdate?.('experience', 'location', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Location"
                                        />
                                    </span>
                                </div>
                                <div className="text-sm leading-relaxed pl-4">
                                    <EditableText
                                        value={exp.description || ''}
                                        onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                                        multiline
                                        isEditing={isEditing}
                                        className="w-full whitespace-pre-line"
                                        placeholder="• Key achievement or responsibility..."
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
                    <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-4 pb-1">Education</h2>
                    <div className="space-y-3">
                        {education.map((edu: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold">
                                        <EditableText
                                            value={edu.school || ''}
                                            onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                            isEditing={isEditing}
                                            placeholder="University Name"
                                        />
                                    </h3>
                                    <span className="text-sm">
                                        <EditableText
                                            value={edu.graduationDate || ''}
                                            onSave={(value) => onUpdate?.('education', 'graduationDate', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Year"
                                        />
                                    </span>
                                </div>
                                <div className="flex justify-between items-baseline">
                                    <span className="italic">
                                        <EditableText
                                            value={edu.degree || ''}
                                            onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Degree"
                                        />
                                    </span>
                                    {edu.gpa && (
                                        <span className="text-sm">GPA: {edu.gpa}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Certifications */}
            {certifications?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-4 pb-1">Certifications</h2>
                    <div className="space-y-3">
                        {certifications.map((cert: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold">
                                        <EditableText
                                            value={cert.name || ''}
                                            onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Certification Name"
                                        />
                                    </h3>
                                    <span className="text-sm">
                                        <EditableText
                                            value={cert.date || ''}
                                            onSave={(value) => onUpdate?.('certifications', 'date', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Date"
                                        />
                                    </span>
                                </div>
                                <div className="italic text-sm">
                                    <EditableText
                                        value={cert.issuer || ''}
                                        onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Issuing Organization"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {skills?.length > 0 && (
                <section className="mb-6 no-break">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-3 pb-1">Skills</h2>
                    <div className="text-sm leading-relaxed">
                        <EditableText
                            value={skills.join(' • ')}
                            onSave={(value) => onUpdate?.('skills', '', value)}
                            isEditing={isEditing}
                            multiline
                            className="w-full"
                            placeholder="List your skills here..."
                        />
                    </div>
                </section>
            )}

            {/* Languages */}
            {languages?.length > 0 && (
                <section className="mb-6 no-break">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-3 pb-1">Languages</h2>
                    <div className="text-sm leading-relaxed">
                        {languages.map((lang: any, index: number) => (
                            <div key={index} className="flex justify-between w-1/2">
                                <span className="font-semibold">
                                    <EditableText
                                        value={lang.language || ''}
                                        onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Language"
                                    />
                                </span>
                                <span className="italic">
                                    <EditableText
                                        value={lang.proficiency || ''}
                                        onSave={(value) => onUpdate?.('languages', 'proficiency', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Proficiency"
                                    />
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default PlainBankingTemplate;
