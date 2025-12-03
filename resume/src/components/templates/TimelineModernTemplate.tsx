import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface TimelineModernTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const TimelineModernTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    visibleSections
}: TimelineModernTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-sans text-gray-900 ${isPDFMode ? 'tight-spacing' : ''}`}>

            <header className="bg-purple-600 text-white p-8 no-break">
                <h1 className="text-4xl font-bold mb-2">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Your Name"
                        isEditing={isEditing}
                    />
                </h1>
                <h2 className="text-xl text-purple-200 mb-4">
                    <EditableText
                        value={personalInfo?.jobTitle || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                        placeholder="Job Title"
                        isEditing={isEditing}
                    />
                </h2>
                <div className="flex gap-4 text-sm flex-wrap">
                    {personalInfo?.email && (
                        <span><EditableText value={personalInfo.email} onSave={(value) => onUpdate?.('personalInfo', 'email', value)} isEditing={isEditing} placeholder="Email" /></span>
                    )}
                    {personalInfo?.phone && (
                        <span><EditableText value={personalInfo.phone} onSave={(value) => onUpdate?.('personalInfo', 'phone', value)} isEditing={isEditing} placeholder="Phone" /></span>
                    )}
                    {personalInfo?.location && (
                        <span><EditableText value={personalInfo.location} onSave={(value) => onUpdate?.('personalInfo', 'location', value)} isEditing={isEditing} placeholder="Location" /></span>
                    )}
                </div>
            </header>

            <div className="p-8">
                {/* Summary */}
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8">
                        <h3 className="text-xl font-bold text-purple-600 mb-2">Profile</h3>
                        <div className="text-gray-700 leading-relaxed">
                            <EditableText value={personalInfo.summary} onSave={(value) => onUpdate?.('personalInfo', 'summary', value)} multiline isEditing={isEditing} placeholder="Professional summary..." />
                        </div>
                    </section>
                )}

                {/* Experience Timeline */}
                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-xl font-bold text-purple-600 mb-6">Experience Timeline</h3>
                        <div className="border-l-4 border-purple-200 pl-8 space-y-8">
                            {experience.map((exp: any, index: number) => (
                                <div key={index} className="relative">
                                    <div className="absolute -left-[42px] top-2 w-6 h-6 bg-purple-600 rounded-full border-4 border-white"></div>
                                    <h4 className="font-bold text-lg">
                                        <EditableText value={exp.jobTitle || ''} onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)} isEditing={isEditing} placeholder="Job Title" />
                                    </h4>
                                    <div className="text-purple-600 font-medium">
                                        <EditableText value={exp.company || ''} onSave={(value) => onUpdate?.('experience', 'company', value, index)} isEditing={isEditing} placeholder="Company" />
                                    </div>
                                    <div className="text-sm text-gray-500 mb-2">
                                        <EditableText value={exp.startDate || ''} onSave={(value) => onUpdate?.('experience', 'startDate', value, index)} isEditing={isEditing} placeholder="Start" />
                                        {' - '}
                                        {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(value) => onUpdate?.('experience', 'endDate', value, index)} isEditing={isEditing} placeholder="End" />}
                                    </div>
                                    <div className="text-gray-700 whitespace-pre-line">
                                        <EditableText value={exp.description || ''} onSave={(value) => onUpdate?.('experience', 'description', value, index)} multiline isEditing={isEditing} className="w-full" placeholder="Description..." />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-xl font-bold text-purple-600 mb-4">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill: string, index: number) => (
                                    <span key={index} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                                        <EditableText value={skill} onSave={(value) => { const updatedSkills = [...skills]; updatedSkills[index] = value; onUpdate?.('skills', '', updatedSkills.join(',')); }} isEditing={isEditing} placeholder="Skill" />
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Education */}
                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section>
                            <h3 className="text-xl font-bold text-purple-600 mb-4">Education</h3>
                            {education.map((edu: any, index: number) => (
                                <div key={index} className="mb-4 border-l-2 border-purple-200 pl-3">
                                    <h4 className="font-bold"><EditableText value={edu.school || ''} onSave={(value) => onUpdate?.('education', 'school', value, index)} isEditing={isEditing} placeholder="School" /></h4>
                                    <div className="text-sm text-purple-600"><EditableText value={edu.degree || ''} onSave={(value) => onUpdate?.('education', 'degree', value, index)} isEditing={isEditing} placeholder="Degree" /></div>
                                    <div className="text-xs text-gray-500"><EditableText value={edu.graduationDate || ''} onSave={(value) => onUpdate?.('education', 'graduationDate', value, index)} isEditing={isEditing} placeholder="Year" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                {/* Projects */}
                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mt-8">
                        <h3 className="text-xl font-bold text-purple-600 mb-4">Projects</h3>
                        <div className="grid grid-cols-2 gap-6">
                            {projects.map((proj: any, index: number) => (
                                <div key={index} className="bg-gray-50 p-4 rounded-lg border border-purple-100">
                                    <h4 className="font-bold text-purple-700"><EditableText value={proj.name || ''} onSave={(value) => onUpdate?.('projects', 'name', value, index)} isEditing={isEditing} placeholder="Project Name" /></h4>
                                    <div className="text-sm text-gray-600 mt-1"><EditableText value={proj.description || ''} onSave={(value) => onUpdate?.('projects', 'description', value, index)} multiline isEditing={isEditing} placeholder="Project description..." /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8 mt-8">
                    {/* Languages */}
                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section>
                            <h3 className="text-xl font-bold text-purple-600 mb-4">Languages</h3>
                            <div className="space-y-2">
                                {languages.map((lang: any, index: number) => (
                                    <div key={index} className="flex justify-between border-b border-gray-100 pb-1">
                                        <span className="font-medium"><EditableText value={lang.language || ''} onSave={(value) => onUpdate?.('languages', 'language', value, index)} isEditing={isEditing} placeholder="Language" /></span>
                                        <span className="text-gray-500 text-sm"><EditableText value={lang.proficiency || ''} onSave={(value) => onUpdate?.('languages', 'proficiency', value, index)} isEditing={isEditing} placeholder="Level" /></span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Certifications */}
                    {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                        <section>
                            <h3 className="text-xl font-bold text-purple-600 mb-4">Certifications</h3>
                            <div className="space-y-3">
                                {certifications.map((cert: any, index: number) => (
                                    <div key={index}>
                                        <div className="font-bold text-sm"><EditableText value={cert.name || ''} onSave={(value) => onUpdate?.('certifications', 'name', value, index)} isEditing={isEditing} placeholder="Certificate" /></div>
                                        <div className="text-xs text-gray-500"><EditableText value={cert.issuer || ''} onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)} isEditing={isEditing} placeholder="Issuer" /></div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Awards & Volunteer */}
                <div className="grid grid-cols-2 gap-8 mt-8">
                    {(visibleSections?.awards !== false) && awards?.length > 0 && (
                        <section>
                            <h3 className="text-xl font-bold text-purple-600 mb-4">Awards</h3>
                            {awards.map((award: any, index: number) => (
                                <div key={index} className="mb-2">
                                    <div className="font-bold text-sm"><EditableText value={award.title || ''} onSave={(value) => onUpdate?.('awards', 'title', value, index)} isEditing={isEditing} placeholder="Award" /></div>
                                    <div className="text-xs text-gray-500"><EditableText value={award.issuer || ''} onSave={(value) => onUpdate?.('awards', 'issuer', value, index)} isEditing={isEditing} placeholder="Issuer" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
                        <section>
                            <h3 className="text-xl font-bold text-purple-600 mb-4">Volunteer</h3>
                            {volunteer.map((vol: any, index: number) => (
                                <div key={index} className="mb-2">
                                    <div className="font-bold text-sm"><EditableText value={vol.role || ''} onSave={(value) => onUpdate?.('volunteer', 'role', value, index)} isEditing={isEditing} placeholder="Role" /></div>
                                    <div className="text-xs text-purple-600"><EditableText value={vol.organization || ''} onSave={(value) => onUpdate?.('volunteer', 'organization', value, index)} isEditing={isEditing} placeholder="Organization" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TimelineModernTemplate;
