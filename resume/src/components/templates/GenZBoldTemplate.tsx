import EditableText from "../EditableText";

const GenZBoldTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            {/* Header */}
            <header className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white p-8">
                <h1 className="text-5xl font-black uppercase tracking-tight">
                    <EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="YOUR NAME" />
                </h1>
                <h2 className="text-2xl font-bold mt-2">
                    <EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Dream Job Title" />
                </h2>
                <div className="flex gap-4 mt-4 text-sm flex-wrap">
                    {personalInfo?.email && <span>📧 <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                    {personalInfo?.location && <span>📍 <EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="Location" /></span>}
                    {personalInfo?.portfolio && <span>🌐 <EditableText value={personalInfo.portfolio} onSave={(v) => onUpdate?.('personalInfo', 'portfolio', v)} isEditing={isEditing} placeholder="Portfolio" /></span>}
                </div>
            </header>

            <div className="p-8">
                {/* Summary */}
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-6 bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-2xl">
                        <h3 className="text-xl font-black text-purple-600 mb-3">✨ ABOUT ME</h3>
                        <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Your story..." /></div>
                    </section>
                )}

                {/* Experience */}
                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-xl font-black text-purple-600 mb-4">💼 EXPERIENCE</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-4 pl-4 border-l-4 border-pink-400">
                                <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job Title" /></h4>
                                <div className="text-purple-600 font-semibold"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                <div className="text-sm text-gray-600 mb-2"><EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> - {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}</div>
                                <div className="text-sm whitespace-pre-line"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="What you did..." /></div>
                            </div>
                        ))}
                    </section>
                )}

                {/* Education */}
                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-xl font-black text-purple-600 mb-4">🎓 EDUCATION</h3>
                        {education.map((edu: any, i: number) => (
                            <div key={i} className="mb-3 pl-4 border-l-4 border-indigo-400">
                                <h4 className="font-bold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                <div className="text-purple-600"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                <div className="text-sm text-gray-600"><EditableText value={edu.graduationDate || ''} onSave={(v) => onUpdate?.('education', 'graduationDate', v, i)} isEditing={isEditing} placeholder="Year" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-2 gap-6 mb-6">
                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-xl font-black text-purple-600 mb-4">🚀 SKILLS</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => (
                                    <span key={i} className="px-3 py-1.5 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full text-sm font-bold">
                                        <EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" />
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Languages */}
                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section>
                            <h3 className="text-xl font-black text-purple-600 mb-4">🌍 LANGUAGES</h3>
                            {languages.map((lang: any, i: number) => (
                                <div key={i} className="mb-2">
                                    <span className="font-semibold"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                    <span className="text-sm text-gray-600"> - <EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></span>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                {/* Projects */}
                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-xl font-black text-purple-600 mb-4">🎨 PROJECTS</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="bg-gradient-to-br from-pink-50 to-purple-50 p-4 rounded-xl">
                                    <h4 className="font-bold"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project" /></h4>
                                    <div className="text-xs text-gray-600"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Certifications */}
                {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-xl font-black text-purple-600 mb-4">🏆 CERTIFICATIONS</h3>
                        {certifications.map((cert: any, i: number) => (
                            <div key={i} className="mb-2 flex justify-between">
                                <div>
                                    <span className="font-semibold"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Certification" /></span>
                                    <span className="text-sm text-gray-600"> - <EditableText value={cert.issuer || ''} onSave={(v) => onUpdate?.('certifications', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></span>
                                </div>
                                <span className="text-sm text-gray-500"><EditableText value={cert.date || ''} onSave={(v) => onUpdate?.('certifications', 'date', v, i)} isEditing={isEditing} placeholder="Date" /></span>
                            </div>
                        ))}
                    </section>
                )}

                {/* Awards */}
                {(visibleSections?.awards !== false) && awards?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-xl font-black text-purple-600 mb-4">⭐ AWARDS</h3>
                        {awards.map((award: any, i: number) => (
                            <div key={i} className="mb-3">
                                <h4 className="font-bold"><EditableText value={award.title || ''} onSave={(v) => onUpdate?.('awards', 'title', v, i)} isEditing={isEditing} placeholder="Award" /></h4>
                                <div className="text-sm text-gray-600"><EditableText value={award.issuer || ''} onSave={(v) => onUpdate?.('awards', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /> • <EditableText value={award.date || ''} onSave={(v) => onUpdate?.('awards', 'date', v, i)} isEditing={isEditing} placeholder="Date" /></div>
                            </div>
                        ))}
                    </section>
                )}
            </div>
        </div>
    );
};

export default GenZBoldTemplate;
