import EditableText from "../EditableText";

const MinimalistProTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] p-10 ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="text-center mb-8 border-b pb-6">
                <h1 className="text-5xl font-light mb-2"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                <h2 className="text-lg text-gray-600 uppercase tracking-widest"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" /></h2>
                <div className="mt-4 text-sm text-gray-500">
                    {personalInfo?.email && <span className="mx-2"><EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span className="mx-2"><EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                    {personalInfo?.location && <span className="mx-2"><EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="Location" /></span>}
                </div>
            </header>

            {personalInfo?.summary && (visibleSections?.summary !== false) && (
                <section className="mb-8 text-center max-w-2xl mx-auto">
                    <div className="text-gray-600 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Professional summary..." /></div>
                </section>
            )}

            {(visibleSections?.experience !== false) && experience?.length > 0 && (
                <section className="mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 border-b pb-2">Experience</h3>
                    {experience.map((exp: any, i: number) => (
                        <div key={i} className="mb-6">
                            <div className="flex justify-between mb-1">
                                <h4 className="font-semibold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                <span className="text-sm text-gray-500"><EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> - {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}</span>
                            </div>
                            <div className="text-gray-600 mb-2 font-medium"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                            <div className="text-sm text-gray-700 whitespace-pre-line"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                        </div>
                    ))}
                </section>
            )}

            {(visibleSections?.projects !== false) && projects?.length > 0 && (
                <section className="mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 border-b pb-2">Projects</h3>
                    {projects.map((proj: any, i: number) => (
                        <div key={i} className="mb-4">
                            <h4 className="font-semibold text-lg"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project Name" /></h4>
                            <div className="text-sm text-gray-700 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Project description" /></div>
                        </div>
                    ))}
                </section>
            )}

            <div className="grid grid-cols-2 gap-8">
                <div>
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b pb-2">Skills</h3>
                            <div className="space-y-1">
                                {skills.map((s: string, i: number) => <div key={i} className="text-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></div>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b pb-2">Languages</h3>
                            <div className="space-y-2">
                                {languages.map((lang: any, i: number) => (
                                    <div key={i} className="text-sm flex justify-between">
                                        <span className="font-medium"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                        <span className="text-gray-500"><EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div>
                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b pb-2">Education</h3>
                            {education.map((edu: any, i: number) => (
                                <div key={i} className="mb-3">
                                    <h4 className="font-semibold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                    <div className="text-sm text-gray-600"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                    <div className="text-xs text-gray-500"><EditableText value={edu.graduationDate || ''} onSave={(v) => onUpdate?.('education', 'graduationDate', v, i)} isEditing={isEditing} placeholder="Year" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b pb-2">Certifications</h3>
                            {certifications.map((cert: any, i: number) => (
                                <div key={i} className="mb-2">
                                    <div className="font-semibold text-sm"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Certificate" /></div>
                                    <div className="text-xs text-gray-500"><EditableText value={cert.issuer || ''} onSave={(v) => onUpdate?.('certifications', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>

            {(visibleSections?.awards !== false) && awards?.length > 0 && (
                <section className="mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 border-b pb-2">Awards</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {awards.map((award: any, i: number) => (
                            <div key={i}>
                                <div className="font-semibold text-sm"><EditableText value={award.title || ''} onSave={(v) => onUpdate?.('awards', 'title', v, i)} isEditing={isEditing} placeholder="Award" /></div>
                                <div className="text-xs text-gray-500"><EditableText value={award.issuer || ''} onSave={(v) => onUpdate?.('awards', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default MinimalistProTemplate;
