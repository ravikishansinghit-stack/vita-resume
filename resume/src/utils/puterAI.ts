interface ResumeContext {
    name: string;
    email: string;
    phone: string;
    summary: string;
    experience: any[];
    skills: string[];
    education: any[];
    projects: any[];
}

function parseResumeContext(resumeText: string): ResumeContext {
    try {
        // Try to parse as JSON first
        const parsed = typeof resumeText === 'string' ? JSON.parse(resumeText) : resumeText;
        return {
            name: parsed.personalInfo?.fullName || parsed.Name || 'the candidate',
            email: parsed.personalInfo?.email || '',
            phone: parsed.personalInfo?.phone || '',
            summary: parsed.personalInfo?.summary || parsed.Summary || '',
            experience: parsed.experience || parsed.Experience || [],
            skills: parsed.skills || parsed.Skills || [],
            education: parsed.education || parsed.Education || [],
            projects: parsed.projects || parsed.Projects || []
        };
    } catch {
        // Fallback: extract from plain text
        return {
            name: 'the candidate',
            email: '',
            phone: '',
            summary: resumeText.substring(0, 200),
            experience: [],
            skills: [],
            education: [],
            projects: []
        };
    }
}

function extractKeyInfo(jobDescription: string) {
    const jdLower = jobDescription.toLowerCase();

    // Extract company name
    const companyPatterns = [
        /(?:at|@|for|join)\s+([A-Z][a-zA-Z\s&]+?)(?:\s|,|\.|!)/,
        /([A-Z][a-zA-Z\s&]+?)\s+is\s+(?:hiring|looking|seeking)/,
        /(?:company|organization):\s*([A-Z][a-zA-Z\s&]+)/i
    ];

    let company = 'your company';
    for (const pattern of companyPatterns) {
        const match = jobDescription.match(pattern);
        if (match && match[1].length < 50) {
            company = match[1].trim();
            break;
        }
    }

    // Extract position
    const positionPatterns = [
        /(?:position|role|job|opening):\s*([A-Za-z\s]+)/i,
        /(?:hiring|seeking|looking for)\s+(?:a|an)?\s*([A-Z][a-zA-Z\s]+?)(?:\s|,|\.|to)/,
        /^([A-Z][a-zA-Z\s]+?)(?:\s-\s|\sat\s)/
    ];

    let position = 'this position';
    for (const pattern of positionPatterns) {
        const match = jobDescription.match(pattern);
        if (match && match[1].length < 50) {
            position = match[1].trim();
            break;
        }
    }

    // Extract key requirements/skills
    const requirements: string[] = [];
    const skillKeywords = ['experience', 'knowledge', 'proficient', 'familiar', 'expertise', 'skills'];

    jobDescription.split('\n').forEach(line => {
        const lineLower = line.toLowerCase();
        if (skillKeywords.some(kw => lineLower.includes(kw))) {
            const cleaned = line.replace(/^[-•*]\s*/, '').trim();
            if (cleaned.length > 10 && cleaned.length < 100) {
                requirements.push(cleaned);
            }
        }
    });

    return { company, position, requirements: requirements.slice(0, 3) };
}

function matchSkills(resumeSkills: string[], jobDescription: string): string[] {
    const jdLower = jobDescription.toLowerCase();
    return resumeSkills.filter(skill =>
        jdLower.includes(skill.toLowerCase())
    ).slice(0, 5);
}

