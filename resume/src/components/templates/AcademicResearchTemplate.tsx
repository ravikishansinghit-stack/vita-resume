
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface AcademicResearchTemplateProps {
    data: any;
    onUpdate?: (section: string, field: string, value: string, index?: number) => void;
    isEditing?: boolean;
    isPDFMode?: boolean;
    sectionOrder?: string[];
    visibleSections?: Record<string, boolean>;
}

const AcademicResearchTemplate = ({
    data,
    onUpdate,
    isEditing = false,
    isPDFMode = false,
    sectionOrder = ['education', 'experience', 'projects', 'skills'],
    visibleSections
}: AcademicResearchTemplateProps) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] resume-wrapper font-serif text-gray-900 ${isPDFMode ? 'tight-spacing' : ''}`}>

            {/* Header */}
            <header className="text-center mb-8 no-break pt-10 px-10 border-b border-gray-300 pb-6">
                <h1 className="text-3xl font-bold mb-2">
                    <EditableText
                        value={personalInfo?.fullName || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                        placeholder="Your Name"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </h1>
                <div className="text-lg italic mb-4 text-gray-700">
                    <EditableText
                        value={personalInfo?.jobTitle || ''}
                        onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                        placeholder="Academic Title / Research Interest"
                        isEditing={isEditing}
                        className="inline-block"
                    />
                </div>

                <div className="text-sm text-gray-600">
                    <div className="flex justify-center flex-wrap gap-x-4">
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
                        {personalInfo?.portfolio && (
                            <span>
                                <EditableText
                                    value={personalInfo.portfolio}
                                    onSave={(value) => onUpdate?.('personalInfo', 'portfolio', value)}
                                    isEditing={isEditing}
                                    placeholder="Website / Portfolio"
                                />
                            </span>
                        )}
                    </div>
                </div>
            </header>

            <div className="px-10 pb-10">

                {/* Education */}
                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section className="mb-8 no-break">
                        <h3 className="font-bold uppercase border-b border-gray-300 mb-4 text-sm tracking-wider">
                            Education
                        </h3>
                        <div className="space-y-4">
                            {education.map((edu: any, index: number) => (
                                <div key={index} className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <h4 className="font-bold text-lg">
                                            <EditableText
                                                value={edu.school || ''}
                                                onSave={(value) => onUpdate?.('education', 'school', value, index)}
                                                isEditing={isEditing}
                                                placeholder="University"
                                            />
                                        </h4>
                                        <div className="italic">
                                            <EditableText
                                                value={edu.degree || ''}
                                                onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Degree"
                                            />
                                        </div>
                                    </div>
                                    <div className="text-right text-sm">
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

                {/* Research / Professional Experience */}
                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-8 section-break">
                        <h3 className="font-bold uppercase border-b border-gray-300 mb-4 text-sm tracking-wider">
                            Professional Experience
                        </h3>
                        <div className="space-y-6">
                            {experience.map((exp: any, index: number) => (
                                <div key={index} className="allow-break">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-lg">
                                            <EditableText
                                                value={exp.company || ''}
                                                onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Institution / Company"
                                            />
                                        </h4>
                                        <span className="text-sm">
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
                                    <div className="italic mb-2 font-medium">
                                        <EditableText
                                            value={exp.jobTitle || ''}
                                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Role"
                                        />
                                    </div>
                                    <div className="text-justify leading-relaxed whitespace-pre-line pl-4">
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

                {/* Publications / Projects */}
                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mb-8 section-break">
                        <h3 className="font-bold uppercase border-b border-gray-300 mb-4 text-sm tracking-wider">
                            Research Projects
                        </h3>
                        <div className="space-y-4">
                            {projects.map((project: any, index: number) => (
                                <div key={index} className="allow-break pl-4 -indent-4">
                                    <span className="font-bold">
                                        <EditableText
                                            value={project.name || ''}
                                            onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Title"
                                        />
                                    </span>. <span className="text-gray-800">
                                        <EditableText
                                            value={project.description || ''}
                                            onSave={(value) => onUpdate?.('projects', 'description', value, index)}
                                            multiline
                                            isEditing={isEditing}
                                            className="inline"
                                            placeholder="Citation / Description..."
                                        />
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills / Languages */}
                {(visibleSections?.skills !== false) && skills?.length > 0 && (
                    <section className="mb-8 no-break">
                        <h3 className="font-bold uppercase border-b border-gray-300 mb-4 text-sm tracking-wider">
                            Skills & Languages
                        </h3>
                        <div className="leading-relaxed">
                            {skills.map((skill: string, index: number) => (
                                <span key={index}>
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
                                    {index < skills.length - 1 ? ', ' : ''}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {/* Awards */}
                {(visibleSections?.awards !== false) && awards?.length > 0 && (
                    <section className="mb-8 no-break">
                        <h3 className="font-bold uppercase border-b border-gray-300 mb-4 text-sm tracking-wider">
                            Honors & Awards
                        </h3>
                        <div className="space-y-2">
                            {awards.map((award: any, index: number) => (
                                <div key={index} className="flex justify-between items-baseline">
                                    <div>
                                        <span className="font-bold">
                                            <EditableText
                                                value={award.title || ''}
                                                onSave={(value) => onUpdate?.('awards', 'title', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Award Title"
                                            />
                                        </span>
                                        <span className="text-gray-600 italic ml-2">
                                            <EditableText
                                                value={award.awarder || ''}
                                                onSave={(value) => onUpdate?.('awards', 'awarder', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Awarder"
                                            />
                                        </span>
                                    </div>
                                    <span className="text-sm">
                                        <EditableText
                                            value={award.date || ''}
                                            onSave={(value) => onUpdate?.('awards', 'date', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Date"
                                        />
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Publications */}
                {(visibleSections?.publications !== false) && publications?.length > 0 && (
                    <section className="mb-8 section-break">
                        <h3 className="font-bold uppercase border-b border-gray-300 mb-4 text-sm tracking-wider">
                            Publications
                        </h3>
                        <div className="space-y-4">
                            {publications.map((pub: any, index: number) => (
                                <div key={index} className="allow-break pl-4 -indent-4">
                                    <span className="font-bold">
                                        <EditableText
                                            value={pub.name || ''}
                                            onSave={(value) => onUpdate?.('publications', 'name', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Publication Title"
                                        />
                                    </span>. <span className="italic">
                                        <EditableText
                                            value={pub.publisher || ''}
                                            onSave={(value) => onUpdate?.('publications', 'publisher', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Publisher"
                                        />
                                    </span>, <span>
                                        <EditableText
                                            value={pub.releaseDate || ''}
                                            onSave={(value) => onUpdate?.('publications', 'releaseDate', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Date"
                                        />
                                    </span>.
                                    <div className="text-sm text-gray-700 mt-1">
                                        <EditableText
                                            value={pub.summary || ''}
                                            onSave={(value) => onUpdate?.('publications', 'summary', value, index)}
                                            multiline
                                            isEditing={isEditing}
                                            placeholder="Summary"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Volunteer */}
                {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
                    <section className="mb-8 section-break">
                        <h3 className="font-bold uppercase border-b border-gray-300 mb-4 text-sm tracking-wider">
                            Volunteer Service
                        </h3>
                        <div className="space-y-4">
                            {volunteer.map((vol: any, index: number) => (
                                <div key={index} className="allow-break">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-lg">
                                            <EditableText
                                                value={vol.organization || ''}
                                                onSave={(value) => onUpdate?.('volunteer', 'organization', value, index)}
                                                isEditing={isEditing}
                                                placeholder="Organization"
                                            />
                                        </h4>
                                        <span className="text-sm">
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
                                    <div className="italic mb-2 font-medium">
                                        <EditableText
                                            value={vol.position || ''}
                                            onSave={(value) => onUpdate?.('volunteer', 'position', value, index)}
                                            isEditing={isEditing}
                                            placeholder="Role"
                                        />
                                    </div>
                                    <div className="text-justify leading-relaxed whitespace-pre-line pl-4">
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
    );
};

export default AcademicResearchTemplate;
