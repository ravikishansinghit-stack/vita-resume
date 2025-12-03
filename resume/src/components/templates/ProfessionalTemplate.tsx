import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import EditableText from "../EditableText";

interface ProfessionalTemplateProps {
  data: any;
  onUpdate?: (section: string, field: string, value: string, index?: number) => void;
  isEditing?: boolean;
  isPDFMode?: boolean;
  sectionOrder?: string[];
  activeSection?: string | null;
  visibleSections?: Record<string, boolean>;
}

const ProfessionalTemplate = ({ data, onUpdate, isEditing = false, isPDFMode = false, activeSection, visibleSections }: ProfessionalTemplateProps) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data || {};

  return (
    <div className={`resume-wrapper ${isPDFMode ? 'pdf-mode' : ''} bg-white`}>
      {/* Side Panel */}
      <div className="grid grid-cols-3 min-h-[297mm]">
        {/* Left Sidebar */}
        <div className="col-span-1 bg-slate-800 text-white p-6">
          {/* Personal Info */}
          <div className="no-break mb-8">
            <div className="w-24 h-24 bg-slate-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-bold">
                {personalInfo?.fullName?.split(' ').map(n => n[0]).join('') || 'AD'}
              </span>
            </div>
            <h1 className="text-xl font-bold text-center mb-2">
              <EditableText
                value={personalInfo?.fullName || 'Your Name'}
                onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                isEditing={isEditing}
                placeholder="Your Name"
              />
            </h1>
            {personalInfo?.jobTitle && (
              <p className="text-slate-300 text-center text-sm font-medium">
                <EditableText
                  value={personalInfo.jobTitle}
                  onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                  isEditing={isEditing}
                  placeholder="Job Title"
                />
              </p>
            )}
          </div>

          {/* Contact */}
          <div className="no-break mb-8">
            <h2 className="text-lg font-bold mb-4 text-white border-b border-slate-600 pb-2">
              Contact
            </h2>
            <div className="space-y-3 text-sm">
              {personalInfo?.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-300">
                    <EditableText
                      value={personalInfo.email}
                      onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                      isEditing={isEditing}
                      placeholder="Email"
                    />
                  </span>
                </div>
              )}
              {personalInfo?.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-300">
                    <EditableText
                      value={personalInfo.phone}
                      onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                      isEditing={isEditing}
                      placeholder="Phone"
                    />
                  </span>
                </div>
              )}
              {personalInfo?.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-300">
                    <EditableText
                      value={personalInfo.location}
                      onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                      isEditing={isEditing}
                      placeholder="Location"
                    />
                  </span>
                </div>
              )}
              {personalInfo?.portfolio && (
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-300 break-all">
                    <EditableText
                      value={personalInfo.portfolio}
                      onSave={(value) => onUpdate?.('personalInfo', 'portfolio', value)}
                      isEditing={isEditing}
                      placeholder="Portfolio"
                    />
                  </span>
                </div>
              )}
              {personalInfo?.linkedIn && (
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-300 break-all">
                    <EditableText
                      value={personalInfo.linkedIn}
                      onSave={(value) => onUpdate?.('personalInfo', 'linkedIn', value)}
                      isEditing={isEditing}
                      placeholder="LinkedIn"
                    />
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Skills */}
          {(visibleSections?.skills !== false) && skills?.length > 0 && (
            <div className="no-break mb-8">
              <h2 className="text-lg font-bold mb-4 text-white border-b border-slate-600 pb-2">
                Skills
              </h2>
              <div className="space-y-3">
                {skills.map((skill: string, index: number) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">
                      <EditableText
                        value={skill}
                        onSave={(value) => {
                          const updatedSkills = [...skills];
                          updatedSkills[index] = value;
                          onUpdate?.('skills', '', updatedSkills.join(','));
                        }}
                        isEditing={isEditing}
                        placeholder="Skill"
                      />
                    </span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(dot => (
                        <div key={dot} className="w-2 h-2 rounded-full bg-slate-500"></div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {(visibleSections?.education !== false) && education?.length > 0 && (
            <div className="no-break">
              <h2 className="text-lg font-bold mb-4 text-white border-b border-slate-600 pb-2">
                Education
              </h2>
              <div className="space-y-4">
                {education.map((edu: any, index: number) => (
                  <div key={index}>
                    <h3 className="font-semibold text-white text-sm">
                      <EditableText
                        value={edu.degree || 'Degree'}
                        onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                        isEditing={isEditing}
                        placeholder="Degree"
                      />
                    </h3>
                    <p className="text-slate-300 text-sm">
                      <EditableText
                        value={edu.school || 'School Name'}
                        onSave={(value) => onUpdate?.('education', 'school', value, index)}
                        isEditing={isEditing}
                        placeholder="School"
                      />
                    </p>
                    <p className="text-slate-400 text-xs">
                      <EditableText
                        value={edu.graduationDate || 'Graduation Date'}
                        onSave={(value) => onUpdate?.('education', 'graduationDate', value, index)}
                        isEditing={isEditing}
                        placeholder="Year"
                      />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
            <div className="no-break mb-8">
              <h2 className="text-lg font-bold mb-4 text-white border-b border-slate-600 pb-2">
                Certifications
              </h2>
              <div className="space-y-3">
                {certifications.map((cert: any, index: number) => (
                  <div key={index}>
                    <h3 className="font-semibold text-white text-sm">
                      <EditableText
                        value={cert.name}
                        onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                        isEditing={isEditing}
                        placeholder="Certification"
                      />
                    </h3>
                    <p className="text-slate-300 text-xs">
                      <EditableText
                        value={cert.issuer}
                        onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)}
                        isEditing={isEditing}
                        placeholder="Issuer"
                      />
                    </p>
                    <p className="text-slate-400 text-xs">
                      <EditableText
                        value={cert.date}
                        onSave={(value) => onUpdate?.('certifications', 'date', value, index)}
                        isEditing={isEditing}
                        placeholder="Date"
                      />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {(visibleSections?.languages !== false) && languages?.length > 0 && (
            <div className="no-break">
              <h2 className="text-lg font-bold mb-4 text-white border-b border-slate-600 pb-2">
                Languages
              </h2>
              <div className="space-y-2">
                {languages.map((lang: any, index: number) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-slate-300 text-sm">
                      <EditableText
                        value={lang.language}
                        onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                        isEditing={isEditing}
                        placeholder="Language"
                      />
                    </span>
                    <span className="text-slate-400 text-xs">
                      <EditableText
                        value={lang.proficiency}
                        onSave={(value) => onUpdate?.('languages', 'proficiency', value, index)}
                        isEditing={isEditing}
                        placeholder="Proficiency"
                      />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Content */}
        <div className="col-span-2 p-8">
          {/* Summary */}
          {personalInfo?.summary && (visibleSections?.summary !== false) && (
            <section className="no-break mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-300 pb-2">
                Professional Summary
              </h2>
              <div className="text-slate-700 leading-relaxed">
                <EditableText
                  value={personalInfo.summary}
                  onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
                  multiline
                  isEditing={isEditing}
                  placeholder="Professional Summary"
                />
              </div>
            </section>
          )}

          {/* Experience */}
          {(visibleSections?.experience !== false) && experience?.length > 0 && (
            <section className="no-break mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-slate-300 pb-2">
                Professional Experience
              </h2>
              <div className="space-y-6">
                {experience.map((exp: any, index: number) => (
                  <div key={index} className="no-break relative pl-6">
                    <div className="absolute left-0 top-2 w-3 h-3 bg-slate-800 rounded-full"></div>
                    <div className="absolute left-1.5 top-5 w-0.5 h-full bg-slate-300"></div>

                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">
                          <EditableText
                            value={exp.jobTitle || 'Job Title'}
                            onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                            isEditing={isEditing}
                            placeholder="Job Title"
                          />
                        </h3>
                        <p className="text-lg font-semibold text-slate-700">
                          <EditableText
                            value={exp.company || 'Company Name'}
                            onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                            isEditing={isEditing}
                            placeholder="Company"
                          />
                        </p>
                      </div>
                      <span className="text-slate-600 font-medium bg-slate-100 px-3 py-1 rounded text-sm">
                        <EditableText
                          value={exp.startDate || ''}
                          onSave={(value) => onUpdate?.('experience', 'startDate', value, index)}
                          isEditing={isEditing}
                          placeholder="Start"
                        />
                        {' - '}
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
                    <div className="text-slate-700 leading-relaxed whitespace-pre-line">
                      <EditableText
                        value={exp.description}
                        onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                        multiline
                        isEditing={isEditing}
                        placeholder="Description"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {(visibleSections?.projects !== false) && projects?.length > 0 && (
            <section className="no-break">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-slate-300 pb-2">
                Key Projects
              </h2>
              <div className="space-y-6">
                {projects.map((project: any, index: number) => (
                  <div key={index} className="no-break bg-slate-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      <EditableText
                        value={project.name || 'Project Name'}
                        onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                        isEditing={isEditing}
                        placeholder="Project Name"
                      />
                    </h3>
                    <div className="text-slate-700 leading-relaxed whitespace-pre-line mb-2">
                      <EditableText
                        value={project.description}
                        onSave={(value) => onUpdate?.('projects', 'description', value, index)}
                        multiline
                        isEditing={isEditing}
                        placeholder="Project Description"
                      />
                    </div>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.split(',').map((tech: string, techIndex: number) => (
                          <span key={techIndex} className="px-2 py-1 bg-slate-800 text-white text-xs rounded">
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Awards */}
          {(visibleSections?.awards !== false) && awards?.length > 0 && (
            <section className="no-break mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-slate-300 pb-2">
                Awards
              </h2>
              <div className="space-y-6">
                {awards.map((award: any, index: number) => (
                  <div key={index} className="no-break">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">
                          <EditableText
                            value={award.title || ''}
                            onSave={(value) => onUpdate?.('awards', 'title', value, index)}
                            isEditing={isEditing}
                            placeholder="Award Title"
                          />
                        </h3>
                        <p className="text-lg font-semibold text-slate-700">
                          <EditableText
                            value={award.awarder || ''}
                            onSave={(value) => onUpdate?.('awards', 'awarder', value, index)}
                            isEditing={isEditing}
                            placeholder="Awarder"
                          />
                        </p>
                      </div>
                      <span className="text-slate-600 font-medium bg-slate-100 px-3 py-1 rounded text-sm">
                        <EditableText
                          value={award.date || ''}
                          onSave={(value) => onUpdate?.('awards', 'date', value, index)}
                          isEditing={isEditing}
                          placeholder="Date"
                        />
                      </span>
                    </div>
                    <div className="text-slate-700 leading-relaxed whitespace-pre-line">
                      <EditableText
                        value={award.summary || ''}
                        onSave={(value) => onUpdate?.('awards', 'summary', value, index)}
                        multiline
                        isEditing={isEditing}
                        placeholder="Award Description"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Publications */}
          {(visibleSections?.publications !== false) && publications?.length > 0 && (
            <section className="no-break mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-slate-300 pb-2">
                Publications
              </h2>
              <div className="space-y-6">
                {publications.map((pub: any, index: number) => (
                  <div key={index} className="no-break">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">
                          <EditableText
                            value={pub.name || ''}
                            onSave={(value) => onUpdate?.('publications', 'name', value, index)}
                            isEditing={isEditing}
                            placeholder="Publication Title"
                          />
                        </h3>
                        <p className="text-lg font-semibold text-slate-700">
                          <EditableText
                            value={pub.publisher || ''}
                            onSave={(value) => onUpdate?.('publications', 'publisher', value, index)}
                            isEditing={isEditing}
                            placeholder="Publisher"
                          />
                        </p>
                      </div>
                      <span className="text-slate-600 font-medium bg-slate-100 px-3 py-1 rounded text-sm">
                        <EditableText
                          value={pub.releaseDate || ''}
                          onSave={(value) => onUpdate?.('publications', 'releaseDate', value, index)}
                          isEditing={isEditing}
                          placeholder="Date"
                        />
                      </span>
                    </div>
                    <div className="text-slate-700 leading-relaxed whitespace-pre-line">
                      <EditableText
                        value={pub.summary || ''}
                        onSave={(value) => onUpdate?.('publications', 'summary', value, index)}
                        multiline
                        isEditing={isEditing}
                        placeholder="Publication Description"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Volunteer */}
          {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
            <section className="no-break mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-slate-300 pb-2">
                Volunteer Experience
              </h2>
              <div className="space-y-6">
                {volunteer.map((vol: any, index: number) => (
                  <div key={index} className="no-break relative pl-6">
                    <div className="absolute left-0 top-2 w-3 h-3 bg-slate-800 rounded-full"></div>
                    <div className="absolute left-1.5 top-5 w-0.5 h-full bg-slate-300"></div>

                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">
                          <EditableText
                            value={vol.organization || ''}
                            onSave={(value) => onUpdate?.('volunteer', 'organization', value, index)}
                            isEditing={isEditing}
                            placeholder="Organization"
                          />
                        </h3>
                        <p className="text-lg font-semibold text-slate-700">
                          <EditableText
                            value={vol.position || ''}
                            onSave={(value) => onUpdate?.('volunteer', 'position', value, index)}
                            isEditing={isEditing}
                            placeholder="Position"
                          />
                        </p>
                      </div>
                      <span className="text-slate-600 font-medium bg-slate-100 px-3 py-1 rounded text-sm">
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
                    <div className="text-slate-700 leading-relaxed whitespace-pre-line">
                      <EditableText
                        value={vol.summary || ''}
                        onSave={(value) => onUpdate?.('volunteer', 'summary', value, index)}
                        multiline
                        isEditing={isEditing}
                        placeholder="Description"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTemplate;