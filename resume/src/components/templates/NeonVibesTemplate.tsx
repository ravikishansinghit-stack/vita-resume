import EditableText from "../EditableText";

const NeonVibesTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-gray-900 text-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="border-b-4 border-cyan-400 p-8">
                <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
                    <EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="YOUR NAME" />
                </h1>
                <h2 className="text-2xl text-cyan-300 mt-2">
                    <EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" />
                </h2>
                <div className="flex gap-4 mt-4 text-gray-300 text-sm flex-wrap">
                    {personalInfo?.email && <span>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                    {personalInfo?.location && <span>📍 <EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="Location" /></span>}
                    {personalInfo?.portfolio && <span>🌐 <EditableText value={personalInfo.portfolio} onSave={(v) => onUpdate?.('personalInfo', 'portfolio', v)} isEditing={isEditing} placeholder="Portfolio" /></span>}
                </div>
            </header>

            <div className="p-8">
                {/* Summary */}
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8">
                        <h3 className="text-2xl font-black text-cyan-400 mb-4 uppercase">About Me</h3>
                        <div className="text-gray-300 leading-relaxed">
                            <EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Summary..." />
                        </div>
                    </section>
                )}

                {/* Experience */}
                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-2xl font-black text-cyan-400 mb-4 uppercase">Experience</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-6 p-4 border-l-4 border-pink-400 bg-gray-800 rounded">
                                <div className="flex justify-between items-baseline mb-2">
                                    <h4 className="font-bold text-lg text-cyan-300"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                    <span className="text-sm text-gray-400">
                                        <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> -
                                        {exp.current ? ' Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}
                                    </span>
                                </div>
                                <div className="text-pink-300 mb-2"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                <div className="text-sm text-gray-400 whitespace-pre-line"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                            </div>
                        ))}
                    </section>
                )}

                {/* Education */}
                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-2xl font-black text-cyan-400 mb-4 uppercase">Education</h3>
                        {education.map((edu: any, i: number) => (
                            <div key={i} className="mb-4 p-4 border-l-4 border-cyan-400 bg-gray-800 rounded">
                                <h4 className="font-bold text-lg text-white"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                <div className="text-pink-300"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                <div className="text-sm text-gray-500"><EditableText value={edu.graduationDate || ''} onSave={(v) => onUpdate?.('education', 'graduationDate', v, i)} isEditing={isEditing} placeholder="Year" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black text-cyan-400 mb-4 uppercase">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-pink-500 rounded-lg font-bold text-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                            </div>
                        </section>
                    )}

                    {/* Languages */}
                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black text-cyan-400 mb-4 uppercase">Languages</h3>
                            <div className="space-y-2">
                                {languages.map((lang: any, i: number) => (
                                    <div key={i} className="flex items-center justify-between bg-gray-800 p-2 rounded border border-gray-700">
                                        <span className="font-bold text-pink-300"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                        <span className="text-sm text-gray-400"><EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Projects */}
                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mt-8 mb-8">
                        <h3 className="text-2xl font-black text-cyan-400 mb-4 uppercase">Projects</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="p-4 bg-gray-800 rounded border border-gray-700">
                                    <h4 className="font-bold text-lg text-pink-300"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project" /></h4>
                                    <div className="text-sm text-gray-400 mt-2"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Certifications */}
                {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                    <section>
                        <h3 className="text-2xl font-black text-cyan-400 mb-4 uppercase">Certifications</h3>
                        <div className="space-y-2">
                            {certifications.map((cert: any, i: number) => (
                                <div key={i} className="flex justify-between items-center p-3 bg-gray-800 rounded border-l-4 border-pink-500">
                                    <div>
                                        <div className="font-bold text-white"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Certificate" /></div>
                                        <div className="text-sm text-gray-400"><EditableText value={cert.issuer || ''} onSave={(v) => onUpdate?.('certifications', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></div>
                                    </div>
                                    <div className="text-sm text-cyan-300"><EditableText value={cert.date || ''} onSave={(v) => onUpdate?.('certifications', 'date', v, i)} isEditing={isEditing} placeholder="Date" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

            </div>
        </div>
    );
};

export default NeonVibesTemplate;
