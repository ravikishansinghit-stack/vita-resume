
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface ModernExecutiveTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const ModernExecutiveTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'experience', 'skills', 'education', 'projects'],
    visibleSections
}: ModernExecutiveTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-sans text-slate-800 ${isPDFMode ? 'tight-spacing' : ''}`}>
            <div className="grid grid-cols-12 min-h-[297mm]">

                {/* Sidebar */}
                <div className="col-span-4 bg-slate-900 text-white p-8">
                    <div className="mb-10 text-center">
                        <div className="w-24 h-24 bg-slate-700 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-slate-300">
                            {personalInfo?.fullName ? personalInfo.fullName.charAt(0) : 'Me'}
                        </div>
                    </div>

                    <div className="space-y-8">
                        {/* Contact */}
                        <section>
                            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">
                                Contact
                            </h3>
                            <div className="space-y-3 text-sm text-slate-300">
                                {personalInfo?.email && (
                                    <div className="flex items-center gap-3">
                                        <Mail className="w-4 h-4 text-slate-400" />
                                        <EditableText
                                            value={personalInfo.email}
                                            onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                            isEditing={isEditing}
                                            placeholder="Email"
                                        />
                                    </div>
                                )}
                                {personalInfo?.phone && (
                                    <div className="flex items-center gap-3">
                                        <Phone className="w-4 h-4 text-slate-400" />
                                        <EditableText
                                            value={personalInfo.phone}
                                            onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                            isEditing={isEditing}
                                            placeholder="Phone"
                                        />
                                    </div>
                                )}
                                {personalInfo?.location && (
                                    <div className="flex items-center gap-3">
                                        <MapPin className="w-4 h-4 text-slate-400" />
                                        <EditableText
                                            value={personalInfo.location}
                                            onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                            isEditing={isEditing}
                                            placeholder="Location"
                                        />
                                    </div>
                                )}
                                {personalInfo?.linkedIn && (
                                    <div className="flex items-center gap-3">
                                        <Linkedin className="w-4 h-4 text-slate-400" />
                                        <EditableText
                                            value={personalInfo.linkedIn}
                                            onSave={(value) => onUpdate?.('personalInfo', 'linkedIn', value)}
                                            isEditing={isEditing}
                                            placeholder="LinkedIn"
                                        />
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* Skills */}
                        {(visibleSections?.skills !== false) && skills?.length > 0 && (
                            <section>
                                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">
                                    Expertise
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {skills.map((skill: string, index: number) => (
                                        <span key={index} className="px-2 py-1 bg-slate-800 text-slate-200 text-xs rounded">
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
                            <section>
                                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">
                                    Education
                                </h3>
                                <div className="space-y-4">
                                    {education.map((edu: any, index: number) => (
                                        <div key={index}>
                                            <h4 className="font-bold text-white text-sm">
                                                <EditableText
                                                    value={edu.school || ''}
                                                    onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="School"
                                                />
                                            </h4>
                                            <div className="text-slate-400 text-xs mb-1">
                                                <EditableText
                                                    value={edu.degree || ''}
                                                    onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Degree"
                                                />
                                            </div>
                                            <div className="text-slate-500 text-xs">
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
                </div>

                {/* Main Content */}
                <div className="col-span-8 p-10">

                    {/* Header */}
                    <header className="mb-10 border-b border-slate-200 pb-6 no-break">
                        <h1 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">
                            <EditableText
                                value={personalInfo?.fullName || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                                placeholder="Your Name"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h1>
                        <h2 className="text-xl text-slate-500 font-medium uppercase tracking-wide">
                            <EditableText
                                value={personalInfo?.jobTitle || ''}
                                onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                                placeholder="Job Title"
                                isEditing={isEditing}
                                className="inline-block"
                            />
                        </h2>
                    </header>

                    {/* Summary */}
                    {personalInfo?.summary && (visibleSections?.summary !== false) && (
                        <section className="mb-10 no-break">
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                                Executive Profile
                            </h3>
                            <div className="text-slate-700 leading-relaxed text-lg">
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
                        <section className="mb-10 section-break">
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">
                                Professional Experience
                            </h3>
                            <div className="space-y-8">
                                {experience.map((exp: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <div className="flex justify-between items-baseline mb-2">
                                            <h4 className="font-bold text-xl text-slate-900">
                                                <EditableText
                                                    value={exp.jobTitle || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Job Title"
                                                />
                                            </h4>
                                            <span className="text-sm font-medium text-slate-500">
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
                                        <div className="text-slate-600 font-medium mb-3 text-lg">
                                            <EditableText
                                                value={exp.company || ''}
                                                onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Company"
                                            />
                                        </div>
                                        <div className="text-slate-600 leading-relaxed whitespace-pre-line">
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

                </div>
            </div>
        </div>
    );
};

export default ModernExecutiveTemplate;
