import EditableText from "../EditableText";

// Highlighted Skills Template
export const HighlightedSkillsTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] p-8 ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="mb-6">
                <h1 className="text-4xl font-bold"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                <h2 className="text-xl text-cyan-600"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" /></h2>
                <div className="mt-2 flex gap-4 text-sm text-gray-500 flex-wrap">
                    {personalInfo?.email && <span>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                    {personalInfo?.location && <span>📍 <EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="Location" /></span>}
                </div>
            </header>

            {personalInfo?.summary && (visibleSections?.summary !== false) && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold text-cyan-700 mb-2">Profile</h3>
                    <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Professional summary..." /></div>
                </section>
            )}

            {(visibleSections?.skills !== false) && skills?.length > 0 && (
                <section className="mb-6 bg-cyan-50 p-4 rounded">
                    <h3 className="text-lg font-bold text-cyan-700 mb-3">Core Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((s: string, i: number) => <span key={i} className="px-3 py-1 bg-cyan-600 text-white rounded-full text-sm font-medium"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                    </div>
                </section>
            )}

            {(visibleSections?.experience !== false) && experience?.length > 0 && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold mb-4">Experience</h3>
                    {experience.map((exp: any, i: number) => (
                        <div key={i} className="mb-4">
                            <div className="flex justify-between items-baseline">
                                <h4 className="font-bold"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                <span className="text-sm text-gray-500">
                                    <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> - {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}
                                </span>
                            </div>
                            <div className="text-cyan-600 font-medium"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                            <div className="text-sm whitespace-pre-line mt-1"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                        </div>
                    ))}
                </section>
            )}

            {(visibleSections?.projects !== false) && projects?.length > 0 && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold mb-4">Projects</h3>
                    {projects.map((proj: any, i: number) => (
                        <div key={i} className="mb-3">
                            <h4 className="font-bold"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project Name" /></h4>
                            <div className="text-sm text-gray-700 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Project description" /></div>
                        </div>
                    ))}
                </section>
            )}

            <div className="grid grid-cols-2 gap-6">
                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-lg font-bold mb-4">Education</h3>
                        {education.map((edu: any, i: number) => (
                            <div key={i} className="mb-3">
                                <h4 className="font-semibold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                <div className="text-sm text-cyan-600"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                <div className="text-xs text-gray-500"><EditableText value={edu.graduationDate || ''} onSave={(v) => onUpdate?.('education', 'graduationDate', v, i)} isEditing={isEditing} placeholder="Year" /></div>
                            </div>
                        ))}
                    </section>
                )}

                {(visibleSections?.languages !== false) && languages?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-lg font-bold mb-4">Languages</h3>
                        <div className="space-y-1">
                            {languages.map((lang: any, i: number) => (
                                <div key={i} className="flex justify-between text-sm">
                                    <span className="font-medium"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                    <span className="text-gray-500"><EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            <div className="grid grid-cols-2 gap-6">
                {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-lg font-bold mb-4">Certifications</h3>
                        {certifications.map((cert: any, i: number) => (
                            <div key={i} className="mb-2">
                                <div className="font-semibold text-sm"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Certificate" /></div>
                                <div className="text-xs text-gray-500"><EditableText value={cert.issuer || ''} onSave={(v) => onUpdate?.('certifications', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></div>
                            </div>
                        ))}
                    </section>
                )}
                {(visibleSections?.awards !== false) && awards?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-lg font-bold mb-4">Awards</h3>
                        {awards.map((award: any, i: number) => (
                            <div key={i} className="mb-2">
                                <div className="font-semibold text-sm"><EditableText value={award.title || ''} onSave={(v) => onUpdate?.('awards', 'title', v, i)} isEditing={isEditing} placeholder="Award" /></div>
                            </div>
                        ))}
                    </section>
                )}
            </div>
            {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold mb-4">Volunteer</h3>
                    {volunteer.map((vol: any, i: number) => (
                        <div key={i} className="mb-2">
                            <div className="font-semibold text-sm"><EditableText value={vol.role || ''} onSave={(v) => onUpdate?.('volunteer', 'role', v, i)} isEditing={isEditing} placeholder="Role" /></div>
                            <div className="text-xs text-gray-500"><EditableText value={vol.organization || ''} onSave={(v) => onUpdate?.('volunteer', 'organization', v, i)} isEditing={isEditing} placeholder="Org" /></div>
                        </div>
                    ))}
                </section>
            )}
        </div>
    );
};

// Modern Card Template
export const ModernCardTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-gray-100 min-h-[297mm] p-8 ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="bg-white p-6 rounded-xl shadow-lg mb-6">
                <h1 className="text-3xl font-bold"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                <h2 className="text-lg text-gray-600"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" /></h2>
                <div className="mt-2 flex gap-4 text-sm text-gray-500 flex-wrap">
                    {personalInfo?.email && <span>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                    {personalInfo?.location && <span>📍 <EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="Location" /></span>}
                </div>
            </header>

            {personalInfo?.summary && (visibleSections?.summary !== false) && (
                <section className="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 className="text-lg font-bold mb-2">Profile</h3>
                    <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Professional summary..." /></div>
                </section>
            )}

            {(visibleSections?.experience !== false) && experience?.length > 0 && (
                <section className="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 className="text-lg font-bold mb-4">Experience</h3>
                    {experience.map((exp: any, i: number) => (
                        <div key={i} className="mb-4 last:mb-0">
                            <div className="flex justify-between items-baseline">
                                <h4 className="font-bold"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                <span className="text-sm text-gray-500">
                                    <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> - {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}
                                </span>
                            </div>
                            <div className="text-gray-600 font-medium"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                            <div className="text-sm text-gray-700 mt-1 whitespace-pre-line"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                        </div>
                    ))}
                </section>
            )}

            {(visibleSections?.projects !== false) && projects?.length > 0 && (
                <section className="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 className="text-lg font-bold mb-4">Projects</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {projects.map((proj: any, i: number) => (
                            <div key={i} className="bg-gray-50 p-3 rounded">
                                <h4 className="font-bold text-gray-800"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project Name" /></h4>
                                <div className="text-sm text-gray-600 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Project description" /></div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <div className="grid grid-cols-2 gap-6">
                {(visibleSections?.skills !== false) && skills?.length > 0 && (
                    <section className="bg-white p-6 rounded-xl shadow-lg mb-6">
                        <h3 className="text-lg font-bold mb-4">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((s: string, i: number) => <span key={i} className="px-2 py-1 bg-gray-200 rounded text-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                        </div>
                    </section>
                )}

                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section className="bg-white p-6 rounded-xl shadow-lg mb-6">
                        <h3 className="text-lg font-bold mb-4">Education</h3>
                        {education.map((edu: any, i: number) => (
                            <div key={i} className="mb-3">
                                <h4 className="font-semibold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                <div className="text-sm text-gray-600"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                            </div>
                        ))}
                    </section>
                )}
            </div>

            <div className="grid grid-cols-2 gap-6">
                {(visibleSections?.languages !== false) && languages?.length > 0 && (
                    <section className="bg-white p-6 rounded-xl shadow-lg mb-6">
                        <h3 className="text-lg font-bold mb-4">Languages</h3>
                        <div className="space-y-1">
                            {languages.map((lang: any, i: number) => (
                                <div key={i} className="flex justify-between text-sm">
                                    <span className="font-medium"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                    <span className="text-gray-500"><EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
                {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                    <section className="bg-white p-6 rounded-xl shadow-lg mb-6">
                        <h3 className="text-lg font-bold mb-4">Certifications</h3>
                        {certifications.map((cert: any, i: number) => (
                            <div key={i} className="mb-2">
                                <div className="font-semibold text-sm"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Certificate" /></div>
                            </div>
                        ))}
                    </section>
                )}
            </div>
            {(visibleSections?.awards !== false) && awards?.length > 0 && (
                <section className="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 className="text-lg font-bold mb-4">Awards</h3>
                    {awards.map((award: any, i: number) => (
                        <div key={i} className="mb-2">
                            <div className="font-semibold text-sm"><EditableText value={award.title || ''} onSave={(v) => onUpdate?.('awards', 'title', v, i)} isEditing={isEditing} placeholder="Award" /></div>
                        </div>
                    ))}
                </section>
            )}
            {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
                <section className="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 className="text-lg font-bold mb-4">Volunteer</h3>
                    {volunteer.map((vol: any, i: number) => (
                        <div key={i} className="mb-2">
                            <div className="font-semibold text-sm"><EditableText value={vol.role || ''} onSave={(v) => onUpdate?.('volunteer', 'role', v, i)} isEditing={isEditing} placeholder="Role" /></div>
                            <div className="text-xs text-gray-500"><EditableText value={vol.organization || ''} onSave={(v) => onUpdate?.('volunteer', 'organization', v, i)} isEditing={isEditing} placeholder="Org" /></div>
                        </div>
                    ))}
                </section>
            )}
        </div>
    );
};

// Classic Bordered Template
export const ClassicBorderedTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] border-8 border-double border-gray-400 p-10 ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="text-center mb-8">
                <h1 className="text-4xl font-bold"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                <h2 className="text-lg text-gray-600"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" /></h2>
                <div className="mt-2 flex justify-center gap-4 text-sm text-gray-500">
                    {personalInfo?.email && <span><EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span><EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                </div>
            </header>

            {personalInfo?.summary && (visibleSections?.summary !== false) && (
                <section className="mb-8 text-center max-w-2xl mx-auto">
                    <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Professional summary..." /></div>
                </section>
            )}

            {(visibleSections?.experience !== false) && experience?.length > 0 && (
                <section className="mb-8">
                    <h3 className="text-center font-bold uppercase mb-6 border-b-2 border-gray-400 pb-2">Experience</h3>
                    {experience.map((exp: any, i: number) => (
                        <div key={i} className="mb-6">
                            <div className="flex justify-between items-baseline mb-1">
                                <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                <span className="text-sm text-gray-500">
                                    <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> - {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}
                                </span>
                            </div>
                            <div className="text-gray-600 font-medium mb-2"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                            <div className="text-sm text-gray-700 whitespace-pre-line"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                        </div>
                    ))}
                </section>
            )}

            {(visibleSections?.projects !== false) && projects?.length > 0 && (
                <section className="mb-8">
                    <h3 className="text-center font-bold uppercase mb-6 border-b-2 border-gray-400 pb-2">Projects</h3>
                    {projects.map((proj: any, i: number) => (
                        <div key={i} className="mb-4">
                            <h4 className="font-bold text-lg"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project Name" /></h4>
                            <div className="text-sm text-gray-700 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Project description" /></div>
                        </div>
                    ))}
                </section>
            )}

            <div className="grid grid-cols-2 gap-8">
                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-center font-bold uppercase mb-6 border-b-2 border-gray-400 pb-2">Education</h3>
                        {education.map((edu: any, i: number) => (
                            <div key={i} className="mb-3 text-center">
                                <h4 className="font-bold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                <div className="text-sm text-gray-600"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                            </div>
                        ))}
                    </section>
                )}

                {(visibleSections?.skills !== false) && skills?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-center font-bold uppercase mb-6 border-b-2 border-gray-400 pb-2">Skills</h3>
                        <div className="text-center">
                            {skills.map((s: string, i: number) => <span key={i} className="mx-2"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" />{i < skills.length - 1 ? ' • ' : ''}</span>)}
                        </div>
                    </section>
                )}
            </div>

            <div className="grid grid-cols-2 gap-8">
                {(visibleSections?.languages !== false) && languages?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-center font-bold uppercase mb-6 border-b-2 border-gray-400 pb-2">Languages</h3>
                        <div className="text-center space-y-1">
                            {languages.map((lang: any, i: number) => (
                                <div key={i} className="text-sm">
                                    <span className="font-medium"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
                {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-center font-bold uppercase mb-6 border-b-2 border-gray-400 pb-2">Certifications</h3>
                        {certifications.map((cert: any, i: number) => (
                            <div key={i} className="mb-2 text-center">
                                <div className="font-semibold text-sm"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Certificate" /></div>
                            </div>
                        ))}
                    </section>
                )}
            </div>
        </div>
    );
};

// Fresh Graduate Template
export const FreshGraduateTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] p-8 ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-6 rounded-lg mb-6">
                <h1 className="text-3xl font-bold"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                <h2 className="text-lg opacity-90"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" /></h2>
                <div className="mt-2 flex gap-4 text-sm opacity-90">
                    {personalInfo?.email && <span>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                </div>
            </header>

            {personalInfo?.summary && (visibleSections?.summary !== false) && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold text-green-600 mb-2">Profile</h3>
                    <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Professional summary..." /></div>
                </section>
            )}

            {(visibleSections?.education !== false) && education?.length > 0 && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold text-green-600 mb-4">Education</h3>
                    {education.map((edu: any, i: number) => (
                        <div key={i} className="mb-3">
                            <h4 className="font-bold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                            <div className="text-sm"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                            <div className="text-xs text-gray-500"><EditableText value={edu.graduationDate || ''} onSave={(v) => onUpdate?.('education', 'graduationDate', v, i)} isEditing={isEditing} placeholder="Year" /></div>
                        </div>
                    ))}
                </section>
            )}

            {(visibleSections?.skills !== false) && skills?.length > 0 && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold text-green-600 mb-4">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((s: string, i: number) => <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                    </div>
                </section>
            )}

            {(visibleSections?.experience !== false) && experience?.length > 0 && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold text-green-600 mb-4">Internships & Experience</h3>
                    {experience.map((exp: any, i: number) => (
                        <div key={i} className="mb-4">
                            <h4 className="font-bold"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                            <div className="text-green-600 text-sm"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                            <div className="text-sm text-gray-700 mt-1 whitespace-pre-line"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                        </div>
                    ))}
                </section>
            )}

            {(visibleSections?.projects !== false) && projects?.length > 0 && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold text-green-600 mb-4">Projects</h3>
                    {projects.map((proj: any, i: number) => (
                        <div key={i} className="mb-3">
                            <h4 className="font-bold"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project Name" /></h4>
                            <div className="text-sm text-gray-700 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Project description" /></div>
                        </div>
                    ))}
                </section>
            )}

            <div className="grid grid-cols-2 gap-6">
                {(visibleSections?.languages !== false) && languages?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-lg font-bold text-green-600 mb-4">Languages</h3>
                        <div className="space-y-1">
                            {languages.map((lang: any, i: number) => (
                                <div key={i} className="flex justify-between text-sm">
                                    <span className="font-medium"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                    <span className="text-gray-500"><EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
                {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-lg font-bold text-green-600 mb-4">Certifications</h3>
                        {certifications.map((cert: any, i: number) => (
                            <div key={i} className="mb-2">
                                <div className="font-semibold text-sm"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Certificate" /></div>
                            </div>
                        ))}
                    </section>
                )}
            </div>
            {(visibleSections?.awards !== false) && awards?.length > 0 && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold text-green-600 mb-4">Awards</h3>
                    {awards.map((award: any, i: number) => (
                        <div key={i} className="mb-2">
                            <div className="font-semibold text-sm"><EditableText value={award.title || ''} onSave={(v) => onUpdate?.('awards', 'title', v, i)} isEditing={isEditing} placeholder="Award" /></div>
                        </div>
                    ))}
                </section>
            )}
            {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
                <section className="mb-6">
                    <h3 className="text-lg font-bold text-green-600 mb-4">Volunteer</h3>
                    {volunteer.map((vol: any, i: number) => (
                        <div key={i} className="mb-2">
                            <div className="font-semibold text-sm"><EditableText value={vol.role || ''} onSave={(v) => onUpdate?.('volunteer', 'role', v, i)} isEditing={isEditing} placeholder="Role" /></div>
                            <div className="text-xs text-gray-500"><EditableText value={vol.organization || ''} onSave={(v) => onUpdate?.('volunteer', 'organization', v, i)} isEditing={isEditing} placeholder="Org" /></div>
                        </div>
                    ))}
                </section>
            )}
        </div>
    );
};

