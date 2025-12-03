import { extractTextFromFile } from './fileParser';
import { parseResumeWithAI } from './aiResumeParser';

export interface ParsedResume {
    personalInfo: {
        fullName: string;
        email: string;
        phone: string;
        location: string;
        linkedIn: string;
        portfolio: string;
        summary: string;
    };
    experience: Array<{
        jobTitle: string;
        company: string;
        location: string;
        startDate: string;
        endDate: string;
        current: boolean;
        description: string;
    }>;
    education: Array<{
        school: string;
        degree: string;
        field: string;
        graduationDate: string;
        location: string;
        gpa: string;
    }>;
    skills: string[];
    projects: Array<{
        name: string;
        description: string;
        technologies: string;
        url: string;
        github: string;
        startDate: string;
        endDate: string;
    }>;
    certifications: Array<{
        id?: string;
        name: string;
        issuer: string;
        date: string;
        link?: string;
    }>;
    languages: string[];
}

export const parseResume = async (file: File, onProgress?: (progress: number) => void): Promise<ParsedResume> => {
    try {
        // Use the OCR-enhanced extraction from fileParser
        const text = await extractTextFromFile(file, onProgress);

        if (!text || text.trim().length < 50) {
            throw new Error('Unable to extract meaningful text from the file. Please ensure the document contains readable text.');
        }

        // Try AI-powered parsing first
        try {
            console.log('🤖 Using AI-powered parsing...');
            const aiParsedData = await parseResumeWithAI(text);
            console.log('✅ AI parsing successful!');

            // Add IDs to certifications if missing
            const certificationsWithIds = aiParsedData.certifications.map((cert, index) => ({
                ...cert,
                id: cert.id || `cert-${Date.now()}-${index}`,
                link: cert.link || ''
            }));

            return {
                ...aiParsedData,
                certifications: certificationsWithIds
            };
        } catch (aiError) {
            console.warn('⚠️ AI parsing failed, falling back to regex-based parsing:', aiError);
            // Fall back to regex-based parsing
            return parseResumeText(text);
        }
    } catch (error) {
        console.error("Error parsing resume:", error);
        throw error;
    }
};

const parseResumeText = (text: string): ParsedResume => {
    const cleanText = text.replace(/\r\n/g, '\n').replace(/\t/g, '    ');
    const lines = cleanText.split('\n').map(l => l.trim()).filter(l => l.length > 0);

    console.log('🤖 Advanced Regex Parser Starting...');

    const personalInfo = extractPersonalInfo(cleanText, lines);
    const sections = intelligentSectionDetection(lines);

    const summary = extractSummary(lines, sections, personalInfo.fullName);

    // Extract Certifications properly
    const certifications = enhancedCertificationsParser(lines);
    const mappedCertifications = certifications.map((cert, index) => ({
        id: `cert-${Date.now()}-${index}`,
        name: cert,
        issuer: '',
        date: '',
        link: ''
    }));

    const experience = enhancedExperienceParser(getSectionLines(lines, sections.experience, sections));
    const education = enhancedEducationParser(getSectionLines(lines, sections.education, sections));
    const skills = enhancedSkillsParser(getSectionLines(lines, sections.skills, sections));
    const projects = enhancedProjectsParser(getSectionLines(lines, sections.projects, sections));
    const languages = enhancedLanguagesParser(lines);

    return {
        personalInfo: { ...personalInfo, summary },
        experience,
        education,
        skills,
        projects,
        certifications: mappedCertifications,
        languages
    };
};

// --- Advanced Extraction Logic ---

