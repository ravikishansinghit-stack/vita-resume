import EditableText from "../EditableText";

const SplitColumnTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="bg-sky-600 text-white p-8">
                <h1 className="text-4xl font-bold"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                <h2 className="text-xl opacity-90"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" /></h2>
                <div className="mt-4 flex gap-4 text-sm opacity-90 flex-wrap">
                    {personalInfo?.email && <span>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                    {personalInfo?.location && <span>📍 <EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="Location" /></span>}
                </div>
            </header>

            <div className="grid grid-cols-2 gap-8 p-8">
                {/* Left Column */}
                <div>
                    {(visibleSections?.experience !== false) && experience?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-sky-600 mb-4 border-b border-sky-200 pb-2">Experience</h3>
                            {experience.map((exp: any, i: number) => (
                                <div key={i} className="mb-6">
                                    <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                    <div className="text-sky-600 font-medium text-sm"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                    <div className="text-xs text-gray-500 mb-1">
                                        <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> - {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}
                                    </div>
                                    <div className="text-sm text-gray-700 whitespace-pre-line"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.projects !== false) && projects?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-sky-600 mb-4 border-b border-sky-200 pb-2">Projects</h3>
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="mb-4">
                                    <h4 className="font-bold text-gray-800"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project Name" /></h4>
                                    <div className="text-sm text-gray-600 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Project description" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-sky-600 mb-4 border-b border-sky-200 pb-2">Volunteer</h3>
                            {volunteer.map((vol: any, i: number) => (
                                <div key={i} className="mb-3">
                                    <div className="flex justify-between">
                                        <h4 className="font-bold text-sm"><EditableText value={vol.role || ''} onSave={(v) => onUpdate?.('volunteer', 'role', v, i)} isEditing={isEditing} placeholder="Role" /></h4>
                                        <div className="text-xs text-gray-500"><EditableText value={vol.organization || ''} onSave={(v) => onUpdate?.('volunteer', 'organization', v, i)} isEditing={isEditing} placeholder="Org" /></div>
                                    </div>
                                    <div className="text-xs text-gray-700 mt-1"><EditableText value={vol.description || ''} onSave={(v) => onUpdate?.('volunteer', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                {/* Right Column */}
                <div>
                    {personalInfo?.summary && (visibleSections?.summary !== false) && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-sky-600 mb-4 border-b border-sky-200 pb-2">Profile</h3>
                            <div className="text-gray-700 leading-relaxed text-sm"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Professional summary..." /></div>
                        </section>
                    )}

                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-sky-600 mb-4 border-b border-sky-200 pb-2">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-2 py-1 bg-sky-50 text-sky-700 rounded text-sm border border-sky-100"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-sky-600 mb-4 border-b border-sky-200 pb-2">Education</h3>
                            {education.map((edu: any, i: number) => (
                                <div key={i} className="mb-3">
                                    <h4 className="font-semibold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                    <div className="text-sm text-sky-600"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                    <div className="text-xs text-gray-500"><EditableText value={edu.graduationDate || ''} onSave={(v) => onUpdate?.('education', 'graduationDate', v, i)} isEditing={isEditing} placeholder="Year" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-sky-600 mb-4 border-b border-sky-200 pb-2">Languages</h3>
                            <div className="space-y-2">
                                {languages.map((lang: any, i: number) => (
                                    <div key={i} className="flex justify-between text-sm border-b border-gray-100 pb-1">
                                        <span className="font-medium"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                        <span className="text-gray-500"><EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-sky-600 mb-4 border-b border-sky-200 pb-2">Certifications</h3>
                            {certifications.map((cert: any, i: number) => (
                                <div key={i} className="mb-2">
                                    <div className="font-semibold text-sm"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Certificate" /></div>
                                    <div className="text-xs text-gray-500"><EditableText value={cert.issuer || ''} onSave={(v) => onUpdate?.('certifications', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.awards !== false) && awards?.length > 0 && (
                        <section className="mb-8">
                            <h3 className="text-lg font-bold text-sky-600 mb-4 border-b border-sky-200 pb-2">Awards</h3>
                            {awards.map((award: any, i: number) => (
                                <div key={i} className="mb-2">
                                    <div className="font-semibold text-sm"><EditableText value={award.title || ''} onSave={(v) => onUpdate?.('awards', 'title', v, i)} isEditing={isEditing} placeholder="Award" /></div>
                                    <div className="text-xs text-gray-500"><EditableText value={award.issuer || ''} onSave={(v) => onUpdate?.('awards', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SplitColumnTemplate;
