import React from 'react';
import EditableText from "../EditableText";

interface PlainLegalTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainLegalTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'education', 'experience', 'skills', 'certifications', 'languages']
}: PlainLegalTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-12 shadow-lg min-h-[297mm] resume-wrapper font-serif text-black ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header - Centered and Formal */}
            <header className="text-center mb-8 no-break">
                <h1 className="text-2xl font-bold uppercase tracking-widest mb-4">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="FULL NAME"
                        isEditing={isEditing}
                        className="inline-block border-b-2 border-black pb-1"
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
                <div className="text-sm flex justify-center flex-wrap gap-6">
                    {personalInfo?.location && (
                        <span>
                            <EditableText
                                value={personalInfo.location}
                                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                isEditing={isEditing}
                                placeholder="Address"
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
                </div>
            </header>

            {/* Education - Often first for Legal */}
            {education?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-center text-md font-bold uppercase tracking-widest mb-6">Education</h2>
                    <div className="space-y-6">
                        {education.map((edu: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between items-baseline font-bold">
                                    <h3>
                                        <EditableText
                                            value={edu.school || ''}
                                            onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Law School"
                                        />
                                    </h3>
                                    <span>
                                        <EditableText
                                            value={edu.graduationDate || ''}
                                            onSave={(value) => onUpdate?.('education', 'graduationDate', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Year"
                                        />
                                    </span>
                                </div>
                                <div className="italic mb-2">
                                    <EditableText
                                        value={edu.degree || ''}
                                        onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Juris Doctor"
                                    />
                                </div>
                                {edu.description && (
                                    <div className="text-sm pl-4">
                                        <EditableText
                                            value={edu.description}
                                            onSave={(value) => onUpdate?.('education', 'description', value, index)}
                                            multiline
                                            isEditing={isEditing}
                                            className="w-full"
                                            placeholder="Honors & Activities"
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-center text-md font-bold uppercase tracking-widest mb-6">Legal Experience</h2>
                    <div className="space-y-6">
                        {experience.map((exp: any, index: number) => (
                            <div key={index} className="allow-break">
                                <div className="flex justify-between items-baseline font-bold">
                                    <h3>
                                        <EditableText
                                            value={exp.company || ''}
                                            onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Law Firm / Organization"
                                        />
                                    </h3>
                                    <span>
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
                                <div className="italic mb-2 flex justify-between">
                                    <EditableText
                                        value={exp.jobTitle || ''}
                                        onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Position"
                                    />
                                    <span className="text-sm font-normal not-italic">
                                        <EditableText
                                            value={exp.location || ''}
                                            onSave={(value) => onUpdate?.('experience', 'location', value, index)}
                                            isEditing={isEditing}
                                            placeholder="City, State"
                                        />
                                    </span>
                                </div>
                                <div className="text-sm leading-relaxed text-justify">
                                    <EditableText
                                        value={exp.description || ''}
                                        onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                                        multiline
                                        isEditing={isEditing}
                                        className="w-full whitespace-pre-line"
                                        placeholder="Description of legal work..."
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Certifications */}
            {certifications?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-center text-md font-bold uppercase tracking-widest mb-6">Bar Admissions & Certifications</h2>
                    <div className="space-y-4">
                        {certifications.map((cert: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between items-baseline font-bold">
                                    <h3>
                                        <EditableText
                                            value={cert.name || ''}
                                            onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Bar Admission / Certification"
                                        />
                                    </h3>
                                    <span>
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
                                        placeholder="Issuing Body"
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
                    <h2 className="text-center text-md font-bold uppercase tracking-widest mb-4">Skills</h2>
                    <div className="text-sm text-center">
                        <EditableText
                            value={skills.join(' • ')}
                            onSave={(value) => onUpdate?.('skills', '', value)}
                            isEditing={isEditing}
                            multiline
                            className="w-full"
                            placeholder="Legal Research, Writing, etc."
                        />
                    </div>
                </section>
            )}

            {/* Languages */}
            {languages?.length > 0 && (
                <section className="mb-8 no-break">
                    <h2 className="text-center text-md font-bold uppercase tracking-widest mb-4">Languages</h2>
                    <div className="text-sm text-center">
                        {languages.map((lang: any, index: number) => (
                            <div key={index} className="inline-block mx-4">
                                <span className="font-bold">
                                    <EditableText
                                        value={lang.language || ''}
                                        onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Language"
                                    />
                                </span>
                                <span className="italic ml-1">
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

export default PlainLegalTemplate;
