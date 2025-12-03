import React from 'react';
import EditableText from "../EditableText";

interface PlainAccountingTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainAccountingTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'skills', 'experience', 'education']
}: PlainAccountingTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-12 shadow-lg min-h-[297mm] resume-wrapper font-serif text-gray-900 ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header */}
            <header className="text-center mb-8 no-break">
                <h1 className="text-2xl font-bold uppercase mb-2">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="NAME"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h1>
                {personalInfo?.jobTitle && (
                    <h2 className="text-xl font-medium text-gray-700 mb-2">
                        <EditableText
                            value={personalInfo.jobTitle}
                            onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                            placeholder="JOB TITLE"
                            isEditing={isEditing}
                        />
                    </h2>
                )}
                <div className="text-sm flex justify-center gap-4 border-t border-b border-gray-300 py-2 mt-2">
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
                        <span>|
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
                        <span>|
                            <EditableText
                                value={personalInfo.email}
                                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                isEditing={isEditing}
                                className="ml-2"
                                placeholder="Email"
                            />
                        </span>
                    )}
                </div>
            </header>

            {/* Summary */}
            {personalInfo?.summary && (
                <section className="mb-6 no-break">
                    <h2 className="text-sm font-bold uppercase underline mb-2">Professional Summary</h2>
                    <div className="text-sm leading-relaxed text-justify">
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

            {/* Skills - Prominent for Accounting (Software, etc) */}
            {skills?.length > 0 && (
                <section className="mb-6 no-break">
                    <h2 className="text-sm font-bold uppercase underline mb-2">Technical Skills</h2>
                    <div className="text-sm">
                        <EditableText
                            value={skills.join(', ')}
                            onSave={(value) => onUpdate?.('skills', '', value)}
                            isEditing={isEditing}
                            multiline
                            className="w-full"
                            placeholder="Excel, QuickBooks, SAP, etc."
                        />
                    </div>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="text-sm font-bold uppercase underline mb-4">Professional Experience</h2>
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
                                        placeholder="Title"
                                    />
                                </div>
                                <div className="text-sm leading-relaxed pl-4">
                                    <EditableText
                                        value={exp.description || ''}
                                        onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                                        multiline
                                        isEditing={isEditing}
                                        className="w-full whitespace-pre-line"
                                        placeholder="Duties..."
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
                    <h2 className="text-sm font-bold uppercase underline mb-4">Education</h2>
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
                    <h2 className="text-sm font-bold uppercase underline mb-4">Certifications</h2>
                    <div className="space-y-2">
                        {certifications.map((cert: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between text-sm">
                                    <span className="font-bold">
                                        <EditableText
                                            value={cert.name || ''}
                                            onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Certification Name"
                                        />
                                    </span>
                                    <span>
                                        <EditableText
                                            value={cert.date || ''}
                                            onSave={(value) => onUpdate?.('certifications', 'date', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Date"
                                        />
                                    </span>
                                </div>
                                <div className="text-sm italic">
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

            {/* Languages */}
            {languages?.length > 0 && (
                <section className="mb-6 no-break">
                    <h2 className="text-sm font-bold uppercase underline mb-2">Languages</h2>
                    <div className="text-sm">
                        <ul className="list-disc list-inside">
                            {languages.map((lang: any, index: number) => (
                                <li key={index} className="inline-block mr-6">
                                    <span className="font-bold">
                                        <EditableText
                                            value={lang.language || ''}
                                            onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Language"
                                        />
                                    </span>
                                    {lang.proficiency && (
                                        <span>
                                            : <EditableText
                                                value={lang.proficiency || ''}
                                                onSave={(value) => onUpdate?.('languages', 'proficiency', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Proficiency"
                                            />
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {/* Awards */}
            {awards?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="text-sm font-bold uppercase underline mb-4">Awards</h2>
                    <div className="space-y-2">
                        {awards.map((award: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between text-sm">
                                    <span className="font-bold">
                                        <EditableText
                                            value={award.title || ''}
                                            onSave={(value) => onUpdate?.('awards', 'title', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Award Title"
                                        />
                                    </span>
                                    <span>
                                        <EditableText
                                            value={award.date || ''}
                                            onSave={(value) => onUpdate?.('awards', 'date', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Date"
                                        />
                                    </span>
                                </div>
                                <div className="text-sm italic">
                                    <EditableText
                                        value={award.awarder || ''}
                                        onSave={(value) => onUpdate?.('awards', 'awarder', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Awarder"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Publications */}
            {publications?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="text-sm font-bold uppercase underline mb-4">Publications</h2>
                    <div className="space-y-2">
                        {publications.map((pub: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between text-sm">
                                    <span className="font-bold">
                                        <EditableText
                                            value={pub.name || ''}
                                            onSave={(value) => onUpdate?.('publications', 'name', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Publication Title"
                                        />
                                    </span>
                                    <span>
                                        <EditableText
                                            value={pub.releaseDate || ''}
                                            onSave={(value) => onUpdate?.('publications', 'releaseDate', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Date"
                                        />
                                    </span>
                                </div>
                                <div className="text-sm italic">
                                    <EditableText
                                        value={pub.publisher || ''}
                                        onSave={(value) => onUpdate?.('publications', 'publisher', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Publisher"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Volunteer */}
            {volunteer?.length > 0 && (
                <section className="mb-6 section-break">
                    <h2 className="text-sm font-bold uppercase underline mb-4">Volunteer Experience</h2>
                    <div className="space-y-2">
                        {volunteer.map((vol: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between text-sm">
                                    <span className="font-bold">
                                        <EditableText
                                            value={vol.organization || ''}
                                            onSave={(value) => onUpdate?.('volunteer', 'organization', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Organization"
                                        />
                                    </span>
                                    <span>
                                        <EditableText
                                            value={vol.startDate || ''}
                                            onSave={(value) => onUpdate?.('volunteer', 'startDate', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Start"
                                        />
                                        {' - '}
                                        {vol.current ? 'Present' : (
                                            <EditableText
                                                value={vol.endDate || ''}
                                                onSave={(value) => onUpdate?.('volunteer', 'endDate', value, index)}
                                                isEditing={isEditing}
                                                placeholder="End"
                                            />
                                        )}
                                    </span>
                                </div>
                                <div className="text-sm italic">
                                    <EditableText
                                        value={vol.position || ''}
                                        onSave={(value) => onUpdate?.('volunteer', 'position', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Position"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default PlainAccountingTemplate;
