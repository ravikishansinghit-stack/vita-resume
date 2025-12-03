import EditableText from "../EditableText";

// Gen Z Templates Collection

// 1. Social Media Pro Template
export const SocialMediaProTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="bg-gradient-to-br from-orange-400 via-red-400 to-pink-500 text-white p-8 rounded-b-3xl">
                <h1 className="text-4xl font-black"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                <h2 className="text-xl mt-2"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" /></h2>
                <div className="flex gap-3 mt-4 text-sm flex-wrap">
                    {personalInfo?.linkedIn && <span>🔗 <EditableText value={personalInfo.linkedIn} onSave={(v) => onUpdate?.('personalInfo', 'linkedIn', v)} isEditing={isEditing} placeholder="LinkedIn" /></span>}
                    {personalInfo?.portfolio && <span>💻 <EditableText value={personalInfo.portfolio} onSave={(v) => onUpdate?.('personalInfo', 'portfolio', v)} isEditing={isEditing} placeholder="Portfolio" /></span>}
                    {personalInfo?.email && <span>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                </div>
            </header>
            <div className="p-8">
                {/* Summary */}
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-6">
                        <h3 className="text-2xl font-black text-orange-500 mb-2">📝 Bio</h3>
                        <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Bio..." /></div>
                    </section>
                )}

                {/* Experience */}
                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-2xl font-black text-orange-500 mb-4">📊 Experience</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-4 bg-orange-50 p-4 rounded-xl">
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                    <span className="text-sm text-orange-400">
                                        <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> -
                                        {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}
                                    </span>
                                </div>
                                <div className="text-orange-600 font-medium mb-2"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                <div className="text-sm text-gray-600 whitespace-pre-line"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                            </div>
                        ))}
                    </section>
                )}

                {/* Education */}
                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-2xl font-black text-orange-500 mb-4">🎓 Education</h3>
                        {education.map((edu: any, i: number) => (
                            <div key={i} className="mb-3 pl-4 border-l-4 border-orange-300">
                                <h4 className="font-bold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                <div className="text-orange-600"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                <div className="text-sm text-gray-500"><EditableText value={edu.graduationDate || ''} onSave={(v) => onUpdate?.('education', 'graduationDate', v, i)} isEditing={isEditing} placeholder="Year" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Skills */}
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black text-orange-500 mb-4">⚡ Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-4 py-2 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-full font-bold text-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                            </div>
                        </section>
                    )}

                    {/* Languages */}
                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black text-orange-500 mb-4">🗣️ Languages</h3>
                            {languages.map((lang: any, i: number) => (
                                <div key={i} className="mb-2">
                                    <span className="font-bold"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                    <span className="text-sm text-gray-500"> - <EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></span>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                {/* Projects */}
                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mt-6">
                        <h3 className="text-2xl font-black text-orange-500 mb-4">🚀 Projects</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="bg-gray-50 p-4 rounded-xl border border-orange-100">
                                    <h4 className="font-bold text-orange-600"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project" /></h4>
                                    <div className="text-sm text-gray-600 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Certifications & Awards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                        <section>
                            <h3 className="text-xl font-black text-orange-500 mb-3">🏆 Certifications</h3>
                            {certifications.map((cert: any, i: number) => (
                                <div key={i} className="mb-2 text-sm">
                                    <div className="font-bold"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Cert" /></div>
                                    <div className="text-gray-500"><EditableText value={cert.issuer || ''} onSave={(v) => onUpdate?.('certifications', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                    {(visibleSections?.awards !== false) && awards?.length > 0 && (
                        <section>
                            <h3 className="text-xl font-black text-orange-500 mb-3">⭐ Awards</h3>
                            {awards.map((award: any, i: number) => (
                                <div key={i} className="mb-2 text-sm">
                                    <div className="font-bold"><EditableText value={award.title || ''} onSave={(v) => onUpdate?.('awards', 'title', v, i)} isEditing={isEditing} placeholder="Award" /></div>
                                    <div className="text-gray-500"><EditableText value={award.issuer || ''} onSave={(v) => onUpdate?.('awards', 'issuer', v, i)} isEditing={isEditing} placeholder="Issuer" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

// 2. Minimal Chic Template
export const MinimalChicTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] p-10 ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="mb-10">
                <h1 className="text-6xl font-light tracking-tight"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="name" /></h1>
                <h2 className="text-2xl text-gray-500 font-light mt-2"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="title" /></h2>
                <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mt-6"></div>
                <div className="mt-4 text-sm text-gray-400 font-light flex gap-4">
                    {personalInfo?.email && <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="email" />}
                    {personalInfo?.phone && <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="phone" />}
                    {personalInfo?.location && <EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="location" />}
                </div>
            </header>

            {personalInfo?.summary && (visibleSections?.summary !== false) && (
                <section className="mb-10">
                    <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-4">About</h3>
                    <div className="text-gray-600 font-light leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="summary..." /></div>
                </section>
            )}

            {(visibleSections?.experience !== false) && experience?.length > 0 && (
                <section className="mb-10">
                    <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Experience</h3>
                    {experience.map((exp: any, i: number) => (
                        <div key={i} className="mb-8 pl-4 border-l border-gray-100">
                            <h4 className="font-medium text-xl"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                            <div className="text-gray-400 font-light text-sm mb-2">
                                <EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /> |
                                <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> -
                                {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}
                            </div>
                            <div className="text-gray-600 font-light text-sm"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                        </div>
                    ))}
                </section>
            )}

            <div className="grid grid-cols-2 gap-10">
                {(visibleSections?.education !== false) && education?.length > 0 && (
                    <section>
                        <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Education</h3>
                        {education.map((edu: any, i: number) => (
                            <div key={i} className="mb-4">
                                <h4 className="font-medium"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></h4>
                                <div className="text-gray-500 font-light text-sm"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                <div className="text-gray-400 text-xs"><EditableText value={edu.graduationDate || ''} onSave={(v) => onUpdate?.('education', 'graduationDate', v, i)} isEditing={isEditing} placeholder="Year" /></div>
                            </div>
                        ))}
                    </section>
                )}

                {(visibleSections?.skills !== false) && skills?.length > 0 && (
                    <section>
                        <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Skills</h3>
                        <div className="flex flex-wrap gap-3">
                            {skills.map((s: string, i: number) => <span key={i} className="text-sm font-light px-3 py-1 bg-gray-50 rounded-full"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                        </div>
                    </section>
                )}
            </div>

            {(visibleSections?.projects !== false) && projects?.length > 0 && (
                <section className="mt-10">
                    <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Projects</h3>
                    <div className="grid grid-cols-2 gap-6">
                        {projects.map((proj: any, i: number) => (
                            <div key={i}>
                                <h4 className="font-medium"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project" /></h4>
                                <div className="text-gray-500 font-light text-sm"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

// 3. Tech Startup Template
export const TechStartupTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-black text-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="p-8 border-b-2 border-green-400">
                <h1 className="text-5xl font-mono font-bold text-green-400"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="$ whoami" /></h1>
                <h2 className="text-xl text-gray-300 mt-2 font-mono"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="role" /></h2>
                <div className="mt-4 font-mono text-sm text-green-600 flex gap-4">
                    {personalInfo?.email && <span>{'>'} <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="email" /></span>}
                    {personalInfo?.github && <span>{'>'} <EditableText value={personalInfo.github} onSave={(v) => onUpdate?.('personalInfo', 'github', v)} isEditing={isEditing} placeholder="github" /></span>}
                </div>
            </header>
            <div className="p-8 font-mono">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8">
                        <h3 className="text-xl text-green-400 mb-2">{'> cat summary.txt'}</h3>
                        <div className="text-gray-300 text-sm"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="summary..." /></div>
                    </section>
                )}

                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-xl text-green-400 mb-4">{'> experience.log'}</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-6 pl-4 border-l-2 border-green-900">
                                <h4 className="font-bold text-green-300"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="position" /></h4>
                                <div className="text-gray-400 text-sm mb-1">
                                    <EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="company" /> •
                                    <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="start" />
                                </div>
                                <div className="text-gray-500 text-sm"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="description" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-xl text-green-400 mb-4">{'> skills --list'}</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-2 py-1 bg-green-900/30 text-green-300 border border-green-800 rounded text-xs"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="skill" /></span>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section>
                            <h3 className="text-xl text-green-400 mb-4">{'> education.json'}</h3>
                            {education.map((edu: any, i: number) => (
                                <div key={i} className="mb-3">
                                    <div className="text-green-200 font-bold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="school" /></div>
                                    <div className="text-gray-500 text-sm"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="degree" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mt-8">
                        <h3 className="text-xl text-green-400 mb-4">{'> git log --projects'}</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="border border-green-800 p-3 rounded bg-green-900/10">
                                    <h4 className="font-bold text-green-300"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="project" /></h4>
                                    <div className="text-gray-500 text-xs mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="desc" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

// 4. Creative Studio Template
export const CreativeStudioTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-yellow-50 min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="bg-black text-yellow-300 p-8 transform -rotate-1 shadow-xl mb-8">
                <h1 className="text-5xl font-black uppercase transform rotate-1"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="NAME" /></h1>
                <h2 className="text-2xl mt-2 transform rotate-1"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Creative Role" /></h2>
                <div className="mt-4 transform rotate-1 flex gap-4 text-sm font-bold">
                    {personalInfo?.email && <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" />}
                    {personalInfo?.portfolio && <EditableText value={personalInfo.portfolio} onSave={(v) => onUpdate?.('personalInfo', 'portfolio', v)} isEditing={isEditing} placeholder="Portfolio" />}
                </div>
            </header>
            <div className="p-8">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8 bg-white p-6 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="text-xl font-black mb-2 uppercase bg-yellow-300 inline-block px-2 transform -rotate-2">About Me</h3>
                        <div className="text-black font-medium mt-2"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Summary..." /></div>
                    </section>
                )}

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-3xl font-black mb-6 uppercase">🎨 Projects</h3>
                        <div className="grid grid-cols-2 gap-6">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="bg-white p-4 rounded-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">
                                    <h4 className="font-black text-xl"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project" /></h4>
                                    <div className="text-sm mt-2 font-medium"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {(visibleSections?.experience !== false) && experience?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black mb-4 uppercase">Experience</h3>
                            {experience.map((exp: any, i: number) => (
                                <div key={i} className="mb-6 border-l-4 border-black pl-4">
                                    <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                    <div className="font-bold bg-yellow-300 inline-block px-1"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                    <div className="text-sm mt-1"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Desc" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    <div>
                        {(visibleSections?.skills !== false) && skills?.length > 0 && (
                            <section className="mb-8">
                                <h3 className="text-2xl font-black mb-4 uppercase">Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skills.map((s: string, i: number) => <span key={i} className="px-3 py-1 bg-black text-white font-bold rounded-full text-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                                </div>
                            </section>
                        )}

                        {(visibleSections?.education !== false) && education?.length > 0 && (
                            <section>
                                <h3 className="text-2xl font-black mb-4 uppercase">Education</h3>
                                {education.map((edu: any, i: number) => (
                                    <div key={i} className="mb-4">
                                        <div className="font-bold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></div>
                                        <div className="text-sm"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                    </div>
                                ))}
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// 5. Digital Nomad Template
export const DigitalNomadTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, languages } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-gradient-to-br from-blue-50 to-teal-50 min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="p-8">
                <div className="bg-white rounded-2xl p-8 shadow-xl border border-blue-100">
                    <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                    <h2 className="text-xl text-gray-600 mt-2"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Remote Professional" /></h2>
                    <div className="flex gap-4 mt-4 text-sm text-gray-500">
                        {personalInfo?.email && <span>📧 <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                        {personalInfo?.location && <span>📍 <EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="Location" /></span>}
                    </div>
                    <div className="flex gap-2 mt-4">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">🌍 Remote Ready</span>
                        <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-bold">✈️ Digital Nomad</span>
                    </div>
                </div>
            </header>
            <div className="p-8 pt-0">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-6">
                        <h3 className="text-xl font-bold text-teal-700 mb-2">About Me</h3>
                        <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Summary..." /></div>
                    </section>
                )}

                <div className="grid grid-cols-3 gap-8">
                    <div className="col-span-2">
                        {(visibleSections?.experience !== false) && experience?.length > 0 && (
                            <section className="mb-8">
                                <h3 className="text-xl font-bold text-teal-700 mb-4">Work History</h3>
                                {experience.map((exp: any, i: number) => (
                                    <div key={i} className="mb-4 bg-white rounded-xl p-5 shadow-sm border border-blue-50">
                                        <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                        <div className="text-teal-600 font-medium mb-2"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                        <div className="text-gray-600 text-sm"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                                    </div>
                                ))}
                            </section>
                        )}

                        {(visibleSections?.projects !== false) && projects?.length > 0 && (
                            <section>
                                <h3 className="text-xl font-bold text-teal-700 mb-4">Key Projects</h3>
                                {projects.map((proj: any, i: number) => (
                                    <div key={i} className="mb-3 bg-white rounded-xl p-4 shadow-sm">
                                        <h4 className="font-bold text-blue-600"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project" /></h4>
                                        <div className="text-sm text-gray-600"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Desc" /></div>
                                    </div>
                                ))}
                            </section>
                        )}
                    </div>

                    <div className="col-span-1 space-y-8">
                        {(visibleSections?.skills !== false) && skills?.length > 0 && (
                            <section>
                                <h3 className="text-xl font-bold text-teal-700 mb-4">Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skills.map((s: string, i: number) => <span key={i} className="px-3 py-1 bg-white text-teal-700 rounded-lg text-sm shadow-sm border border-teal-50"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                                </div>
                            </section>
                        )}

                        {(visibleSections?.languages !== false) && languages?.length > 0 && (
                            <section>
                                <h3 className="text-xl font-bold text-teal-700 mb-4">Languages</h3>
                                {languages.map((lang: any, i: number) => (
                                    <div key={i} className="mb-2 bg-white p-2 rounded shadow-sm">
                                        <div className="font-bold text-sm"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Lang" /></div>
                                        <div className="text-xs text-gray-500"><EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></div>
                                    </div>
                                ))}
                            </section>
                        )}

                        {(visibleSections?.education !== false) && education?.length > 0 && (
                            <section>
                                <h3 className="text-xl font-bold text-teal-700 mb-4">Education</h3>
                                {education.map((edu: any, i: number) => (
                                    <div key={i} className="mb-4 bg-white p-3 rounded shadow-sm">
                                        <div className="font-bold text-sm"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></div>
                                        <div className="text-xs text-teal-600"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                    </div>
                                ))}
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SocialMediaProTemplate;