const extractPersonalInfo = (text: string, lines: string[]) => {
    let fullName = '';
    let email = '';
    let phone = '';
    let location = '';
    let linkedIn = '';
    let portfolio = '';

    // 1. Email (High confidence regex)
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
    const emailMatch = text.match(emailRegex);
    if (emailMatch) email = emailMatch[0];

    // 2. Phone (Complex regex for international formats)
    const phoneRegex = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4,6}/;
    const phoneMatch = text.match(phoneRegex);
    if (phoneMatch) phone = phoneMatch[0].trim();

    // 3. LinkedIn & Portfolio
    const linkedInRegex = /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/([a-zA-Z0-9_-]+)\/?/i;
    const linkedInMatch = text.match(linkedInRegex);
    if (linkedInMatch) linkedIn = linkedInMatch[0];

    const portfolioRegex = /(?:https?:\/\/)?(?:www\.)?(?:github\.com|gitlab\.com|behance\.net|dribbble\.com|[\w-]+\.(?:com|io|net|org|dev))\/[\w-]+/i;
    const allLinks = text.match(/https?:\/\/[^\s]+/g) || [];
    for (const link of allLinks) {
        if (!link.includes('linkedin.com') && !link.includes('mailto:')) {
            portfolio = link;
            break;
        }
    }
    if (!portfolio) {
        const simpleUrlMatch = text.match(/(?:www\.)?[\w-]+\.(?:com|io|net|org|dev)(?:\/[\w-]+)?/i);
        if (simpleUrlMatch && !simpleUrlMatch[0].includes('linkedin') && !simpleUrlMatch[0].includes('@')) {
            portfolio = simpleUrlMatch[0];
        }
    }

    // 4. Name Extraction
    const ignoredWords = ['resume', 'curriculum', 'vitae', 'cv', 'profile', 'summary', 'contact', 'email', 'phone', 'address'];

    for (let i = 0; i < Math.min(10, lines.length); i++) {
        const line = lines[i].trim();
        const lowerLine = line.toLowerCase();

        if (line.length < 3) continue;
        if (line.includes('@') || /\d/.test(line)) continue;
        if (ignoredWords.some(w => lowerLine.includes(w))) continue;

        const words = line.split(/\s+/);
        if (words.length >= 2 && words.length <= 4) {
            const isName = words.every(w => /^[A-Z]/.test(w) || /^[A-Z]+$/.test(w));
            if (isName) {
                fullName = line;
                break;
            }
        }
    }

    // 5. Location
    const locationRegex = /([A-Z][a-zA-Z\s]+),\s*([A-Z]{2}|[A-Z][a-zA-Z\s]+)/;
    const headerText = lines.slice(0, 20).join('\n');
    const locationMatch = headerText.match(locationRegex);
    if (locationMatch) {
        const candidate = locationMatch[0];
        if (!candidate.toLowerCase().includes('university') && !candidate.toLowerCase().includes('college')) {
            location = candidate;
        }
    }

    return { fullName, email, phone, location, linkedIn, portfolio };
};

const intelligentSectionDetection = (lines: string[]) => {
    const sections: Record<string, number> = { experience: -1, education: -1, skills: -1, projects: -1 };

    const keywords = {
        experience: [
            'experience', 'work experience', 'employment history', 'work history',
            'professional experience', 'career history', 'professional background',
            'internships', 'employment'
        ],
        education: [
            'education', 'academic background', 'academic history', 'qualifications',
            'degrees', 'certifications', 'academics', 'educational background'
        ],
        skills: [
            'skills', 'technical skills', 'core competencies', 'technologies',
            'technical proficiencies', 'skills & expertise', 'programming languages',
            'tools & technologies', 'tech stack'
        ],
        projects: [
            'projects', 'personal projects', 'academic projects', 'key projects',
            'selected projects', 'portfolio', 'project experience'
        ]
    };

    lines.forEach((line, idx) => {
        const cleanLine = line.toLowerCase().trim().replace(/[:|]/g, '');
        if (cleanLine.length > 40) return;

        Object.entries(keywords).forEach(([section, keywordList]) => {
            if (sections[section] === -1) {
                if (keywordList.some(k => cleanLine === k || cleanLine.startsWith(k))) {
                    sections[section] = idx;
                }
            }
        });
    });

    return sections;
};

const getSectionLines = (lines: string[], start: number, allSections: Record<string, number>): string[] => {
    if (start === -1) return [];

    const sortedStarts = Object.values(allSections)
        .filter(s => s > start)
        .sort((a, b) => a - b);

    const end = sortedStarts.length > 0 ? sortedStarts[0] : lines.length;

    return lines.slice(start + 1, end);
};

