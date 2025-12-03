import EditableText from "../EditableText";

// More Gen Z Templates

// 1. Retro Wave Template
export const RetroWaveTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-purple-900 text-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="p-8 bg-gradient-to-b from-pink-500 via-purple-600 to-purple-900">
                <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.3)' }}><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="NAME" /></h1>
                <h2 className="text-2xl text-cyan-300 mt-2 font-bold"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Title" /></h2>
                <div className="flex gap-4 mt-4 text-pink-200 font-bold text-sm">
                    {personalInfo?.email && <span>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.phone && <span>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="Phone" /></span>}
                </div>
            </header>
            <div className="p-8">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8 p-4 bg-purple-800/50 border border-pink-500 rounded-lg shadow-[0_0_15px_rgba(236,72,153,0.5)]">
                        <h3 className="text-xl font-black text-yellow-300 mb-2 uppercase tracking-widest">About Me</h3>
                        <div className="text-pink-100"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Summary..." /></div>
                    </section>
                )}

                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-2xl font-black text-cyan-300 mb-4 uppercase drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">Experience</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-4 p-4 bg-purple-800 border-2 border-pink-400 rounded shadow-[4px_4px_0px_0px_rgba(236,72,153,1)]">
                                <h4 className="font-bold text-lg text-yellow-300"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                <div className="text-pink-300 font-bold"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                <div className="text-sm text-cyan-200 mt-1">
                                    <EditableText value={exp.startDate || ''} onSave={(v) => onUpdate?.('experience', 'startDate', v, i)} isEditing={isEditing} placeholder="Start" /> -
                                    {exp.current ? 'Present' : <EditableText value={exp.endDate || ''} onSave={(v) => onUpdate?.('experience', 'endDate', v, i)} isEditing={isEditing} placeholder="End" />}
                                </div>
                                <div className="text-sm text-white mt-2"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black text-cyan-300 mb-4 uppercase drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">Education</h3>
                            {education.map((edu: any, i: number) => (
                                <div key={i} className="mb-4 p-3 bg-purple-800/50 border border-cyan-400 rounded">
                                    <div className="font-bold text-yellow-300"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></div>
                                    <div className="text-pink-300 text-sm"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black text-cyan-300 mb-4 uppercase drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-3 py-1 bg-gradient-to-r from-yellow-400 via-pink-400 to-cyan-400 text-purple-900 font-black rounded text-sm transform hover:scale-105 transition-transform"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                            </div>
                        </section>
                    )}
                </div>

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mt-8">
                        <h3 className="text-2xl font-black text-cyan-300 mb-4 uppercase drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">Projects</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="p-3 bg-purple-800 border border-yellow-400 rounded">
                                    <h4 className="font-bold text-pink-300"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project" /></h4>
                                    <div className="text-sm text-gray-300 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Desc" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

// 2. Modern Influencer Template
export const ModernInfluencerTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, languages } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-rose-400 via-fuchsia-400 to-purple-400 opacity-20"></div>
                <div className="relative p-8">
                    <h1 className="text-5xl font-black"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="YOUR NAME" /></h1>
                    <h2 className="text-2xl text-fuchsia-600 font-bold mt-2"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Content Creator • Influencer" /></h2>
                    <div className="flex gap-3 mt-4 flex-wrap">
                        <span className="px-4 py-2 bg-rose-500 text-white rounded-full text-sm font-bold">📸 Instagram</span>
                        <span className="px-4 py-2 bg-purple-500 text-white rounded-full text-sm font-bold">🎵 TikTok</span>
                        <span className="px-4 py-2 bg-blue-500 text-white rounded-full text-sm font-bold">▶️ YouTube</span>
                    </div>
                </div>
            </header>
            <div className="p-8">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8">
                        <h3 className="text-xl font-black text-fuchsia-600 mb-2">✨ BIO</h3>
                        <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Bio..." /></div>
                    </section>
                )}

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-2xl font-black text-fuchsia-600 mb-4">✨ FEATURED CONTENT</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="bg-gradient-to-br from-rose-50 to-purple-50 p-4 rounded-2xl border border-rose-100">
                                    <h4 className="font-bold text-lg text-purple-700"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Campaign/Project" /></h4>
                                    <div className="text-sm text-gray-600 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Details" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-2xl font-black text-fuchsia-600 mb-4">💼 COLLABORATIONS</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-4 pl-4 border-l-4 border-rose-300">
                                <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Role" /></h4>
                                <div className="text-rose-500 font-bold"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Brand" /></div>
                                <div className="text-sm text-gray-600 mt-1"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Details" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black text-fuchsia-600 mb-4">💪 SKILLS</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-4 py-2 bg-gradient-to-r from-rose-400 to-purple-400 text-white rounded-full font-bold text-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.languages !== false) && languages?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black text-fuchsia-600 mb-4">🗣️ LANGUAGES</h3>
                            {languages.map((lang: any, i: number) => (
                                <div key={i} className="mb-2">
                                    <span className="font-bold"><EditableText value={lang.language || ''} onSave={(v) => onUpdate?.('languages', 'language', v, i)} isEditing={isEditing} placeholder="Language" /></span>
                                    <span className="text-sm text-gray-500"> - <EditableText value={lang.proficiency || ''} onSave={(v) => onUpdate?.('languages', 'proficiency', v, i)} isEditing={isEditing} placeholder="Level" /></span>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

// 3. Gamer Pro Template
export const GamerProTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-gray-950 text-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="p-8 bg-gradient-to-r from-green-500 to-emerald-600">
                <h1 className="text-5xl font-black uppercase"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="GAMERTAG" /></h1>
                <h2 className="text-xl mt-2"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Pro Gamer • Streamer" /></h2>
                <div className="flex gap-2 mt-4">
                    <span className="px-3 py-1 bg-purple-600 rounded text-sm font-bold">🎮 Twitch</span>
                    <span className="px-3 py-1 bg-red-600 rounded text-sm font-bold">▶️ YouTube</span>
                    <span className="px-3 py-1 bg-blue-600 rounded text-sm font-bold">💬 Discord</span>
                </div>
            </header>
            <div className="p-8">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8 bg-gray-900 p-4 rounded border border-green-500/30">
                        <h3 className="text-xl font-black text-green-400 mb-2 uppercase">About</h3>
                        <div className="text-gray-300"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Bio..." /></div>
                    </section>
                )}

                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-2xl font-black text-green-400 mb-4 uppercase">⚔️ Experience</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-4 p-4 bg-gray-900 border-l-4 border-green-400 rounded">
                                <h4 className="font-bold text-lg text-green-300"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Role" /></h4>
                                <div className="text-emerald-400 font-bold"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Team/Org" /></div>
                                <div className="text-gray-400 text-sm mt-1"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Stats/Achievements" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black text-green-400 mb-4 uppercase">🏆 Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-4 py-2 bg-green-600 rounded-lg font-bold text-sm hover:bg-green-500 transition-colors"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black text-green-400 mb-4 uppercase">🏅 Achievements</h3>
                            {certifications.map((cert: any, i: number) => (
                                <div key={i} className="mb-2 bg-gray-900 p-2 rounded border border-gray-800">
                                    <div className="font-bold text-sm text-yellow-400"><EditableText value={cert.name || ''} onSave={(v) => onUpdate?.('certifications', 'name', v, i)} isEditing={isEditing} placeholder="Achievement" /></div>
                                    <div className="text-xs text-gray-500"><EditableText value={cert.issuer || ''} onSave={(v) => onUpdate?.('certifications', 'issuer', v, i)} isEditing={isEditing} placeholder="Event" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mt-8">
                        <h3 className="text-2xl font-black text-green-400 mb-4 uppercase">🎮 Setup / Projects</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="bg-gray-900 p-3 rounded border border-green-900">
                                    <h4 className="font-bold text-green-300"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Item" /></h4>
                                    <div className="text-sm text-gray-400"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Specs" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

// 4. Eco Friendly Template
export const EcoFriendlyTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, volunteer } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-green-50 min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="p-8 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-b-3xl shadow-lg">
                <h1 className="text-4xl font-bold"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="Name" /></h1>
                <h2 className="text-xl mt-2"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Sustainability Advocate" /></h2>
                <div className="flex gap-2 mt-4">
                    <span className="px-3 py-1 bg-white text-green-700 rounded-full text-sm font-bold">🌱 Eco-Conscious</span>
                    <span className="px-3 py-1 bg-white text-green-700 rounded-full text-sm font-bold">♻️ Sustainable</span>
                </div>
                <div className="mt-4 text-green-100 text-sm flex gap-4">
                    {personalInfo?.email && <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" />}
                    {personalInfo?.location && <EditableText value={personalInfo.location} onSave={(v) => onUpdate?.('personalInfo', 'location', v)} isEditing={isEditing} placeholder="Location" />}
                </div>
            </header>
            <div className="p-8">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8">
                        <h3 className="text-xl font-bold text-green-700 mb-2">My Mission</h3>
                        <div className="text-gray-700 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Mission statement..." /></div>
                    </section>
                )}

                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-2xl font-bold text-green-700 mb-4">🌍 Experience</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-4 bg-white p-4 rounded-xl shadow-sm border border-green-100">
                                <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Job" /></h4>
                                <div className="text-green-600 font-medium"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                <div className="text-gray-600 text-sm mt-1"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Description" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-bold text-green-700 mb-4">🌿 Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-4 py-2 bg-green-200 text-green-800 rounded-full font-semibold text-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-bold text-green-700 mb-4">🤝 Volunteering</h3>
                            {volunteer.map((vol: any, i: number) => (
                                <div key={i} className="mb-3 bg-white p-3 rounded-lg shadow-sm">
                                    <div className="font-bold text-sm"><EditableText value={vol.role || ''} onSave={(v) => onUpdate?.('volunteer', 'role', v, i)} isEditing={isEditing} placeholder="Role" /></div>
                                    <div className="text-green-600 text-xs"><EditableText value={vol.organization || ''} onSave={(v) => onUpdate?.('volunteer', 'organization', v, i)} isEditing={isEditing} placeholder="Org" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mt-8">
                        <h3 className="text-2xl font-bold text-green-700 mb-4">♻️ Green Initiatives</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-500">
                                    <h4 className="font-bold text-green-800"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Project" /></h4>
                                    <div className="text-sm text-gray-600 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="Impact" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

// 5. Startup Hustler Template
export const StartupHustlerTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="p-8 bg-black text-white">
                <h1 className="text-5xl font-black"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="NAME" /></h1>
                <h2 className="text-2xl text-yellow-400 mt-2 font-bold"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="Entrepreneur • Hustler" /></h2>
                <div className="mt-4 text-sm flex gap-4 text-gray-400">
                    {personalInfo?.email && <span>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="Email" /></span>}
                    {personalInfo?.linkedIn && <span>🔗 <EditableText value={personalInfo.linkedIn} onSave={(v) => onUpdate?.('personalInfo', 'linkedIn', v)} isEditing={isEditing} placeholder="LinkedIn" /></span>}
                </div>
                <div className="mt-2 text-yellow-400 text-sm font-mono">
                    💡 Building the future, one startup at a time
                </div>
            </header>
            <div className="p-8">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8 p-4 bg-gray-50 border-l-4 border-black">
                        <h3 className="text-lg font-black mb-2 uppercase">The Pitch</h3>
                        <div className="text-gray-800"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="Elevator pitch..." /></div>
                    </section>
                )}

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-2xl font-black mb-4">🚀 VENTURES</h3>
                        <div className="grid grid-cols-1 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="mb-2 p-4 border-2 border-black bg-yellow-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                    <h4 className="font-bold text-xl"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="Startup Name" /></h4>
                                    <div className="text-sm mt-1 font-medium"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="What you built" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {(visibleSections?.experience !== false) && experience?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-black mb-4">💼 EXPERIENCE</h3>
                            {experience.map((exp: any, i: number) => (
                                <div key={i} className="mb-6">
                                    <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="Role" /></h4>
                                    <div className="font-bold text-yellow-600 bg-black inline-block px-2 text-sm"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="Company" /></div>
                                    <div className="text-gray-600 text-sm mt-1"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="Desc" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    <div>
                        {(visibleSections?.skills !== false) && skills?.length > 0 && (
                            <section className="mb-8">
                                <h3 className="text-2xl font-black mb-4">⚡ STACK</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skills.map((s: string, i: number) => <span key={i} className="px-3 py-1 bg-black text-white font-bold text-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="Skill" /></span>)}
                                </div>
                            </section>
                        )}

                        {(visibleSections?.education !== false) && education?.length > 0 && (
                            <section>
                                <h3 className="text-2xl font-black mb-4">🎓 EDUCATION</h3>
                                {education.map((edu: any, i: number) => (
                                    <div key={i} className="mb-3">
                                        <div className="font-bold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="School" /></div>
                                        <div className="text-sm text-gray-600"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="Degree" /></div>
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

export default RetroWaveTemplate;
