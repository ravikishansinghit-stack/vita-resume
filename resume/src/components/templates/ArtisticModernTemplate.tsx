
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface ArtisticModernTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const ArtisticModernTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['summary', 'skills', 'experience', 'projects', 'education'],
    visibleSections
}: ArtisticModernTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-stone-50 min-h-[297mm] resume-wrapper font-sans text-stone-800 ${isPDFMode ? 'tight-spacing' : ''}`}>

            <div className="grid grid-cols-12 min-h-[297mm]">

                {/* Left Sidebar - Dark */}
                <div className="col-span-4 bg-stone-900 text-stone-300 p-8 flex flex-col justify-between">
                    <div>
                        {/* Header in Sidebar */}
                        <header className="mb-12">
                            <h1 className="text-4xl font-light text-white mb-2 leading-tight tracking-wide">
                                <EditableText
                                    value={personalInfo?.fullName || ''}
                                    onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                                    placeholder="Your Name"
                                    isEditing={isEditing}
                                    className="inline-block"
                                />
                            </h1>
                            <h2 className="text-sm text-stone-400 uppercase tracking-widest mb-8 border-b border-stone-700 pb-4">
                                <EditableText
                                    value={personalInfo?.jobTitle || ''}
                                    onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                                    placeholder="Job Title"
                                    isEditing={isEditing}
                                    className="inline-block"
                                />
                            </h2>

                            <div className="space-y-4 text-xs font-light tracking-wide">
                                {personalInfo?.email && (
                                    <div className="block">
                                        <span className="text-stone-500 block mb-1 uppercase text-[10px]">Email</span>
                                        <EditableText
                                            value={personalInfo.email}
                                            onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                                            isEditing={isEditing}
                                            placeholder="Email"
                                        />
                                    </div>
                                )}
                                {personalInfo?.phone && (
                                    <div className="block">
                                        <span className="text-stone-500 block mb-1 uppercase text-[10px]">Phone</span>
                                        <EditableText
                                            value={personalInfo.phone}
                                            onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                                            isEditing={isEditing}
                                            placeholder="Phone"
                                        />
                                    </div>
                                )}
                                {personalInfo?.location && (
                                    <div className="block">
                                        <span className="text-stone-500 block mb-1 uppercase text-[10px]">Location</span>
                                        <EditableText
                                            value={personalInfo.location}
                                            onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                                            isEditing={isEditing}
                                            placeholder="Location"
                                        />
                                    </div>
                                )}
                                {personalInfo?.portfolio && (
                                    <div className="block">
                                        <span className="text-stone-500 block mb-1 uppercase text-[10px]">Portfolio</span>
                                        <EditableText
                                            value={personalInfo.portfolio}
                                            onSave={(value) => onUpdate?.('personalInfo', 'portfolio', value)}
                                            isEditing={isEditing}
                                            placeholder="Portfolio"
                                        />
                                    </div>
                                )}
                            </div>
                        </header>

                        {/* Skills */}
                        {(visibleSections?.skills !== false) && skills?.length > 0 && (
                            <section className="mb-12">
                                <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">
                                    Skills
                                </h3>
                                <div className="space-y-2">
                                    {skills.map((skill: string, index: number) => (
                                        <div key={index} className="text-sm border-b border-stone-800 pb-1">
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
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Education */}
                        {(visibleSections?.education !== false) && education?.length > 0 && (
                            <section>
                                <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">
                                    Education
                                </h3>
                                <div className="space-y-6">
                                    {education.map((edu: any, index: number) => (
                                        <div key={index}>
                                            <h4 className="font-medium text-white text-sm">
                                                <EditableText
                                                    value={edu.school || ''}
                                                    onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="School"
                                                />
                                            </h4>
                                            <div className="text-stone-500 text-xs italic mb-1">
                                                <EditableText
                                                    value={edu.degree || ''}
                                                    onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Degree"
                                                />
                                            </div>
                                            <div className="text-stone-600 text-[10px]">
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

                {/* Main Content - Light */}
                <div className="col-span-8 p-12 pt-20">

                    {/* Summary */}
                    {personalInfo?.summary && (visibleSections?.summary !== false) && (
                        <section className="mb-16 no-break">
                            <div className="text-stone-600 leading-loose text-lg font-light italic border-l-4 border-stone-300 pl-6">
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
                        <section className="mb-16 section-break">
                            <h3 className="text-3xl font-thin text-stone-900 mb-8">
                                Experience
                            </h3>
                            <div className="space-y-12">
                                {experience.map((exp: any, index: number) => (
                                    <div key={index} className="allow-break group">
                                        <div className="flex flex-col mb-2">
                                            <span className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-1">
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
                                            <h4 className="font-bold text-xl text-stone-800">
                                                <EditableText
                                                    value={exp.jobTitle || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Job Title"
                                                />
                                            </h4>
                                            <div className="text-stone-500 font-medium">
                                                <EditableText
                                                    value={exp.company || ''}
                                                    onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Company"
                                                />
                                            </div>
                                        </div>
                                        <div className="text-stone-600 leading-relaxed whitespace-pre-line font-light">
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
                            <h3 className="text-3xl font-thin text-stone-900 mb-8">
                                Projects
                            </h3>
                            <div className="grid grid-cols-1 gap-8">
                                {projects.map((project: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <h4 className="font-bold text-lg text-stone-800 mb-1">
                                            <EditableText
                                                value={project.name || ''}
                                                onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Project Name"
                                            />
                                        </h4>
                                        <div className="text-stone-600 leading-relaxed whitespace-pre-line font-light text-sm">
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
                            <h3 className="text-3xl font-thin text-stone-900 mb-8">
                                Awards
                            </h3>
                            <div className="grid grid-cols-1 gap-8">
                                {awards.map((award: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <h4 className="font-bold text-lg text-stone-800 mb-1">
                                            <EditableText
                                                value={award.title || ''}
                                                onSave={(value) => onUpdate?.('awards', 'title', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Award Title"
                                            />
                                        </h4>
                                        <div className="text-stone-500 font-medium mb-2">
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
                                        <div className="text-stone-600 leading-relaxed whitespace-pre-line font-light text-sm">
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
                            <h3 className="text-3xl font-thin text-stone-900 mb-8">
                                Publications
                            </h3>
                            <div className="grid grid-cols-1 gap-8">
                                {publications.map((pub: any, index: number) => (
                                    <div key={index} className="allow-break">
                                        <h4 className="font-bold text-lg text-stone-800 mb-1">
                                            <EditableText
                                                value={pub.name || ''}
                                                onSave={(value) => onUpdate?.('publications', 'name', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Publication Title"
                                            />
                                        </h4>
                                        <div className="text-stone-500 font-medium mb-2">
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
                                        <div className="text-stone-600 leading-relaxed whitespace-pre-line font-light text-sm">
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
                            <h3 className="text-3xl font-thin text-stone-900 mb-8">
                                Volunteer
                            </h3>
                            <div className="space-y-12">
                                {volunteer.map((vol: any, index: number) => (
                                    <div key={index} className="allow-break group">
                                        <div className="flex flex-col mb-2">
                                            <span className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-1">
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
                                            <h4 className="font-bold text-xl text-stone-800">
                                                <EditableText
                                                    value={vol.position || ''}
                                                    onSave={(value) => onUpdate?.('volunteer', 'position', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Position"
                                                />
                                            </h4>
                                            <div className="text-stone-500 font-medium">
                                                <EditableText
                                                    value={vol.organization || ''}
                                                    onSave={(value) => onUpdate?.('volunteer', 'organization', value, index)}
                                                    isEditing={isEditing}
                                                    placeholder="Organization"
                                                />
                                            </div>
                                        </div>
                                        <div className="text-stone-600 leading-relaxed whitespace-pre-line font-light">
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

export default ArtisticModernTemplate;