const enhancedExperienceParser = (lines: string[]) => {
    const experiences: any[] = [];
    let current: any = null;

    const dateRangeRegex = /((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*\d{4}|\d{1,2}\/\d{4}|\d{4})\s*[-–—to]\s*((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*\d{4}|\d{1,2}\/\d{4}|\d{4}|Present|Current|Now)/i;

    lines.forEach((line, idx) => {
        const isBullet = /^[•\-\*◦▪\u2022\u2023\u25E6\u2043\u2219]/.test(line.trim());
        const dateMatch = line.match(dateRangeRegex);

        if (dateMatch) {
            if (current) experiences.push(current);

            current = {
                jobTitle: '',
                company: '',
                location: '',
                startDate: '',
                endDate: '',
                current: false,
                description: ''
            };

            const dateStr = dateMatch[0];
            const [start, end] = dateStr.split(/[-–—to]/i).map(d => d.trim());
            current.startDate = start;
            current.endDate = end || 'Present';
            current.current = /present|current|now/i.test(current.endDate);

            let textWithoutDate = line.replace(dateStr, '').trim();

            if (textWithoutDate.length < 5 && idx > 0) {
                const prevLine = lines[idx - 1];
                if (!/^[•\-]/.test(prevLine)) {
                    parseTitleCompany(prevLine, current);
                }
            } else {
                parseTitleCompany(textWithoutDate, current);
            }

        } else if (current) {
            if (isBullet) {
                current.description += line.replace(/^[•\-\*◦▪\u2022\u2023\u25E6\u2043\u2219]\s*/, '') + '\n';
            } else if (line.length > 0) {
                if (!current.description && line.length < 50 && !isBullet) {
                    if (/[A-Z][a-zA-Z]+,\s*[A-Z]{2}/.test(line)) {
                        current.location = line;
                    } else if (!current.company) {
                        current.company = line;
                    } else if (!current.jobTitle) {
                        current.jobTitle = line;
                    }
                } else {
                    current.description += line + ' ';
                }
            }
        }
    });

    if (current) experiences.push(current);
    return experiences;
};

const parseTitleCompany = (text: string, current: any) => {
    const separators = [/ at /i, ' - ', ' | ', ',', ' – '];
    let found = false;

    for (const sep of separators) {
        if (text.search(sep) !== -1) {
            const parts = text.split(sep);
            current.jobTitle = parts[0].trim();
            current.company = parts[1].trim();
            found = true;
            break;
        }
    }

    if (!found) {
        current.jobTitle = text;
    }
};

const enhancedEducationParser = (lines: string[]) => {
    const education: any[] = [];
    let current: any = null;

    const degreeKeywords = ['Bachelor', 'Master', 'PhD', 'Doctorate', 'Associate', 'B.S', 'M.S', 'B.A', 'M.A', 'B.Tech', 'M.Tech', 'MBA', 'Diploma', 'Degree'];
    const schoolKeywords = ['University', 'College', 'Institute', 'School', 'Academy'];

    lines.forEach(line => {
        const lowerLine = line.toLowerCase();

        const hasDegree = degreeKeywords.some(k => lowerLine.includes(k.toLowerCase()));
        const hasSchool = schoolKeywords.some(k => lowerLine.includes(k.toLowerCase()));
        const yearMatch = line.match(/\d{4}/);

        if (hasSchool || hasDegree) {
            if (current && (current.school || current.degree)) {
                education.push(current);
            }

            if (current && !current.school && hasSchool) {
                current.school = line;
            } else if (current && !current.degree && hasDegree) {
                current.degree = line;
            } else {
                current = {
                    school: '',
                    degree: '',
                    field: '',
                    graduationDate: '',
                    location: '',
                    gpa: ''
                };

                if (hasSchool) current.school = line;
                if (hasDegree) current.degree = line;
            }

            if (yearMatch) {
                current.graduationDate = yearMatch[0];
            }

        } else if (current) {
            if (!current.graduationDate && yearMatch) {
                current.graduationDate = yearMatch[0];
            }

            const gpaMatch = line.match(/GPA[:\s]+([\d.]+)(\/\d\.\d)?/i);
            if (gpaMatch) {
                current.gpa = gpaMatch[1];
            }

            if (!current.field && (lowerLine.includes('major') || lowerLine.includes('in '))) {
                const fieldMatch = line.match(/(?:major|in)\s+([A-Za-z\s&]+)/i);
                if (fieldMatch) current.field = fieldMatch[1].trim();
            }
        }
    });

    if (current) education.push(current);
    return education;
};

const enhancedSkillsParser = (lines: string[]): string[] => {
    const text = lines.join(' ');
    const cleanText = text.replace(/^skills:?/i, '').trim();
    const rawSkills = cleanText.split(/[,|•·\n]|\s{2,}/);

    const skills = rawSkills
        .map(s => s.trim())
        .filter(s => s.length > 0)
        .filter(s => s.length < 30)
        .filter(s => !/^\d+$/.test(s))
        .filter(s => !['skills', 'technologies', 'tools'].includes(s.toLowerCase()));

    return Array.from(new Set(skills));
};

const enhancedProjectsParser = (lines: string[]) => {
    const projects: any[] = [];
    let current: any = null;

    const dateRangeRegex = /((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*\d{4}|\d{1,2}\/\d{4}|\d{4})\s*[-–—to]\s*((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*\d{4}|\d{1,2}\/\d{4}|\d{4}|Present|Current|Now)/i;

    lines.forEach(line => {
        const isBullet = /^[•\-\*◦▪]/.test(line.trim());
        const lowerLine = line.toLowerCase();

        if (line.includes('|') && line.length < 100 && !isBullet) {
            if (current) projects.push(current);
            const parts = line.split('|');
            current = {
                name: parts[0].trim(),
                technologies: '',
                description: '',
                url: '',
                github: '',
                startDate: '',
                endDate: ''
            };

            for (let i = 1; i < parts.length; i++) {
                const part = parts[i].trim();
                const dateMatch = part.match(dateRangeRegex);
                if (dateMatch) {
                    const [start, end] = dateMatch[0].split(/[-–—to]/i).map(d => d.trim());
                    current.startDate = start;
                    current.endDate = end;
                } else if (part.toLowerCase().includes('tech') || part.length > 30) {
                    current.technologies = part;
                } else {
                    if (!current.technologies) current.technologies = part;
                    else current.technologies += ', ' + part;
                }
            }
            return;
        }

        const isHeader = !isBullet && line.length < 60 && /^[A-Z]/.test(line) && !line.includes(':');

        if (isHeader) {
            if (current) projects.push(current);
            current = {
                name: line,
                description: '',
                technologies: '',
                url: '',
                github: '',
                startDate: '',
                endDate: ''
            };

            const linkMatch = line.match(/https?:\/\/[^\s]+/);
            if (linkMatch) {
                const link = linkMatch[0];
                if (link.includes('github.com')) {
                    current.github = link;
                } else {
                    current.url = link;
                }
                current.name = line.replace(link, '').trim();
            }
        } else if (current) {
            if (!current.startDate) {
                const dateMatch = line.match(dateRangeRegex);
                if (dateMatch) {
                    const [start, end] = dateMatch[0].split(/[-–—to]/i).map(d => d.trim());
                    current.startDate = start;
                    current.endDate = end;
                    if (line.replace(dateMatch[0], '').trim().length < 5) return;
                }
            }

            if (lowerLine.includes('tech stack:') || lowerLine.includes('technologies:')) {
                current.technologies = line.replace(/tech stack:|technologies:/i, '').trim();
            } else if (isBullet) {
                current.description += line.replace(/^[•\-\*◦▪]\s*/, '') + '\n';
            } else {
                current.description += line + ' ';
            }

            const linkMatch = line.match(/https?:\/\/[^\s]+/);
            if (linkMatch) {
                const link = linkMatch[0];
                if (link.includes('github.com')) {
                    if (!current.github) current.github = link;
                } else {
                    if (!current.url) current.url = link;
                }
            }
        }
    });

    if (current) projects.push(current);
    return projects;
};

const enhancedCertificationsParser = (lines: string[]): string[] => {
    const certKeywords = ['certifications', 'licenses', 'credentials', 'certificates'];
    let inSection = false;
    const certs: string[] = [];

    for (const line of lines) {
        const cleanLine = line.toLowerCase().trim().replace(/[:|]/g, '');

        if (certKeywords.some(k => cleanLine === k || cleanLine.startsWith(k)) && cleanLine.length < 30) {
            inSection = true;
            continue;
        }

        const commonSections = ['experience', 'education', 'skills', 'projects', 'summary', 'languages', 'interests'];
        if (inSection && commonSections.some(s => cleanLine === s || cleanLine.startsWith(s)) && cleanLine.length < 30) {
            inSection = false;
            break;
        }

        if (inSection) {
            const cert = line.replace(/^[•\-\*◦▪]\s*/, '').trim();
            if (cert.length > 2) {
                certs.push(cert);
            }
        }
    }
    return certs;
};

const enhancedLanguagesParser = (lines: string[]): string[] => {
    const langKeywords = ['languages', 'language skills'];
    let inSection = false;
    const languages: string[] = [];

    for (const line of lines) {
        const cleanLine = line.toLowerCase().trim().replace(/[:|]/g, '');

        if (langKeywords.some(k => cleanLine === k || cleanLine.startsWith(k)) && cleanLine.length < 30) {
            inSection = true;
            continue;
        }

        const commonSections = ['experience', 'education', 'skills', 'projects', 'summary', 'certifications', 'interests'];
        if (inSection && commonSections.some(s => cleanLine === s || cleanLine.startsWith(s)) && cleanLine.length < 30) {
            inSection = false;
            break;
        }

        if (inSection) {
            const lang = line.replace(/^[•\-\*◦▪]\s*/, '').trim();
            if (lang.length > 2) {
                languages.push(lang);
            }
        }
    }
    return languages;
};

const extractSummary = (lines: string[], sections: any, name: string): string => {
    const sectionIndices = Object.values(sections).filter((n: any) => n !== -1) as number[];
    const firstSectionIdx = sectionIndices.length > 0 ? Math.min(...sectionIndices) : lines.length;

    let startIdx = 0;
    for (let i = 0; i < Math.min(10, firstSectionIdx); i++) {
        const line = lines[i];
        if (line.includes('@') || line.includes(name) || /\d{10}/.test(line)) {
            startIdx = i + 1;
        }
    }

    const summaryLines = lines.slice(startIdx, firstSectionIdx);
    return summaryLines.join(' ').trim();
};
