import EditableText from "../EditableText";

// Final Gen Z Templates

// 1. Aesthetic Pastel Template
export const AestheticPastelTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="p-8">
                <div className="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-xl">
                    <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="name ✨" /></h1>
                    <h2 className="text-xl text-purple-600 mt-2"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="dream job 💫" /></h2>
                    <div className="flex gap-4 mt-4 text-sm text-gray-500">
                        {personalInfo?.email && <span>✉️ <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="email" /></span>}
                        {personalInfo?.phone && <span>📱 <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="phone" /></span>}
                    </div>
                </div>
            </header>
            <div className="p-8">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-6 bg-white/40 backdrop-blur p-4 rounded-2xl">
                        <h3 className="text-xl font-bold text-purple-600 mb-2">about me 🌸</h3>
                        <div className="text-gray-600 leading-relaxed"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="bio..." /></div>
                    </section>
                )}

                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-2xl font-bold text-purple-600 mb-4">experience 💼</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-4 bg-white/60 backdrop-blur p-4 rounded-2xl shadow-sm">
                                <h4 className="font-bold text-lg"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="job" /></h4>
                                <div className="text-purple-600 font-medium"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="company" /></div>
                                <div className="text-sm text-gray-500 mt-1"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="details" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-2 gap-6">
                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-bold text-purple-600 mb-4">education 🎓</h3>
                            {education.map((edu: any, i: number) => (
                                <div key={i} className="mb-3 bg-white/40 backdrop-blur p-3 rounded-xl">
                                    <div className="font-bold"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="school" /></div>
                                    <div className="text-sm text-gray-500"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="degree" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-2xl font-bold text-purple-600 mb-4">skills ⭐</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-4 py-2 bg-white/60 backdrop-blur text-purple-700 rounded-full font-semibold text-sm shadow-sm"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="skill" /></span>)}
                            </div>
                        </section>
                    )}
                </div>

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mt-6">
                        <h3 className="text-2xl font-bold text-purple-600 mb-4">projects 🎨</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="bg-white/50 backdrop-blur p-4 rounded-2xl border border-white">
                                    <h4 className="font-bold text-purple-700"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="project" /></h4>
                                    <div className="text-sm text-gray-600 mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="desc" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

