
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface BoldDesignTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const BoldDesignTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['skills', 'experience', 'projects', 'education'],
    visibleSections
}: BoldDesignTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-sans text-black ${isPDFMode ? 'tight-spacing' : ''}`}>

            {/* Header */}
            <header className="p-10 border-b-8 border-black no-break">
                <h1 className="text-6xl font-black uppercase tracking-tighter mb-2 leading-none">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Your Name"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h1>
                <h2 className="text-2xl font-bold bg-black text-white inline-block px-4 py-1 transform -skew-x-12">
                    <EditableText
                        value={personalInfo?.jobTitle || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                        placeholder="Job Title"
                        isEditing={isEditing}
                        className="inline-block transform skew-x-12"
                    />
                </h2>

                <div className="flex flex-wrap gap-6 mt-6 text-sm font-bold">
                    {personalInfo?.email && (
                        <span className="flex items-center gap-2 border-b-2 border-black pb-1">
                            <Mail className="w-4 h-4" />
                            <EditableText
                                value={personalInfo.email}
                                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                isEditing={isEditing}
                                placeholder="Email"
                            />
                        </span>
                    )}
                    {personalInfo?.phone && (
                        <span className="flex items-center gap-2 border-b-2 border-black pb-1">
                            <Phone className="w-4 h-4" />
                            <EditableText
                                value={personalInfo.phone}
                                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                isEditing={isEditing}
                                placeholder="Phone"
                            />
                        </span>
                    )}
                    {personalInfo?.location && (
                        <span className="flex items-center gap-2 border-b-2 border-black pb-1">
                            <MapPin className="w-4 h-4" />
                            <EditableText
                                value={personalInfo.location}
                                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                isEditing={isEditing}
                                placeholder="Location"
                            />
                        </span>
                    )}
                </div>
            </header>

            <div className="p-10 grid grid-cols-12 gap-10">

                {/* Left Column */}
                <div className="col-span-4 space-y-10">

                    {/* Summary */}
                    {personalInfo?.summary && (visibleSections?.summary !== false) && (
                        <section className="no-break">
                            <h3 className="text-2xl font-black uppercase mb-4">
                                About
                            </h3>
                            <div className="text-sm font-medium leading-relaxed">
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

                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="no-break">
                            <h3 className="text-2xl font-black uppercase mb-4">
                                Skills
                            </h3>
                            <div className="flex flex-col gap-2">
                                {skills.map((skill: string, index: number) => (
                                    <span key={index} className="text-lg font-bold border-l-4 border-black pl-3">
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
                            <h3 className="text-2xl font-black uppercase mb-4">
                                Education
                            </h3>
                            <div className="space-y-6">
                                {education.map((edu: any, index: number) => (
                                    <div key={index}>
                                        <h4 className="font-bold text-lg leading-tight">
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="School"
                                            />
                                        </h4>
                                        <div className="text-sm font-medium mt-1">
                                            <EditableText
                                                value={edu.degree || ''}
                                                onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Degree"
                                            />
                                        </div>
                                        <div className="text-sm text-gray-500 font-bold">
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

                {/* Right Column */}
                <div className="col-span-8 space-y-10">

                    {/* Experience */}
                    {(visibleSections?.experience !== false) && experience?.length > 0 && (
                        <section className="section-break">
                            <h3 className="text-4xl font-black uppercase mb-8 border-b-4 border-black pb-2">
                                Experience
                            </h3>
                            <div className="space-y-8">
                                {experience.map((exp: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <div className="mb-2">
                                            <h4 className="font-black text-2xl">
                                                <EditableText
                                                    value={exp.jobTitle || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Job Title"
                                                />
                                            </h4>
                                            <div className="flex justify-between items-center mt-1">
                                                <span className="text-lg font-bold">
                                                    <EditableText
                                                        value={exp.company || ''}
                                                        onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                        isEditing={isEditing}
                                                        placeholder="Company"
                                                    />
                                                </span>
                                                <span className="text-sm font-bold bg-black text-white px-2 py-1">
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
                                        </div>
                                        <div className="text-sm font-medium leading-relaxed whitespace-pre-line pl-4 border-l-2 border-gray-300">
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
                            <h3 className="text-4xl font-black uppercase mb-8 border-b-4 border-black pb-2">
                                Projects
                            </h3>
                            <div className="grid grid-cols-1 gap-6">
                                {projects.map((project: any, index: number) => (
                                    <div key={index} className="allow-break border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                        <h4 className="font-black text-xl mb-2">
                                            <EditableText
                                                value={project.name || ''}
                                                onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Project Name"
                                            />
                                        </h4>
                                        <div className="text-sm font-medium leading-relaxed whitespace-pre-line">
                                            <EditableText
                                                value={project.description || ''}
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

                    {/* Awards */}
                    {(visibleSections?.awards !== false) && awards?.length > 0 && (
                        <section className="section-break">
                            <h3 className="text-4xl font-black uppercase mb-8 border-b-4 border-black pb-2">
                                Awards
                            </h3>
                            <div className="grid grid-cols-1 gap-6">
                                {awards.map((award: any, index: number) => (
                                    <div key={index} className="allow-break border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                        <h4 className="font-black text-xl mb-2">
                                            <EditableText
                                                value={award.title || ''}
                                                onSave={(value) => onUpdate?.('awards', 'title', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Award Title"
                                            />
                                        </h4>
                                        <div className="text-sm font-bold mb-2">
                                            <EditableText
                                                value={award.awarder || ''}
                                                onSave={(value) => onUpdate?.('awards', 'awarder', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Awarder"
                                            />
                                            {' | '}
                                            <EditableText
                                                value={award.date || ''}
                                                onSave={(value) => onUpdate?.('awards', 'date', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Date"
                                            />
                                        </div>
                                        <div className="text-sm font-medium leading-relaxed whitespace-pre-line">
                                            <EditableText
                                                value={award.summary || ''}
                                                onSave={(value) => onUpdate?.('awards', 'summary', value, index)}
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

                    {/* Publications */}
                    {(visibleSections?.publications !== false) && publications?.length > 0 && (
                        <section className="section-break">
                            <h3 className="text-4xl font-black uppercase mb-8 border-b-4 border-black pb-2">
                                Publications
                            </h3>
                            <div className="grid grid-cols-1 gap-6">
                                {publications.map((pub: any, index: number) => (
                                    <div key={index} className="allow-break border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                        <h4 className="font-black text-xl mb-2">
                                            <EditableText
                                                value={pub.name || ''}
                                                onSave={(value) => onUpdate?.('publications', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Publication Title"
                                            />
                                        </h4>
                                        <div className="text-sm font-bold mb-2">
                                            <EditableText
                                                value={pub.publisher || ''}
                                                onSave={(value) => onUpdate?.('publications', 'publisher', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Publisher"
                                            />
                                            {' | '}
                                            <EditableText
                                                value={pub.releaseDate || ''}
                                                onSave={(value) => onUpdate?.('publications', 'releaseDate', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Date"
                                            />
                                        </div>
                                        <div className="text-sm font-medium leading-relaxed whitespace-pre-line">
                                            <EditableText
                                                value={pub.summary || ''}
                                                onSave={(value) => onUpdate?.('publications', 'summary', value, index)}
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

                    {/* Volunteer */}
                    {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
                        <section className="section-break">
                            <h3 className="text-4xl font-black uppercase mb-8 border-b-4 border-black pb-2">
                                Volunteer
                            </h3>
                            <div className="space-y-8">
                                {volunteer.map((vol: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <div className="mb-2">
                                            <h4 className="font-black text-2xl">
                                                <EditableText
                                                    value={vol.position || ''}
                                                    onSave={(value) => onUpdate?.('volunteer', 'position', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Position"
                                                />
                                            </h4>
                                            <div className="flex justify-between items-center mt-1">
                                                <span className="text-lg font-bold">
                                                    <EditableText
                                                        value={vol.organization || ''}
                                                        onSave={(value) => onUpdate?.('volunteer', 'organization', value, index)}
                                                        isEditing={isEditing}
                                                        placeholder="Organization"
                                                    />
                                                </span>
                                                <span className="text-sm font-bold bg-black text-white px-2 py-1">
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
                                        </div>
                                        <div className="text-sm font-medium leading-relaxed whitespace-pre-line pl-4 border-l-2 border-gray-300">
                                            <EditableText
                                                value={vol.summary || ''}
                                                onSave={(value) => onUpdate?.('volunteer', 'summary', value, index)}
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

export default BoldDesignTemplate;
