
import { Mail, Phone, MapPin, Globe, Linkedin, Plus } from "lucide-react";
import EditableText from "../EditableText";

interface MedicalProfessionalTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const MedicalProfessionalTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'experience', 'education', 'certifications', 'skills'],
    visibleSections
}: MedicalProfessionalTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-sans text-slate-700 ${isPDFMode ? 'tight-spacing' : ''}`}>

            {/* Header */}
            <header className="bg-cyan-50 border-b-4 border-cyan-500 p-8 no-break">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl font-bold text-cyan-900 mb-2">
                            <EditableText
                                value={personalInfo?.fullName || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                                placeholder="Your Name"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h1>
                        <h2 className="text-xl text-cyan-700 font-medium">
                            <EditableText
                                value={personalInfo?.jobTitle || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                                placeholder="Medical Professional Title"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h2>
                    </div>
                    <div className="text-cyan-500">
                        <Plus className="w-12 h-12 opacity-20" />
                    </div>
                </div>

                <div className="flex flex-wrap gap-6 mt-6 text-sm text-cyan-800 font-medium">
                    {personalInfo?.email && (
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            <EditableText
                                value={personalInfo.email}
                                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                isEditing={isEditing}
                                placeholder="Email"
                            />
                        </div>
                    )}
                    {personalInfo?.phone && (
                        <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            <EditableText
                                value={personalInfo.phone}
                                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                isEditing={isEditing}
                                placeholder="Phone"
                            />
                        </div>
                    )}
                    {personalInfo?.location && (
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <EditableText
                                value={personalInfo.location}
                                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                isEditing={isEditing}
                                placeholder="Location"
                            />
                        </div>
                    )}
                </div>
            </header>

            <div className="p-8 grid grid-cols-12 gap-8">

                {/* Main Column */}
                <div className="col-span-8 space-y-8">

                    {/* Summary */}
                    {personalInfo?.summary && (visibleSections?.summary !== false) && (
                        <section className="no-break">
                            <h3 className="text-lg font-bold text-cyan-900 uppercase tracking-wide border-b border-cyan-200 pb-2 mb-4">
                                Professional Summary
                            </h3>
                            <div className="text-slate-600 leading-relaxed">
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
                            <h3 className="text-lg font-bold text-cyan-900 uppercase tracking-wide border-b border-cyan-200 pb-2 mb-4">
                                Clinical Experience
                            </h3>
                            <div className="space-y-6">
                                {experience.map((exp: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h4 className="font-bold text-lg text-slate-800">
                                                <EditableText
                                                    value={exp.jobTitle || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Job Title"
                                                />
                                            </h4>
                                            <span className="text-sm font-medium text-cyan-600">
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
                                        <div className="text-slate-600 font-medium mb-2">
                                            <EditableText
                                                value={exp.company || ''}
                                                onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Facility / Hospital"
                                            />
                                        </div>
                                        <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line pl-4 border-l-2 border-cyan-100">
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

                    {/* Education */}
                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-lg font-bold text-cyan-900 uppercase tracking-wide border-b border-cyan-200 pb-2 mb-4">
                                Education
                            </h3>
                            <div className="space-y-4">
                                {education.map((edu: any, index: number) => (
                                    <div key={index}>
                                        <h4 className="font-bold text-slate-800">
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="School"
                                            />
                                        </h4>
                                        <div className="text-cyan-700 font-medium">
                                            <EditableText
                                                value={edu.degree || ''}
                                                onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Degree"
                                            />
                                        </div>
                                        <div className="text-slate-500 text-sm">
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
                </div>

                {/* Sidebar */}
                <div className="col-span-4 space-y-8">

                    {/* Certifications */}
                    {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                        <section className="no-break bg-cyan-50 p-6 rounded-lg">
                            <h3 className="text-lg font-bold text-cyan-900 uppercase tracking-wide mb-4">
                                Certifications
                            </h3>
                            <div className="space-y-4">
                                {certifications.map((cert: any, index: number) => (
                                    <div key={index}>
                                        <div className="font-bold text-slate-800 text-sm">
                                            <EditableText
                                                value={cert.name || ''}
                                                onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Certification"
                                            />
                                        </div>
                                        <div className="text-slate-500 text-xs">
                                            <EditableText
                                                value={cert.issuer || ''}
                                                onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Issuer"
                                            />
                                        </div>
                                        <div className="text-slate-400 text-xs">
                                            <EditableText
                                                value={cert.date || ''}
                                                onSave={(value) => onUpdate?.('certifications', 'date', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Date"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-lg font-bold text-cyan-900 uppercase tracking-wide border-b border-cyan-200 pb-2 mb-4">
                                Clinical Skills
                            </h3>
                            <ul className="space-y-2">
                                {skills.map((skill: string, index: number) => (
                                    <li key={index} className="flex items-start gap-2 text-sm text-slate-700">
                                        <span className="text-cyan-500 mt-1">•</span>
                                        <EditableText
                                            value={skill}
                                            onSave={(value) => {
                                                const updatedSkills = [...skills];
                                                updatedSkills[index] = value;
                                                onUpdate?.('skills', '', updatedSkills.join(','));
                                            }}
                                            isEditing={isEditing}
                                            placeholder="Skill"
                                            className="inline-block"
                                        />
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MedicalProfessionalTemplate;