// 2. Street Style Template
export const StreetStyleTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="p-8 bg-black text-white transform -skew-y-2 mb-8">
                <div className="transform skew-y-2">
                    <h1 className="text-6xl font-black uppercase"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="NAME" /></h1>
                    <h2 className="text-2xl text-yellow-400 mt-2 font-bold"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="TITLE" /></h2>
                    <div className="mt-4 flex gap-4 text-sm font-bold text-gray-400">
                        {personalInfo?.email && <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="EMAIL" />}
                        {personalInfo?.phone && <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="PHONE" />}
                    </div>
                </div>
            </header>
            <div className="p-8">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8">
                        <h3 className="text-2xl font-black uppercase mb-4 transform -skew-x-6 inline-block bg-black text-white px-4 py-1">ABOUT</h3>
                        <div className="text-black font-bold border-l-4 border-yellow-400 pl-4"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="BIO..." /></div>
                    </section>
                )}

                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-3xl font-black uppercase mb-4 transform -skew-x-6 inline-block bg-yellow-400 px-4 py-2">EXPERIENCE</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-4 p-4 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                <h4 className="font-black text-xl uppercase"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="JOB" /></h4>
                                <div className="font-bold bg-black text-white inline-block px-2"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="COMPANY" /></div>
                                <div className="mt-2 font-medium"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="DESC" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-3xl font-black uppercase mb-4 transform -skew-x-6 inline-block bg-yellow-400 px-4 py-2">SKILLS</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((s: string, i: number) => <span key={i} className="px-4 py-2 bg-black text-white font-black uppercase transform hover:skew-x-6 transition"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="SKILL" /></span>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section>
                            <h3 className="text-3xl font-black uppercase mb-4 transform -skew-x-6 inline-block bg-yellow-400 px-4 py-2">EDUCATION</h3>
                            {education.map((edu: any, i: number) => (
                                <div key={i} className="mb-4 border-l-4 border-black pl-4">
                                    <div className="font-black uppercase"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="SCHOOL" /></div>
                                    <div className="font-bold"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="DEGREE" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mt-8">
                        <h3 className="text-3xl font-black uppercase mb-4 transform -skew-x-6 inline-block bg-yellow-400 px-4 py-2">PROJECTS</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="p-4 bg-gray-100 border-4 border-black">
                                    <h4 className="font-black uppercase"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="PROJECT" /></h4>
                                    <div className="text-sm font-bold mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="DESC" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

// 3. Minimal Art Template
export const MinimalArtTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, languages } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-white min-h-[297mm] p-12 ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="mb-12">
                <div className="w-24 h-1 bg-black mb-6"></div>
                <h1 className="text-7xl font-light tracking-tighter"><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="name" /></h1>
                <h2 className="text-2xl font-light text-gray-500 mt-4"><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="title" /></h2>
                <div className="mt-6 flex gap-6 text-sm font-light text-gray-400">
                    {personalInfo?.email && <EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="email" />}
                    {personalInfo?.phone && <EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="phone" />}
                    {personalInfo?.portfolio && <EditableText value={personalInfo.portfolio} onSave={(v) => onUpdate?.('personalInfo', 'portfolio', v)} isEditing={isEditing} placeholder="portfolio" />}
                </div>
            </header>

            {personalInfo?.summary && (visibleSections?.summary !== false) && (
                <section className="mb-12">
                    <div className="w-16 h-0.5 bg-black mb-6"></div>
                    <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-6">About</h3>
                    <div className="text-xl font-light leading-relaxed text-gray-800"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="summary..." /></div>
                </section>
            )}

            <div className="grid grid-cols-3 gap-12">
                <div className="col-span-2">
                    {(visibleSections?.experience !== false) && experience?.length > 0 && (
                        <section className="mb-12">
                            <div className="w-16 h-0.5 bg-black mb-6"></div>
                            <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-8">Experience</h3>
                            {experience.map((exp: any, i: number) => (
                                <div key={i} className="mb-10">
                                    <h4 className="text-2xl font-light"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="position" /></h4>
                                    <div className="text-gray-500 font-light mb-2"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="company" /></div>
                                    <div className="text-gray-600 font-light leading-relaxed"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="description" /></div>
                                </div>
                            ))}
                        </section>
                    )}

                    {(visibleSections?.projects !== false) && projects?.length > 0 && (
                        <section>
                            <div className="w-16 h-0.5 bg-black mb-6"></div>
                            <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-8">Projects</h3>
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="mb-6">
                                    <h4 className="text-xl font-light"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="project" /></h4>
                                    <div className="text-gray-500 font-light text-sm"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="description" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                <div className="col-span-1">
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section className="mb-12">
                            <div className="w-16 h-0.5 bg-black mb-6"></div>
                            <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-8">Skills</h3>
                            <div className="space-y-3">
                                {skills.map((s: string, i: number) => <div key={i} className="text-lg font-light"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="skill" /></div>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section className="mb-12">
                            <div className="w-16 h-0.5 bg-black mb-6"></div>
                            <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-8">Education</h3>
                            {education.map((edu: any, i: number) => (
                                <div key={i} className="mb-6">
                                    <div className="text-lg font-light"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="school" /></div>
                                    <div className="text-gray-500 font-light text-sm"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="degree" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

// 4. Pop Art Template
export const PopArtTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, visibleSections }: any) => {
    const { personalInfo, experience, education, skills, projects, certifications } = data;
    return (
        <div className={`max-w-4xl mx-auto bg-yellow-300 min-h-[297mm] ${isPDFMode ? 'tight-spacing' : ''}`}>
            <header className="p-8 bg-red-500 text-white border-8 border-black">
                <h1 className="text-6xl font-black uppercase" style={{ textShadow: '4px 4px 0px #000' }}><EditableText value={personalInfo?.fullName || ''} onSave={(v) => onUpdate?.('personalInfo', 'fullName', v)} isEditing={isEditing} placeholder="NAME!" /></h1>
                <h2 className="text-2xl font-bold mt-2" style={{ textShadow: '2px 2px 0px #000' }}><EditableText value={personalInfo?.jobTitle || ''} onSave={(v) => onUpdate?.('personalInfo', 'jobTitle', v)} isEditing={isEditing} placeholder="TITLE!" /></h2>
                <div className="mt-4 font-bold flex gap-4 text-sm">
                    {personalInfo?.email && <span className="bg-black px-2 py-1"><EditableText value={personalInfo.email} onSave={(v) => onUpdate?.('personalInfo', 'email', v)} isEditing={isEditing} placeholder="EMAIL!" /></span>}
                    {personalInfo?.phone && <span className="bg-black px-2 py-1"><EditableText value={personalInfo.phone} onSave={(v) => onUpdate?.('personalInfo', 'phone', v)} isEditing={isEditing} placeholder="PHONE!" /></span>}
                </div>
            </header>
            <div className="p-8">
                {personalInfo?.summary && (visibleSections?.summary !== false) && (
                    <section className="mb-8 p-4 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="text-2xl font-black uppercase mb-2 bg-blue-500 text-white inline-block px-2 border-2 border-black">WHO AM I?</h3>
                        <div className="text-lg font-bold"><EditableText value={personalInfo.summary} onSave={(v) => onUpdate?.('personalInfo', 'summary', v)} multiline isEditing={isEditing} placeholder="BIO!" /></div>
                    </section>
                )}

                {(visibleSections?.experience !== false) && experience?.length > 0 && (
                    <section className="mb-6">
                        <h3 className="text-4xl font-black uppercase mb-4 bg-blue-500 text-white inline-block px-4 py-2 border-4 border-black" style={{ textShadow: '3px 3px 0px #000' }}>EXPERIENCE!</h3>
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="mb-4 p-4 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                <h4 className="font-black text-2xl uppercase"><EditableText value={exp.jobTitle || ''} onSave={(v) => onUpdate?.('experience', 'jobTitle', v, i)} isEditing={isEditing} placeholder="JOB!" /></h4>
                                <div className="font-bold text-lg text-blue-600"><EditableText value={exp.company || ''} onSave={(v) => onUpdate?.('experience', 'company', v, i)} isEditing={isEditing} placeholder="COMPANY!" /></div>
                                <div className="mt-2 font-medium"><EditableText value={exp.description || ''} onSave={(v) => onUpdate?.('experience', 'description', v, i)} multiline isEditing={isEditing} placeholder="DESC!" /></div>
                            </div>
                        ))}
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {(visibleSections?.skills !== false) && skills?.length > 0 && (
                        <section>
                            <h3 className="text-4xl font-black uppercase mb-4 bg-green-500 text-white inline-block px-4 py-2 border-4 border-black" style={{ textShadow: '3px 3px 0px #000' }}>SKILLS!</h3>
                            <div className="flex flex-wrap gap-3">
                                {skills.map((s: string, i: number) => <span key={i} className="px-4 py-2 bg-white border-4 border-black font-black uppercase text-lg hover:bg-green-200 transition-colors"><EditableText value={s} onSave={(v) => { const u = [...skills]; u[i] = v; onUpdate?.('skills', '', u.join(',')); }} isEditing={isEditing} placeholder="SKILL!" /></span>)}
                            </div>
                        </section>
                    )}

                    {(visibleSections?.education !== false) && education?.length > 0 && (
                        <section>
                            <h3 className="text-4xl font-black uppercase mb-4 bg-pink-500 text-white inline-block px-4 py-2 border-4 border-black" style={{ textShadow: '3px 3px 0px #000' }}>SCHOOL!</h3>
                            {education.map((edu: any, i: number) => (
                                <div key={i} className="mb-4 p-3 bg-white border-4 border-black">
                                    <div className="font-black uppercase text-xl"><EditableText value={edu.school || ''} onSave={(v) => onUpdate?.('education', 'school', v, i)} isEditing={isEditing} placeholder="SCHOOL!" /></div>
                                    <div className="font-bold"><EditableText value={edu.degree || ''} onSave={(v) => onUpdate?.('education', 'degree', v, i)} isEditing={isEditing} placeholder="DEGREE!" /></div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>

                {(visibleSections?.projects !== false) && projects?.length > 0 && (
                    <section className="mt-8">
                        <h3 className="text-4xl font-black uppercase mb-4 bg-purple-500 text-white inline-block px-4 py-2 border-4 border-black" style={{ textShadow: '3px 3px 0px #000' }}>PROJECTS!</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((proj: any, i: number) => (
                                <div key={i} className="p-4 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                    <h4 className="font-black uppercase text-purple-600"><EditableText value={proj.name || ''} onSave={(v) => onUpdate?.('projects', 'name', v, i)} isEditing={isEditing} placeholder="PROJECT!" /></h4>
                                    <div className="font-bold text-sm mt-1"><EditableText value={proj.description || ''} onSave={(v) => onUpdate?.('projects', 'description', v, i)} multiline isEditing={isEditing} placeholder="DESC!" /></div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default AestheticPastelTemplate;