// Industry Pro Template
export const IndustryProTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="bg-red-700 text-white p-8">
                <h1 className="text-4xl font-bold"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                <h2 className="text-xl opacity-90"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" /></h2>
                <div className="mt-4 flex gap-4 text-sm opacity-90 flex-wrap">
                    {personalInfo?.email && <span>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                    {personalInfo?.location && <span>📍 <EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="Location" /></span>}
                </div>
            </header>
            <div className="p-8">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8">
                        <h3 className="text-lg font-bold text-red-700 border-b-2 border-red-200 pb-2 mb-3 uppercase tracking-wide">Profile</h3>
                        <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Professional summary..." /></div>
                    </section>
                )}

                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-lg font-bold text-red-700 border-b-2 border-red-200 pb-2 mb-4 uppercase tracking-wide">Professional Experience</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-6">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                    <span className="text-sm text-gray-500">
                                        <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> - {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}
                                    </span>
                                </div>
                                <div className="text-red-700 font-medium mb-2"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                <div className="text-sm text-gray-700 whitespace-pre-line"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                            </div>
                        ))}
                    </section>
                )}

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-lg font-bold text-red-700 border-b-2 border-red-200 pb-2 mb-4 uppercase tracking-wide">Projects</h3>
                        {projects.map((proj: any, i: number) => (
                            <div key={i} className="mb-4">
                                <h4 className="font-bold text-gray-800"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project Name" /></h4>
                                <div className="text-sm text-gray-600 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Project description" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8 mb-8">
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-lg font-bold text-red-700 border-b-2 border-red-200 pb-2 mb-4 uppercase tracking-wide">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-3 py-1 bg-red-100 text-red-800 rounded text-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section>
                            <h3 className="text-lg font-bold text-red-700 border-b-2 border-red-200 pb-2 mb-4 uppercase tracking-wide">Education</h3>
                            {education.map((edu: any, i: number) => (
                                <div key={i} className="mb-3">
                                    <h4 className="font-semibold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                    <div className="text-sm text-red-700"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                    <div className="text-xs text-gray-500"><EditableText value={edu.graduationDate || ''} onSave={(v) => onUpdate?.('education', 'graduationDate', v, i)} isEditing={isEditing} placeholder="Year" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-8">
                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section>
                            <h3 className="text-lg font-bold text-red-700 border-b-2 border-red-200 pb-2 mb-4 uppercase tracking-wide">Languages</h3>
                            <div className="space-y-1">
                                {languages.map((lang: any, i: number) => (
                                    <div key={i} className="flex justify-between text-sm">
                                        <span className="font-medium"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                        <span className="text-gray-500"><EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                    {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                        <section>
                            <h3 className="text-lg font-bold text-red-700 border-b-2 border-red-200 pb-2 mb-4 uppercase tracking-wide">Certifications</h3>
                            {certifications.map((cert: any, i: number) => (
                                <div key={i} className="mb-2">
                                    <div className="font-semibold text-sm"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Certificate" /></div>
                                    <div className="text-xs text-gray-500"><EditableText value={cert.issuer || ''} onSave={(v) => onUpdate?.('certifications', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
                {(visibleSections?.awards !== false) && awards?.length > 0 && (
                    <section className="mt-8">
                        <h3 className="text-lg font-bold text-red-700 border-b-2 border-red-200 pb-2 mb-4 uppercase tracking-wide">Awards</h3>
                        {awards.map((award: any, i: number) => (
                            <div key={i} className="mb-2">
                                <div className="font-semibold text-sm"><EditableText value={award.title || ''} onSave={(v) => onUpdate?.('awards', 'title', v, i)} isEditing={isEditing} placeholder="Award" /></div>
                            </div>
                        ))}
                    </section>
                )}
            </div>
        </div>
    );
};

export default HighlightedSkillsTemplate;