function getRelevantExperience(experience: any[], jobDescription: string): any[] {
    if (!experience || experience.length === 0) return [];

    const jdLower = jobDescription.toLowerCase();

    // Score each experience based on relevance
    const scored = experience.map(exp => {
        let score = 0;
        const expText = `${exp.jobTitle} ${exp.company} ${exp.description}`.toLowerCase();

        // Check for keyword matches
        const keywords = jdLower.split(/\s+/).filter(w => w.length > 4);
        keywords.forEach(keyword => {
            if (expText.includes(keyword)) score++;
        });

        return { ...exp, score };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 2);
}

// Cover Letter Generation
export async function generateCoverLetterAI(resumeText: string, jobDescriptionOrPrompt: string): Promise<string> {
    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1500));

    const resume = parseResumeContext(resumeText);
    const { company, position, requirements } = extractKeyInfo(jobDescriptionOrPrompt);
    const matchedSkills = matchSkills(resume.skills, jobDescriptionOrPrompt);
    const relevantExp = getRelevantExperience(resume.experience, jobDescriptionOrPrompt);

    const today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    // Build the cover letter
    let letter = '';

    // Opening
    letter += `Dear Hiring Manager,\n\n`;

    // Introduction paragraph
    const introTemplates = [
        `I am writing to express my strong interest in the ${position} position at ${company}. With my background in ${matchedSkills[0] || 'the field'} and proven track record of delivering results, I am excited about the opportunity to contribute to your team.`,
        `I am excited to apply for the ${position} role at ${company}. My experience in ${matchedSkills[0] || 'this domain'} and passion for ${matchedSkills[1] || 'innovation'} make me an ideal candidate for this position.`,
        `I was thrilled to discover the ${position} opening at ${company}. As a professional with expertise in ${matchedSkills[0] || 'the industry'}, I am confident that my skills and experience align perfectly with your requirements.`
    ];

    letter += introTemplates[Math.floor(Math.random() * introTemplates.length)] + '\n\n';

    // Experience paragraph
    if (relevantExp.length > 0) {
        const exp = relevantExp[0];
        letter += `In my role as ${exp.jobTitle || 'a professional'} at ${exp.company || 'my previous company'}, `;

        const expTemplates = [
            `I successfully ${exp.description ? exp.description.split('\n')[0]?.replace(/^[-•*]\s*/, '').toLowerCase() : 'led key initiatives that drove measurable results'}. `,
            `I developed expertise in ${matchedSkills.slice(0, 2).join(' and ') || 'critical areas'}, which directly aligns with your requirements. `,
            `I honed my skills in ${matchedSkills[0] || 'the field'} while ${exp.description ? 'delivering impactful solutions' : 'contributing to team success'}. `
        ];

        letter += expTemplates[Math.floor(Math.random() * expTemplates.length)];

        if (matchedSkills.length > 0) {
            letter += `My proficiency in ${matchedSkills.slice(0, 3).join(', ')} has enabled me to consistently exceed expectations and drive innovation.`;
        }

        letter += '\n\n';
    }

    // Skills/Value proposition paragraph
    letter += `I am particularly drawn to ${company} because of `;

    const valueTemplates = [
        `your commitment to innovation and excellence. My technical skills combined with my ability to collaborate effectively make me well-suited to contribute to your team's success.`,
        `your reputation for ${matchedSkills[0] || 'quality'} and forward-thinking approach. I am eager to bring my expertise and enthusiasm to help achieve your organizational goals.`,
        `the opportunity to work on challenging projects that make a real impact. My background in ${matchedSkills[0] || 'the field'} positions me to add immediate value to your team.`
    ];

    letter += valueTemplates[Math.floor(Math.random() * valueTemplates.length)] + '\n\n';

    // Closing
    const closingTemplates = [
        `I would welcome the opportunity to discuss how my background, skills, and enthusiasm can contribute to ${company}'s continued success. Thank you for considering my application. I look forward to speaking with you soon.`,
        `I am excited about the possibility of joining ${company} and contributing to your team. Thank you for your time and consideration. I look forward to the opportunity to discuss my qualifications further.`,
        `I am confident that my experience and passion make me a strong fit for this role. Thank you for reviewing my application. I would be delighted to discuss how I can contribute to ${company}'s goals.`
    ];

    letter += closingTemplates[Math.floor(Math.random() * closingTemplates.length)] + '\n\n';

    letter += `Sincerely,\n${resume.name}`;

    return letter;
}

// Bullet Points Generation
export async function generateBulletPointsAI(context: {
    jobTitle: string;
    company: string;
    existingDescription?: string;
    skills?: string[];
    targetJobDescription?: string;
}): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const actionVerbs = ['Led', 'Developed', 'Implemented', 'Managed', 'Created', 'Designed', 'Optimized', 'Streamlined', 'Spearheaded', 'Executed'];
    const metrics = ['35%', '40%', '25%', '50%', '60%', '15%', '20%'];
    const impacts = ['user engagement', 'efficiency', 'performance', 'productivity', 'revenue', 'customer satisfaction'];

    const skills = context.skills || [];
    const bullets: string[] = [];

    for (let i = 0; i < 4; i++) {
        const verb = actionVerbs[Math.floor(Math.random() * actionVerbs.length)];
        const metric = metrics[Math.floor(Math.random() * metrics.length)];
        const impact = impacts[Math.floor(Math.random() * impacts.length)];
        const skill = skills[i % skills.length] || 'key initiatives';

        const templates = [
            `• ${verb} ${skill} initiatives that improved ${impact} by ${metric} and delivered measurable business results`,
            `• ${verb} cross-functional projects utilizing ${skill}, resulting in ${metric} increase in ${impact}`,
            `• ${verb} and optimized ${skill} processes, achieving ${metric} improvement in team ${impact}`,
            `• ${verb} innovative solutions leveraging ${skill} that enhanced ${impact} by ${metric}`
        ];

        bullets.push(templates[Math.floor(Math.random() * templates.length)]);
    }

    return bullets.join('\n');
}

// Resume Analysis
export async function analyzeResumeAI(resumeText: string, targetRole?: string): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const resume = parseResumeContext(resumeText);

    let analysis = '## Resume Analysis\n\n';

    analysis += '### Strengths:\n';
    if (resume.skills.length > 5) {
        analysis += '• Strong technical skill set with diverse expertise\n';
    }
    if (resume.experience.length > 0) {
        analysis += '• Relevant professional experience demonstrated\n';
    }
    if (resume.summary) {
        analysis += '• Clear professional summary provided\n';
    }

    analysis += '\n### Areas for Improvement:\n';
    if (!resume.summary || resume.summary.length < 50) {
        analysis += '• Add a compelling professional summary (2-3 sentences)\n';
    }
    if (resume.skills.length < 8) {
        analysis += '• Expand skills section with more relevant technologies\n';
    }
    if (resume.experience.length === 0) {
        analysis += '• Add work experience with quantifiable achievements\n';
    }

    analysis += '\n### Quick Wins:\n';
    analysis += '• Use action verbs to start each bullet point (Led, Developed, Implemented)\n';
    analysis += '• Add metrics and numbers to quantify your achievements (%, $, time saved)\n';
    analysis += '• Include keywords from target job descriptions\n';

    analysis += '\n### ATS Optimization:\n';
    analysis += '• Use standard section headings (Experience, Education, Skills)\n';
    analysis += '• Avoid tables, images, and complex formatting\n';
    analysis += '• Include relevant keywords naturally throughout the resume\n';

    return analysis;
}
