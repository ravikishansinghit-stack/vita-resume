import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface CompactModernTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const CompactModernTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    visibleSections
}: CompactModernTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-sans text-gray-800 ${isPDFMode ? 'tight-spacing' : ''}`}>

            {/* Compact Header */}
            <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-6 no-break">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold mb-1">
                            <EditableText
                                value={personalInfo?.fullName || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                                placeholder="Your Name"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h1>
                        <h2 className="text-lg text-emerald-100">
                            <EditableText
                                value={personalInfo?.jobTitle || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                                placeholder="Job Title"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h2>
                    </div>
                    <div className="text-right text-sm space-y-1">
                        {personalInfo?.email && (
                            <div className="flex items-center justify-end gap-2">
                                <EditableText
                                    value={personalInfo.email}
                                    onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                    isEditing={isEditing}
                                    placeholder="Email"
                                />
                                <Mail className="w-3 h-3" />
                            </div>
                        )}
                        {personalInfo?.phone && (
                            <div className="flex items-center justify-end gap-2">
                                <EditableText
                                    value={personalInfo.phone}
                                    onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                    isEditing={isEditing}
                                    placeholder="Phone"
                                />
                                <Phone className="w-3 h-3" />
                            </div>
                        )}
                        {personalInfo?.location && (
                            <div className="flex items-center justify-end gap-2">
                                <EditableText
                                    value={personalInfo.location}
                                    onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                    isEditing={isEditing}
                                    placeholder="Location"
                                />
                                <MapPin className="w-3 h-3" />
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="px-8 py-6 grid grid-cols-3 gap-6">

                {/* Main Column */}
                <div className="col-span-2 space-y-5">

                    {/* Summary */}
                    {personalInfo?.summary && (visibleSections?.summary !== false) && (
                        <section className="no-break">
                            <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-2 border-b border-emerald-200 pb-1">
                                Profile
                            </h3>
                            <div className="text-gray-700 text-sm leading-snug">
                                <EditableText
                                    value={personalInfo.summary}
                                    onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                                    multiline
                                    isEditing={isEditing}
                                    className="inline-block w-full"
                                    placeholder="Professional summary..."
                                />
                            </div>
                        </section>
                    )}

                    {/* Experience */}
                    {(visibleSections?.experience !== false) && experience?.length > 0 && (
                        <section className="section-break">
                            <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-3 border-b border-emerald-200 pb-1">
                                Experience
                            </h3>
                            <div className="space-y-4">
                                {experience.map((exp: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h4 className="font-bold text-gray-900">
                                                <EditableText
                                                    value={exp.jobTitle || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Job Title"
                                                />
                                            </h4>
                                            <span className="text-xs text-gray-500">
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
                                        <div className="text-emerald-600 text-sm font-medium mb-1">
                                            <EditableText
                                                value={exp.company || ''}
                                                onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Company"
                                            />
                                        </div>
                                        <div className="text-gray-600 text-xs leading-snug whitespace-pre-line">
                                            <EditableText
                                                value={exp.description || ''}
                                                onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                                                multiline
                                                isEditing={isEditing}
                                                className="w-full"
                                                placeholder="Description..."
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Projects */}
                    {(visibleSections?.projects !== false) && projects?.length > 0 && (
                        <section className="section-break">
                            <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-3 border-b border-emerald-200 pb-1">
                                Projects
                            </h3>
                            <div className="space-y-3">
                                {projects.map((proj: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <h4 className="font-bold text-gray-900 text-sm">
                                            <EditableText
                                                value={proj.name || ''}
                                                onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Project Name"
                                            />
                                        </h4>
                                        <div className="text-gray-600 text-xs leading-snug">
                                            <EditableText
                                                value={proj.description || ''}
                                                onSave={(value) => onUpdate?.('projects', 'description', value, index)}
                                                multiline
                                                isEditing={isEditing}
                                                className="w-full"
                                                placeholder="Project description..."
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Volunteer */}
                    {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
                        <section className="section-break">
                            <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-3 border-b border-emerald-200 pb-1">
                                Volunteer
                            </h3>
                            <div className="space-y-3">
                                {volunteer.map((vol: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <div className="flex justify-between items-baseline">
                                            <h4 className="font-bold text-gray-900 text-sm">
                                                <EditableText
                                                    value={vol.role || ''}
                                                    onSave={(value) => onUpdate?.('volunteer', 'role', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Role"
                                                />
                                            </h4>
                                            <div className="text-emerald-600 text-xs">
                                                <EditableText
                                                    value={vol.organization || ''}
                                                    onSave={(value) => onUpdate?.('volunteer', 'organization', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Organization"
                                                />
                                            </div>
                                        </div>
                                        <div className="text-gray-600 text-xs leading-snug">
                                            <EditableText
                                                value={vol.description || ''}
                                                onSave={(value) => onUpdate?.('volunteer', 'description', value, index)}
                                                multiline
                                                isEditing={isEditing}
                                                className="w-full"
                                                placeholder="Description..."
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Sidebar */}
                <div className="col-span-1 space-y-5">

                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-2 border-b border-emerald-200 pb-1">
                                Skills
                            </h3>
                            <div className="flex flex-wrap gap-1">
                                {skills.map((skill: string, index: number) => (
                                    <span key={index} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs rounded">
                                        <EditableText
                                            value={skill}
                                            onSave={(value) => {
                                                const updatedSkills = [...skills];
                                                updatedSkills[index] = value;
                                                onUpdate?.('skills', '', updatedSkills.join(','));
                                            }}
                                            isEditing={isEditing}
                                            placeholder="Skill"
                                        />
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Education */}
                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-2 border-b border-emerald-200 pb-1">
                                Education
                            </h3>
                            <div className="space-y-3">
                                {education.map((edu: any, index: number) => (
                                    <div key={index}>
                                        <h4 className="font-bold text-gray-800 text-sm">
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="School"
                                            />
                                        </h4>
                                        <div className="text-emerald-600 text-xs">
                                            <EditableText
                                                value={edu.degree || ''}
                                                onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Degree"
                                            />
                                        </div>
                                        <div className="text-gray-500 text-xs">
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

                    {/* Certifications */}
                    {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-2 border-b border-emerald-200 pb-1">
                                Certifications
                            </h3>
                            <div className="space-y-2">
                                {certifications.map((cert: any, index: number) => (
                                    <div key={index}>
                                        <div className="font-bold text-gray-800 text-xs">
                                            <EditableText
                                                value={cert.name || ''}
                                                onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Certificate"
                                            />
                                        </div>
                                        <div className="text-gray-500 text-xs">
                                            <EditableText
                                                value={cert.issuer || ''}
                                                onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Issuer"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Languages */}
                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-2 border-b border-emerald-200 pb-1">
                                Languages
                            </h3>
                            <div className="space-y-1">
                                {languages.map((lang: any, index: number) => (
                                    <div key={index} className="flex justify-between text-xs">
                                        <span className="font-medium text-gray-800">
                                            <EditableText
                                                value={lang.language || ''}
                                                onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Language"
                                            />
                                        </span>
                                        <span className="text-gray-500">
                                            <EditableText
                                                value={lang.proficiency || ''}
                                                onSave={(value) => onUpdate?.('languages', 'proficiency', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Level"
                                            />
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Awards */}
                    {(visibleSections?.awards !== false) && awards?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-2 border-b border-emerald-200 pb-1">
                                Awards
                            </h3>
                            <div className="space-y-2">
                                {awards.map((award: any, index: number) => (
                                    <div key={index}>
                                        <div className="font-bold text-gray-800 text-xs">
                                            <EditableText
                                                value={award.title || ''}
                                                onSave={(value) => onUpdate?.('awards', 'title', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Award"
                                            />
                                        </div>
                                        <div className="text-gray-500 text-xs">
                                            <EditableText
                                                value={award.issuer || ''}
                                                onSave={(value) => onUpdate?.('awards', 'issuer', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Issuer"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CompactModernTemplate;
