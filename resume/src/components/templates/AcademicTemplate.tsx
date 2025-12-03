import { Mail, Phone, MapPin, Globe, Linkedin, GraduationCap } from "lucide-react";
import EditableText from "../EditableText";

interface AcademicTemplateProps {
  data: any;
  onUpdate?: (section: string, field: string, value: string, index?: number) => void;
  isEditing?: boolean;
  isPDFMode?: boolean;
  sectionOrder?: string[];
  visibleSections?: Record<string, boolean>;
}

const AcademicTemplate = ({
  data,
  onUpdate,
  isEditing = false,
  isPDFMode = false,
  sectionOrder = ['summary', 'education', 'experience', 'skills', 'projects', 'certifications', 'languages'],
  visibleSections
}: AcademicTemplateProps) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

  return (
    <div className={`max-w-4xl mx-auto bg-white p-8 shadow-lg min-h-[297mm] resume-wrapper ${isPDFMode ? 'tight-spacing' : ''}`}>
      {/* Academic Header */}
      <header className="text-center border-b-2 border-blue-800 pb-6 mb-8 no-break">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">
          <EditableText
            value={personalInfo?.fullName || ''}
            onSave={(value) => onUpdate?.('personalInfo', 'fullName', value)}
            placeholder="Your Name"
            isEditing={isEditing}
            className="inline-block"
          />
        </h1>
        {personalInfo?.jobTitle && (
          <p className="text-lg text-blue-700 mb-4 font-medium">
            <EditableText
              value={personalInfo.jobTitle}
              onSave={(value) => onUpdate?.('personalInfo', 'jobTitle', value)}
              isEditing={isEditing}
              className="inline-block"
              placeholder="Academic Title"
            />
          </p>
        )}
        <div className="flex justify-center space-x-6 text-gray-600 text-sm">
          {personalInfo?.email && (
            <div className="flex items-center space-x-1">
              <Mail className="w-4 h-4" />
              <EditableText
                value={personalInfo.email}
                onSave={(value) => onUpdate?.('personalInfo', 'email', value)}
                isEditing={isEditing}
                className="inline-block"
                placeholder="email@university.edu"
              />
            </div>
          )}
          {personalInfo?.phone && (
            <div className="flex items-center space-x-1">
              <Phone className="w-4 h-4" />
              <EditableText
                value={personalInfo.phone}
                onSave={(value) => onUpdate?.('personalInfo', 'phone', value)}
                isEditing={isEditing}
                className="inline-block"
                placeholder="Phone"
              />
            </div>
          )}
          {personalInfo?.location && (
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <EditableText
                value={personalInfo.location}
                onSave={(value) => onUpdate?.('personalInfo', 'location', value)}
                isEditing={isEditing}
                className="inline-block"
                placeholder="Location"
              />
            </div>
          )}
        </div>
      </header>

      {/* Summary */}
      {personalInfo?.summary && (visibleSections?.summary !== false) && (
        <section className="mb-8 no-break">
          <h2 className="text-xl font-bold text-blue-900 mb-4 flex items-center">
            <GraduationCap className="w-5 h-5 mr-2" />
            Research Interests & Objectives
          </h2>
          <div className="text-gray-700 leading-relaxed bg-blue-50 p-4 rounded-lg">
            <EditableText
              value={personalInfo.summary}
              onSave={(value) => onUpdate?.('personalInfo', 'summary', value)}
              multiline
              isEditing={isEditing}
              className="inline-block w-full"
              placeholder="Research interests and academic objectives"
            />
          </div>
        </section>
      )}

      {/* Education - Priority for Academic */}
      {(visibleSections?.education !== false) && education?.length > 0 && (
        <section className="mb-8 section-break">
          <h2 className="text-xl font-bold text-blue-900 mb-6 border-b border-blue-300 pb-2">
            Education
          </h2>
          <div className="space-y-6">
            {education.map((edu: any, index: number) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg no-break">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      <EditableText
                        value={edu.degree || ''}
                        onSave={(value) => onUpdate?.('education', 'degree', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Degree"
                      />
                    </h3>
                    <p className="text-blue-700 font-semibold">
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
                {edu.gpa && (
                  <p className="text-gray-600">GPA: {edu.gpa}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {(visibleSections?.experience !== false) && experience?.length > 0 && (
        <section className="mb-8 section-break">
          <h2 className="text-xl font-bold text-blue-900 mb-6 border-b border-blue-300 pb-2">
            Academic & Professional Experience
          </h2>
          <div className="space-y-6">
            {experience.map((exp: any, index: number) => (
              <div key={index} className="allow-break">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      <EditableText
                        value={exp.jobTitle || ''}
                        onSave={(value) => onUpdate?.('experience', 'jobTitle', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Position"
                      />
                    </h3>
                    <p className="text-blue-700 font-semibold">
                      <EditableText
                        value={exp.company || ''}
                        onSave={(value) => onUpdate?.('experience', 'company', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Institution/Organization"
                      />
                    </p>
                  </div>
                  <span className="text-gray-600 font-medium">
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
                <div className="text-gray-700 leading-relaxed whitespace-pre-line ml-4">
                  <EditableText
                    value={exp.description || ''}
                    onSave={(value) => onUpdate?.('experience', 'description', value, index)}
                    multiline
                    isEditing={isEditing}
                    className="inline-block w-full"
                    placeholder="Research activities and responsibilities"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {(visibleSections?.skills !== false) && skills?.length > 0 && (
        <section className="mb-8 no-break">
          <h2 className="text-xl font-bold text-blue-900 mb-6 border-b border-blue-300 pb-2">
            Research Skills & Competencies
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill: string, index: number) => (
              <div key={index} className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                <EditableText
                  value={skill || ''}
                  onSave={(value) => {
                    const updatedSkills = [...skills];
                    updatedSkills[index] = value;
                    onUpdate?.('skills', '', updatedSkills.join(','));
                  }}
                  isEditing={isEditing}
                  className="inline-block"
                  placeholder="Skill"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects/Publications */}
      {(visibleSections?.projects !== false) && projects?.length > 0 && (
        <section className="mb-8 section-break">
          <h2 className="text-xl font-bold text-blue-900 mb-6 border-b border-blue-300 pb-2">
            Research Projects & Publications
          </h2>
          <div className="space-y-6">
            {projects.map((project: any, index: number) => (
              <div key={index} className="allow-break">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  <EditableText
                    value={project.name || ''}
                    onSave={(value) => onUpdate?.('projects', 'name', value, index)}
                    isEditing={isEditing}
                    className="inline-block"
                    placeholder="Research Project Title"
                  />
                </h3>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line ml-4">
                  <EditableText
                    value={project.description || ''}
                    onSave={(value) => onUpdate?.('projects', 'description', value, index)}
                    multiline
                    isEditing={isEditing}
                    className="inline-block w-full"
                    placeholder="Research methodology and findings"
                  />
                </div>
                {project.technologies && (
                  <p className="text-blue-600 mt-2 font-medium">
                    Research Methods: {project.technologies}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {(visibleSections?.certifications !== false) && certifications?.length > 0 && (
        <section className="mb-8 section-break">
          <h2 className="text-xl font-bold text-blue-900 mb-6 border-b border-blue-300 pb-2">
            Certifications & Credentials
          </h2>
          <div className="space-y-4">
            {certifications.map((cert: any, index: number) => (
              <div key={index} className="allow-break">
                <h3 className="text-lg font-bold text-gray-900">
                  <EditableText
                    value={cert.name || ''}
                    onSave={(value) => onUpdate?.('certifications', 'name', value, index)}
                    isEditing={isEditing}
                    className="inline-block"
                    placeholder="Certification Name"
                  />
                </h3>
                <p className="text-blue-700">
                  <EditableText
                    value={cert.issuer || ''}
                    onSave={(value) => onUpdate?.('certifications', 'issuer', value, index)}
                    isEditing={isEditing}
                    className="inline-block"
                    placeholder="Issuing Organization"
                  />
                  <span className="text-gray-600 mx-2">•</span>
                  <span className="text-gray-600">
                    <EditableText
                      value={cert.date || ''}
                      onSave={(value) => onUpdate?.('certifications', 'date', value, index)}
                      isEditing={isEditing}
                      className="inline-block"
                      placeholder="Date"
                    />
                  </span>
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {(visibleSections?.languages !== false) && languages?.length > 0 && (
        <section className="mb-8 no-break">
          <h2 className="text-xl font-bold text-blue-900 mb-6 border-b border-blue-300 pb-2">
            Languages
          </h2>
          <div className="grid grid-cols-2 gap-6">
            {languages.map((lang: any, index: number) => (
              <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded">
                <span className="font-bold text-blue-900">
                  <EditableText
                    value={lang.language || ''}
                    onSave={(value) => onUpdate?.('languages', 'language', value, index)}
                    isEditing={isEditing}
                    className="inline-block"
                    placeholder="Language"
                  />
                </span>
                <span className="text-blue-700 text-sm">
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

      {/* Awards */}
      {(visibleSections?.awards !== false) && awards?.length > 0 && (
        <section className="mb-8 section-break">
          <h2 className="text-xl font-bold text-blue-900 mb-6 border-b border-blue-300 pb-2">
            Awards & Honors
          </h2>
          <div className="space-y-4">
            {awards.map((award: any, index: number) => (
              <div key={index} className="allow-break">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      <EditableText
                        value={award.title || ''}
                        onSave={(value) => onUpdate?.('awards', 'title', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Award Title"
                      />
                    </h3>
                    <p className="text-blue-700">
                      <EditableText
                        value={award.awarder || ''}
                        onSave={(value) => onUpdate?.('awards', 'awarder', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Awarder"
                      />
                    </p>
                  </div>
                  <span className="text-gray-600 font-medium">
                    <EditableText
                      value={award.date || ''}
                      onSave={(value) => onUpdate?.('awards', 'date', value, index)}
                      isEditing={isEditing}
                      className="inline-block"
                      placeholder="Date"
                    />
                  </span>
                </div>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line ml-4">
                  <EditableText
                    value={award.summary || ''}
                    onSave={(value) => onUpdate?.('awards', 'summary', value, index)}
                    multiline
                    isEditing={isEditing}
                    className="inline-block w-full"
                    placeholder="Award summary"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Publications */}
      {(visibleSections?.publications !== false) && publications?.length > 0 && (
        <section className="mb-8 section-break">
          <h2 className="text-xl font-bold text-blue-900 mb-6 border-b border-blue-300 pb-2">
            Publications
          </h2>
          <div className="space-y-4">
            {publications.map((pub: any, index: number) => (
              <div key={index} className="allow-break">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      <EditableText
                        value={pub.name || ''}
                        onSave={(value) => onUpdate?.('publications', 'name', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Publication Title"
                      />
                    </h3>
                    <p className="text-blue-700">
                      <EditableText
                        value={pub.publisher || ''}
                        onSave={(value) => onUpdate?.('publications', 'publisher', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Publisher"
                      />
                    </p>
                  </div>
                  <span className="text-gray-600 font-medium">
                    <EditableText
                      value={pub.releaseDate || ''}
                      onSave={(value) => onUpdate?.('publications', 'releaseDate', value, index)}
                      isEditing={isEditing}
                      className="inline-block"
                      placeholder="Date"
                    />
                  </span>
                </div>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line ml-4">
                  <EditableText
                    value={pub.summary || ''}
                    onSave={(value) => onUpdate?.('publications', 'summary', value, index)}
                    multiline
                    isEditing={isEditing}
                    className="inline-block w-full"
                    placeholder="Publication summary"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Volunteer */}
      {(visibleSections?.volunteer !== false) && volunteer?.length > 0 && (
        <section className="mb-8 section-break">
          <h2 className="text-xl font-bold text-blue-900 mb-6 border-b border-blue-300 pb-2">
            Volunteer Experience
          </h2>
          <div className="space-y-4">
            {volunteer.map((vol: any, index: number) => (
              <div key={index} className="allow-break">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      <EditableText
                        value={vol.organization || ''}
                        onSave={(value) => onUpdate?.('volunteer', 'organization', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Organization"
                      />
                    </h3>
                    <p className="text-blue-700">
                      <EditableText
                        value={vol.position || ''}
                        onSave={(value) => onUpdate?.('volunteer', 'position', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="Position"
                      />
                    </p>
                  </div>
                  <span className="text-gray-600 font-medium">
                    <EditableText
                      value={vol.startDate || ''}
                      onSave={(value) => onUpdate?.('volunteer', 'startDate', value, index)}
                      isEditing={isEditing}
                      className="inline-block"
                      placeholder="Start"
                    />
                    {' - '}
                    {vol.current ? 'Present' : (
                      <EditableText
                        value={vol.endDate || ''}
                        onSave={(value) => onUpdate?.('volunteer', 'endDate', value, index)}
                        isEditing={isEditing}
                        className="inline-block"
                        placeholder="End"
                      />
                    )}
                  </span>
                </div>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line ml-4">
                  <EditableText
                    value={vol.summary || ''}
                    onSave={(value) => onUpdate?.('volunteer', 'summary', value, index)}
                    multiline
                    isEditing={isEditing}
                    className="inline-block w-full"
                    placeholder="Volunteer summary"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default AcademicTemplate;