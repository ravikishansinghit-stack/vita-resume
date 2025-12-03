import EditableText from "../EditableText";

const ColorBlockTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <div className="grid grid-cols-12 min-h-[297mm]">
                {/* Sidebar */}
                <div className="col-span-3 bg-orange-500 p-6 text-white flex flex-col gap-8">
                    <div>
                        <h1 className="text-2xl font-bold mb-1 leading-tight"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                        <h2 className="text-sm opacity-90"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" /></h2>
                    </div>

                    <div className="text-sm space-y-2 opacity-90">
                        {personalInfo?.email && <div>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></div>}
                        {personalInfo?.phone && <div>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></div>}
                        {personalInfo?.location && <div>📍 <EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="Location" /></div>}
                    </div>

                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section>
                            <h3 className="text-sm font-bold uppercase mb-3 border-b border-white/30 pb-1">Education</h3>
                            {education.map((edu: any, i: number) => (
                                <div key={i} className="mb-3">
                                    <h4 className="font-semibold text-sm"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                    <div className="text-xs opacity-80"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                    <div className="text-xs opacity-70"><EditableText value={edu.graduationDate || ''} onSave={(v) => onUpdate?.('education', 'graduationDate', v, i)} isEditing={isEditing} placeholder="Year" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section>
                            <h3 className="text-sm font-bold uppercase mb-3 border-b border-white/30 pb-1">Languages</h3>
                            <div className="space-y-2">
                                {languages.map((lang: any, i: number) => (
                                    <div key={i} className="text-sm flex justify-between">
                                        <span className="opacity-90"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Lang" /></span>
                                        <span className="opacity-70 text-xs"><EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Lvl" /></span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                        <section>
                            <h3 className="text-sm font-bold uppercase mb-3 border-b border-white/30 pb-1">Certifications</h3>
                            {certifications.map((cert: any, i: number) => (
                                <div key={i} className="mb-2">
                                    <div className="text-sm font-semibold opacity-90"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Cert" /></div>
                                    <div className="text-xs opacity-70"><EditableText value={cert.issuer || ''} onSave={(v) => onUpdate?.('certifications', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.awards !== false) && awards?.length > 0 && (
                        <section>
                            <h3 className="text-sm font-bold uppercase mb-3 border-b border-white/30 pb-1">Awards</h3>
                            {awards.map((award: any, i: number) => (
                                <div key={i} className="mb-2">
                                    <div className="text-sm font-semibold opacity-90"><EditableText value={award.title || ''} onSave={(v) => onUpdate?.('awards', 'title', v, i)} isEditing={isEditing} placeholder="Award" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                {/* Main Content */}
                <div className="col-span-9 p-8">
                    {personalInfo?.summary && (visibleSections?.summary !== false) && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-orange-600 mb-2 uppercase tracking-wide">Profile</h3>
                            <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Professional summary..." /></div>
                        </section>
                    )}

                    {(visibleSections?.experience !== false) && experience?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-orange-600 mb-4 uppercase tracking-wide">Experience</h3>
                            {experience.map((exp: any, i: number) => (
                                <div key={i} className="mb-6 border-l-2 border-orange-200 pl-4">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                        <span className="text-sm text-gray-500">
                                            <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> - {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}
                                        </span>
                                    </div>
                                    <div className="text-orange-600 font-medium mb-2"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                    <div className="text-sm text-gray-700 whitespace-pre-line"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.projects !== false) && projects?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-orange-600 mb-4 uppercase tracking-wide">Projects</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {projects.map((proj: any, i: number) => (
                                    <div key={i} className="bg-orange-50 p-3 rounded">
                                        <h4 className="font-bold text-gray-800"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project Name" /></h4>
                                        <div className="text-sm text-gray-600 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Project description" /></div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-orange-600 mb-4 uppercase tracking-wide">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-3 py-1 bg-orange-100 text-orange-700 rounded font-medium text-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-orange-600 mb-4 uppercase tracking-wide">Volunteer</h3>
                            {volunteer.map((vol: any, i: number) => (
                                <div key={i} className="mb-3">
                                    <div className="flex justify-between">
                                        <h4 className="font-bold"><EditableText value={vol.role || ''} onSave={(v) => onUpdate?.('volunteer', 'role', v, i)} isEditing={isEditing} placeholder="Role" /></h4>
                                        <div className="text-sm text-gray-500"><EditableText value={vol.organization || ''} onSave={(v) => onUpdate?.('volunteer', 'organization', v, i)} isEditing={isEditing} placeholder="Org" /></div>
                                    </div>
                                    <div className="text-sm text-gray-700 mt-1"><EditableText value={vol.description || ''} onSave={(v) => onUpdate?.('volunteer', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ColorBlockTemplate;
