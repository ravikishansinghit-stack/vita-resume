import { Mail, Phone, MapPin, Globe, Linkedin, ArrowRight } from "lucide-react";
import EditableText from "../EditableText";

interface CareerChangeTemplateProps {
  data: any;
  onUpdate?: (section: string, field: string, value: string, index?: number) => void;
  isEditing?: boolean;
  isPDFMode?: boolean;
  sectionOrder?: string[];
  visibleSections?: Record<string, boolean>;
}

const CareerChangeTemplate = ({
  data,
  onUpdate,
  isEditing = false,
  isPDFMode = false,
  sectionOrder = ['summary', 'skills', 'experience', 'projects', 'education', 'certifications', 'languages'],
  visibleSections
}: CareerChangeTemplateProps) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

  return (
    <div className={`max-w-4xl mx-auto bg-white p-8 shadow-lg min-h-[297mm] resume-wrapper ${isPDFMode ? 'tight-spacing' : ''}`}>
      {/* Career Change Header */}
      <header className="bg-gradient-to-r from-emerald-600 to-blue-600 text-white p-8 rounded-lg mb-8 no-break">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              <EditableText
                value={personalInfo?.fullName || ''}
                onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
                placeholder="Career Changer"
                isEditing={isEditing}
                className="inline-block text-white"
              />
            </h1>
            {personalInfo?.jobTitle && (
              <p className="text-xl opacity-90 font-medium">
                <EditableText
                  value={personalInfo.jobTitle}
                  onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
                  isEditing={isEditing}
                  className="inline-block text-white"
                  placeholder="Transitioning Professional"
                />
              </p>
            )}
          </div>
          <ArrowRight className="w-16 h-16 opacity-30" />
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          {personalInfo?.email && (
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              <EditableText
                value={personalInfo.email}
                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                isEditing={isEditing}
                className="inline-block text-white"
                placeholder="email@transition.com"
              />
            </div>
          )}
          {personalInfo?.phone && (
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2" />
              <EditableText
                value={personalInfo.phone}
                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                isEditing={isEditing}
                className="inline-block text-white"
                placeholder="Phone"
              />
            </div>
          )}
          {personalInfo?.location && (
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-2" />
              <EditableText
                value={personalInfo.location}
                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                isEditing={isEditing}
                className="inline-block text-white"
                placeholder="Location"
              />
            </div>
          )}
          {personalInfo?.linkedIn && (
            <div className="flex items-center">
              <Linkedin className="w-4 h-4 mr-2" />
              <EditableText
                value={personalInfo.linkedIn}
                onSave={(value) => onUpdate?.('personalInfo', 'linkedIn', value)}
                isEditing={isEditing}
                className="inline-block text-white"
                placeholder="LinkedIn"
              />
            </div>
          )}
        </div>
      </header>

      {/* Career Transition Statement */}
      {personalInfo?.summary && (visibleSections?.summary !== false) && (
        <section className="mb-8 no-break">
          <h2 className="text-xl font-bold text-emerald-600 mb-4 flex items-center">
            <ArrowRight className="w-5 h-5 mr-2" />
            Career Transition Statement
          </h2>
          <div className="text-gray-700 leading-relaxed bg-emerald-50 p-6 rounded-lg border-l-4 border-emerald-500">
            <EditableText
              value={personalInfo.summary}
              onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
              multiline
              isEditing={isEditing}
              className="inline-block w-full"
              placeholder="Why you're changing careers and what transferable value you bring"
            />
          </div>
        </section>
      )}

      {/* Transferable Skills - Priority */}
      {(visibleSections?.skills !== false) && skills?.length > 0 && (
        <section className="mb-8 no-break">
          <h2 className="text-xl font-bold text-emerald-600 mb-6 border-b-2 border-emerald-300 pb-2">
            Transferable Skills & Core Competencies
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill: string, index: number) => (
              <div key={index} className="flex items-center bg-emerald-100 text-emerald-800 px-4 py-3 rounded-lg border border-emerald-300">
                <ArrowRight className="w-4 h-4 mr-3" />
                <EditableText
                  value={skill || ''}
                  onSave={(value) => {
                    const updatedSkills = [...skills];
                    updatedSkills[index] = value;
                    onUpdate?.('skills', '', updatedSkills.join(','));
                  }}
                  isEditing={isEditing}
                  className="inline-block"
                  placeholder="Transferable Skill"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {(visibleSections?.experience !== false) && experience?.length > 0 && (
        <section className="mb-8 section-break">
          <h2 className="text-xl font-bold text-emerald-600 mb-6 border-b-2 border-emerald-300 pb-2">
            Professional Experience
          </h2>
          <div className="space-y-6">
            {experience.map((exp: any, index: number) => (
              <div key={index} className="bg-emerald-50 p-6 rounded-lg border border-emerald-200 allow-break">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      <EditableText
                        value={exp.jobTitle || ''}
                        onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Previous Position"
                      />
                    </h3>
                    <p className="text-emerald-600 font-semibold">
                      <EditableText
                        value={exp.company || ''}
                        onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Previous Company"
                      />
                    </p>
                  </div>
                  <span className="text-gray-600 font-medium bg-white px-3 py-1 rounded shadow">
                    <EditableText
                      value={exp.startDate || ''}
                      onSave={(value) => onUpdate?.('experience', 'startDate', value, index)}
                      isEditing={isEditing}
                      className="inline-block"
                      placeholder="Start"
                    />
                    {' - '}
                    {exp.current ? 'Present' : (
                      <EditableText
                        value={exp.endDate || ''}
                        onSave={(value) => onUpdate?.('experience', 'endDate', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="End"
                      />
                    )}
                  </span>
                </div>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  <EditableText
                    value={exp.description || ''}
                    onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                    multiline
                    isEditing={isEditing}
                    className="inline-block w-full"
                    placeholder="Focus on transferable achievements and skills relevant to your new career"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Transition Projects */}
      {(visibleSections?.projects !== false) && projects?.length > 0 && (
        <section className="mb-8 section-break">
          <h2 className="text-xl font-bold text-emerald-600 mb-6 border-b-2 border-emerald-300 pb-2">
            Career Transition Projects
          </h2>
          <div className="space-y-6">
            {projects.map((project: any, index: number) => (
              <div key={index} className="bg-emerald-50 p-6 rounded-lg border border-emerald-200 allow-break">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  <EditableText
                    value={project.name || ''}
                    onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                    isEditing={isEditing}
                    className="inline-block"
                    placeholder="Transition Project"
                  />
                </h3>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  <EditableText
                    value={project.description || ''}
                    onSave={(value) => onUpdate?.('projects', 'description', value, index)}
                    multiline
                    isEditing={isEditing}
                    className="inline-block w-full"
                    placeholder="Projects that demonstrate your commitment to your new career path"
                  />
                </div>
                {project.technologies && (
                  <p className="text-emerald-600 mt-2 font-medium">
                    New Skills Applied: {project.technologies}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {(visibleSections?.education !== false) && education?.length > 0 && (
        <section className="mb-8 no-break">
          <h2 className="text-xl font-bold text-emerald-600 mb-6 border-b-2 border-emerald-300 pb-2">
            Education & Professional Development
          </h2>
          <div className="space-y-4">
            {education.map((edu: any, index: number) => (
              <div key={index} className="flex justify-between items-center bg-emerald-50 p-4 rounded-lg no-break">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    <EditableText
                      value={edu.degree || ''}
                      onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                      isEditing={isEditing}
                      className="inline-block"
                      placeholder="Degree/Certification"
                    />
                  </h3>
                  <p className="text-emerald-600 font-semibold">
                    <EditableText
                      value={edu.school || ''}
                      onSave={(value) => onUpdate?.('education', 'school', value, index)}
                      isEditing={isEditing}
                      className="inline-block"
                      placeholder="Institution"
                    />
                  </p>
                </div>
                <span className="text-gray-600 font-medium">
                  <EditableText
                    value={edu.graduationDate || ''}
                    onSave={(value) => onUpdate?.('education', 'graduationDate', value, index)}
                    isEditing={isEditing}
                    className="inline-block"
                    placeholder="Year"
                  />
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
        <section className="mb-8 section-break">
          <h2 className="text-xl font-bold text-emerald-600 mb-6 border-b-2 border-emerald-300 pb-2">
            New Certifications & Training
          </h2>
          <div className="space-y-4">
            {certifications.map((cert: any, index: number) => (
              <div key={index} className="bg-emerald-50 p-4 rounded-lg allow-break">
                <h3 className="text-lg font-bold text-gray-900">
                  <EditableText
                    value={cert.name || ''}
                    onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                    isEditing={isEditing}
                    className="inline-block"
                    placeholder="Certification Name"
                  />
                </h3>
                <div className="flex justify-between text-emerald-700 mt-1">
                  <span>
                    <EditableText
                      value={cert.issuer || ''}
                      onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)}
                      isEditing={isEditing}
                      className="inline-block"
                      placeholder="Issuing Organization"
                    />
                  </span>
                  <span>
                    <EditableText
                      value={cert.date || ''}
                      onSave={(value) => onUpdate?.('certifications', 'date', value, index)}
                      isEditing={isEditing}
                      className="inline-block"
                      placeholder="Date"
                    />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {(visibleSections?.languages !== false) && languages?.length > 0 && (
        <section className="mb-8 no-break">
          <h2 className="text-xl font-bold text-emerald-600 mb-6 border-b-2 border-emerald-300 pb-2">
            Languages
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {languages.map((lang: any, index: number) => (
              <div key={index} className="flex justify-between items-center bg-white border border-emerald-200 p-3 rounded-lg shadow-sm">
                <span className="font-bold text-gray-800">
                  <EditableText
                    value={lang.language || ''}
                    onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                    isEditing={isEditing}
                    className="inline-block"
                    placeholder="Language"
                  />
                </span>
                <span className="text-emerald-600 text-sm">
                  <EditableText
                    value={lang.proficiency || ''}
                    onSave={(value) => onUpdate?.('languages', 'proficiency', value, index)}
                    isEditing={isEditing}
                    className="inline-block"
                    placeholder="Proficiency"
                  />
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default CareerChangeTemplate;