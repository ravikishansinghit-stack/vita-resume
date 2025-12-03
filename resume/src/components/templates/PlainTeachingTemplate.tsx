import React from 'react';
import EditableText from "../EditableText";

interface PlainTeachingTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainTeachingTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'education', 'experience', 'skills', 'certifications', 'languages']
}: PlainTeachingTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-12 shadow-lg min-h-[297mm] resume-wrapper font-serif text-gray-900 ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header */}
            <header className="text-center mb-8 no-break">
                <h1 className="text-3xl font-bold mb-2">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Your Name"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h1>
                <div className="text-sm italic text-gray-600 mb-4">
                    <EditableText
                        value={personalInfo?.jobTitle || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                        isEditing={isEditing}
                        placeholder="Educator / Teacher"
                    />
                </div>
                <div className="text-sm flex justify-center gap-4 border-t border-gray-200 pt-2">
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
                </div>
            </header>

            {/* Teaching Philosophy / Summary */}
            {personalInfo?.summary && (
                <section className="mb-8 no-break">
                    <h2 className="text-center text-lg font-bold uppercase mb-3">Teaching Philosophy</h2>
                    <div className="text-sm leading-relaxed text-justify px-4">
                        <EditableText
                            value={personalInfo.summary}
                            onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                            multiline
                            isEditing={isEditing}
                            className="w-full"
                            placeholder="My philosophy of education..."
                        />
                    </div>
                </section>
            )}

            {/* Education */}
            {education?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-center text-lg font-bold uppercase mb-4">Education</h2>
                    <div className="space-y-4 px-4">
                        {education.map((edu: any, index: number) => (
                            <div key={index} className="no-break text-center">
                                <div className="font-bold text-lg">
                                    <EditableText
                                        value={edu.school || ''}
                                        onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                        isEditing={isEditing}
                                        placeholder="University"
                                    />
                                </div>
                                <div className="italic">
                                    <EditableText
                                        value={edu.degree || ''}
                                        onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Degree"
                                    />
                                </div>
                                <div className="text-sm text-gray-600">
                                    <EditableText
                                        value={edu.graduationDate || ''}
                                        onSave={(value) => onUpdate?.('education', 'graduationDate', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Year"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Teaching Experience */}
            {experience?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-center text-lg font-bold uppercase mb-4">Teaching Experience</h2>
                    <div className="space-y-6 px-4">
                        {experience.map((exp: any, index: number) => (
                            <div key={index} className="allow-break">
                                <div className="flex justify-between font-bold text-md mb-1">
                                    <h3>
                                        <EditableText
                                            value={exp.company || ''}
                                            onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                            isEditing={isEditing}
                                            placeholder="School"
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
                                <div className="italic mb-2">
                                    <EditableText
                                        value={exp.jobTitle || ''}
                                        onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Grade / Subject"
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

            {/* Certifications */}
            {certifications?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-center text-lg font-bold uppercase mb-4">Certifications</h2>
                    <div className="space-y-4 px-4">
                        {certifications.map((cert: any, index: number) => (
                            <div key={index} className="no-break text-center">
                                <div className="font-bold">
                                    <EditableText
                                        value={cert.name || ''}
                                        onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Certification"
                                    />
                                </div>
                                <div className="text-sm text-gray-600">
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

            {/* Skills */}
            {skills?.length > 0 && (
                <section className="mb-8 no-break px-4">
                    <h2 className="text-center text-lg font-bold uppercase mb-3">Skills</h2>
                    <div className="text-center text-sm">
                        <EditableText
                            value={skills.join(' • ')}
                            onSave={(value) => onUpdate?.('skills', '', value)}
                            isEditing={isEditing}
                            multiline
                            className="w-full"
                            placeholder="Classroom Management, Curriculum Design..."
                        />
                    </div>
                </section>
            )}

            {/* Languages */}
            {languages?.length > 0 && (
                <section className="mb-8 no-break px-4">
                    <h2 className="text-center text-lg font-bold uppercase mb-3">Languages</h2>
                    <div className="flex justify-center flex-wrap gap-4 text-sm">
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

export default PlainTeachingTemplate;
