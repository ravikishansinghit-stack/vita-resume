import React from 'react';
import EditableText from "../EditableText";

interface PlainMedicalTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
}

const PlainMedicalTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'education', 'experience', 'certifications', 'skills', 'languages']
}: PlainMedicalTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white p-10 shadow-lg min-h-[297mm] resume-wrapper font-sans text-gray-900 ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header */}
            <header className="border-b-4 border-gray-800 pb-6 mb-8 no-break">
                <h1 className="text-4xl font-bold mb-2 text-gray-900">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Your Name, M.D."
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
                <div className="text-md text-gray-600 flex flex-wrap gap-x-6 gap-y-2">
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

            {/* Education - Critical for Medical */}
            {education?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-xl font-bold uppercase text-gray-800 mb-4">Education & Training</h2>
                    <div className="space-y-4">
                        {education.map((edu: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between font-bold text-lg">
                                    <h3>
                                        <EditableText
                                            value={edu.school || ''}
                                            onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Medical School / Hospital"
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
                                <div className="text-gray-700 font-medium">
                                    <EditableText
                                        value={edu.degree || ''}
                                        onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Degree / Residency"
                                    />
                                </div>
                                {edu.description && (
                                    <div className="text-sm text-gray-600 mt-1">
                                        <EditableText
                                            value={edu.description}
                                            onSave={(value) => onUpdate?.('education', 'description', value, index)}
                                            multiline
                                            isEditing={isEditing}
                                            className="w-full"
                                            placeholder="Details..."
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Clinical Experience */}
            {experience?.length > 0 && (
                <section className="mb-8 section-break">
                    <h2 className="text-xl font-bold uppercase text-gray-800 mb-4">Clinical Experience</h2>
                    <div className="space-y-6">
                        {experience.map((exp: any, index: number) => (
                            <div key={index} className="allow-break pl-4 border-l-2 border-gray-300">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-lg">
                                        <EditableText
                                            value={exp.jobTitle || ''}
                                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Role"
                                        />
                                    </h3>
                                    <span className="text-sm font-medium text-gray-600">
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
                                        placeholder="Hospital / Clinic"
                                    />
                                    {exp.location && (
                                        <span className="font-normal text-gray-500">, {exp.location}</span>
                                    )}
                                </div>
                                <div className="text-sm leading-relaxed">
                                    <EditableText
                                        value={exp.description || ''}
                                        onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                                        multiline
                                        isEditing={isEditing}
                                        className="w-full whitespace-pre-line"
                                        placeholder="Clinical responsibilities..."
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
                    <h2 className="text-xl font-bold uppercase text-gray-800 mb-4">Licensure & Certifications</h2>
                    <div className="space-y-3">
                        {certifications.map((cert: any, index: number) => (
                            <div key={index} className="no-break">
                                <div className="flex justify-between font-bold">
                                    <h3>
                                        <EditableText
                                            value={cert.name || ''}
                                            onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Certification Name"
                                        />
                                    </h3>
                                    <span className="text-sm font-normal">
                                        <EditableText
                                            value={cert.date || ''}
                                            onSave={(value) => onUpdate?.('certifications', 'date', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Date"
                                        />
                                    </span>
                                </div>
                                <div className="text-sm text-gray-600">
                                    <EditableText
                                        value={cert.issuer || ''}
                                        onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Issuing Board"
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
                    <h2 className="text-xl font-bold uppercase text-gray-800 mb-4">Skills</h2>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        {skills.map((skill: string, index: number) => (
                            <div key={index} className="flex items-center">
                                <span className="w-2 h-2 bg-gray-800 rounded-full mr-2"></span>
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

            {/* Languages */}
            {languages?.length > 0 && (
                <section className="mb-8 no-break">
                    <h2 className="text-xl font-bold uppercase text-gray-800 mb-4">Languages</h2>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        {languages.map((lang: any, index: number) => (
                            <div key={index} className="flex justify-between">
                                <span className="font-bold">
                                    <EditableText
                                        value={lang.language || ''}
                                        onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                                        isEditing={isEditing}
                                        placeholder="Language"
                                    />
                                </span>
                                <span className="italic text-gray-600">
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

export default PlainMedicalTemplate;
