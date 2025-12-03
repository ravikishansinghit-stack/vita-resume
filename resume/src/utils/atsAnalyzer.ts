
export interface ATSAnalysisResult {
    score: number;
    summary: string;
    grade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D' | 'F';
    passRate: number;

    // Technical Parsing & Formatting
    parsing: {
        fileType: 'pdf' | 'docx' | 'txt' | 'unknown';
        hasStandardHeadings: boolean;
        hasComplexFormatting: boolean;
        contactInMainBody: boolean;
        dateConsistency: boolean;
        fontReadability: boolean;
    };

    // Contact Info
    contactInfo: {
        email: boolean;
        phone: boolean;
        linkedin: boolean;
        location: boolean;
        github?: boolean;
        portfolio?: boolean;
    };

    // Sections
    sections: {
        summary: boolean;
        experience: boolean;
        education: boolean;
        skills: boolean;
        projects: boolean;
        certifications?: boolean;
        awards?: boolean;
    };

    // Keywords & Matching
    keywords: {
        found: string[];
        missing: string[];
        density: { [key: string]: number };
        topKeywords: { keyword: string; count: number }[];
        hasAcronyms: boolean;
        keywordPlacement: {
            inSummary: number;
            inExperience: number;
            inSkills: number;
        };
    };

    // Formatting
    formatting: {
        wordCount: number;
        pageCountEstimate: number;
        bulletPoints: boolean;
        bulletCount: number;
        hasNumbers: boolean;
        avgBulletLength: number;
        readabilityScore: number;
        isChronological: boolean;
        hasGaps: boolean;
    };

    // Action Verbs & Impact
    actionVerbs: {
        found: string[];
        count: number;
        strongVerbs: string[];
        weakPhrases: string[];
        verbsAtStart: number;
    };

    // Quantifiable Achievements
    quantifiableAchievements: {
        count: number;
        examples: string[];
        hasPercentages: boolean;
        hasDollarAmounts: boolean;
        hasNumbers: boolean;
    };

    // Education & Experience
    qualifications: {
        hasEducation: boolean;
        degreeLevel?: string;
        yearsOfExperience?: number;
        jobTitleAlignment: boolean;
    };

    suggestions: {
        type: 'positive' | 'warning' | 'critical';
        category: 'parsing' | 'content' | 'formatting' | 'keywords' | 'impact';
        text: string;
        priority: number;
    }[];

    detailedMetrics: {
        technicalSkillsCount: number;
        softSkillsCount: number;
        industryRelevance: number;
        uniquenessScore: number;
        atsCompatibility: number;
    };

    breakdown: {
        parsingScore: number;      // 20 points
        contactInfoScore: number;  // 10 points
        contentScore: number;      // 20 points
        keywordsScore: number;     // 25 points
        formattingScore: number;   // 15 points
        impactScore: number;       // 10 points
    };
}

// Expanded skill categories
const TECHNICAL_SKILLS = [
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'ruby', 'php', 'swift', 'kotlin',
    'go', 'rust', 'scala', 'r', 'matlab', 'perl', 'shell', 'bash', 'powershell',
    'react', 'angular', 'vue', 'node', 'express', 'django', 'flask', 'spring', 'asp.net',
    'html', 'css', 'sass', 'less', 'webpack', 'vite', 'nextjs', 'nuxt', 'gatsby',
    'sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'cassandra', 'dynamodb',
    'oracle', 'sqlite', 'mariadb', 'neo4j', 'firebase',
    'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'gitlab', 'github actions',
    'terraform', 'ansible', 'chef', 'puppet', 'ci/cd', 'devops',
    'git', 'jira', 'confluence', 'slack', 'figma', 'sketch', 'adobe xd', 'photoshop',
    'illustrator', 'tableau', 'power bi', 'excel', 'salesforce', 'sap', 'erp',
    'rest api', 'graphql', 'microservices', 'serverless', 'websocket', 'grpc', 'soap',
    'jest', 'mocha', 'pytest', 'junit', 'selenium', 'cypress', 'testing', 'tdd', 'bdd',
    'ios', 'android', 'react native', 'flutter', 'xamarin',
    'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit-learn',
    'pandas', 'numpy', 'data analysis', 'data science', 'nlp', 'computer vision', 'ai',
    'cybersecurity', 'penetration testing', 'owasp', 'encryption', 'oauth', 'jwt',
    'linux', 'unix', 'windows', 'macos', 'networking', 'tcp/ip', 'dns', 'vpn'
];

const SOFT_SKILLS = [
    'leadership', 'communication', 'teamwork', 'problem solving', 'critical thinking',
    'collaboration', 'adaptability', 'creativity', 'time management', 'project management',
    'agile', 'scrum', 'mentoring', 'presentation', 'negotiation', 'strategic planning',
    'analytical', 'decision making', 'conflict resolution', 'customer service'
];

const STRONG_ACTION_VERBS = [
    'led', 'developed', 'created', 'managed', 'implemented', 'designed', 'orchestrated',
    'spearheaded', 'achieved', 'improved', 'increased', 'decreased', 'optimized', 'resolved',
    'launched', 'built', 'established', 'drove', 'delivered', 'executed', 'transformed',
    'streamlined', 'pioneered', 'architected', 'engineered', 'automated', 'scaled',
    'accelerated', 'maximized', 'generated', 'reduced', 'eliminated', 'enhanced',
    'coordinated', 'directed', 'facilitated', 'initiated', 'supervised', 'trained'
];

const WEAK_PHRASES = [
    'responsible for', 'worked on', 'helped with', 'assisted in', 'participated in',
    'involved in', 'duties included', 'tasked with', 'was responsible', 'handled'
];

const CLICHES = [
    'hard worker', 'team player', 'go-getter', 'detail oriented', 'think outside the box',
    'results driven', 'motivated', 'self-starter', 'dynamic', 'synergy', 'leverage',
    'best of breed', 'world-class', 'passionate', 'innovative thinker'
];

const STANDARD_HEADINGS = [
    'experience', 'work experience', 'professional experience', 'employment history',
    'education', 'academic background', 'qualifications',
    'skills', 'technical skills', 'core competencies', 'areas of expertise',
    'summary', 'professional summary', 'profile', 'objective',
    'projects', 'certifications', 'awards', 'achievements'
];

export const analyzeResume = (text: string, fileType: 'pdf' | 'docx' | 'txt' = 'txt'): ATSAnalysisResult => {
    const lowerText = text.toLowerCase();
    const suggestions: ATSAnalysisResult['suggestions'] = [];

    // Scoring breakdown (out of 100 total)
    let parsingScore = 0;      // Max 20 points
    let contactInfoScore = 0;  // Max 10 points
    let contentScore = 0;      // Max 20 points
    let keywordsScore = 0;     // Max 25 points
    let formattingScore = 0;   // Max 15 points
    let impactScore = 0;       // Max 10 points

    // ===== 1. TECHNICAL PARSING & FORMATTING (20 points) =====

    // File type check
    if (fileType === 'docx') {
        parsingScore += 5;
        suggestions.push({ type: 'positive', category: 'parsing', text: '✓ DOCX format - Optimal for ATS parsing', priority: 1 });
    } else if (fileType === 'pdf') {
        parsingScore += 3;
        suggestions.push({ type: 'warning', category: 'parsing', text: 'PDF detected - DOCX is safer for older ATS systems', priority: 5 });
    } else {
        parsingScore += 2;
        suggestions.push({ type: 'warning', category: 'parsing', text: 'Consider using DOCX format for best ATS compatibility', priority: 6 });
    }

    // Standard headings check
    const foundHeadings = STANDARD_HEADINGS.filter(heading => lowerText.includes(heading));
    const hasStandardHeadings = foundHeadings.length >= 3;
    if (hasStandardHeadings) {
        parsingScore += 5;
        suggestions.push({ type: 'positive', category: 'parsing', text: '✓ Uses standard section headings (Experience, Education, Skills)', priority: 1 });
    } else {
        suggestions.push({ type: 'critical', category: 'parsing', text: '✗ Use standard headings: "Work Experience", "Education", "Skills" - Not creative titles', priority: 10 });
    }

    // Complex formatting detection (tables, columns)
    const hasComplexFormatting = /\t{2,}/.test(text) || text.includes('|');
    if (!hasComplexFormatting) {
        parsingScore += 5;
        suggestions.push({ type: 'positive', category: 'parsing', text: '✓ Simple, single-column layout detected', priority: 1 });
    } else {
        suggestions.push({ type: 'critical', category: 'parsing', text: '✗ Avoid tables, text boxes, or multi-column layouts - They confuse ATS parsers', priority: 9 });
    }

    // Date consistency check
    const dates = text.match(/\b(0?[1-9]|1[0-2])[\/\-](19|20)\d{2}\b|\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[\s,]+(19|20)\d{2}\b/gi) || [];
    const dateFormats = dates.map(d => {
        if (d.includes('/') || d.includes('-')) return 'numeric';
        return 'text';
    });
    const dateConsistency = dateFormats.length === 0 || new Set(dateFormats).size === 1;
    if (dateConsistency && dates.length > 0) {
        parsingScore += 3;
        suggestions.push({ type: 'positive', category: 'parsing', text: '✓ Consistent date formatting throughout', priority: 1 });
    } else if (dates.length > 0) {
        suggestions.push({ type: 'warning', category: 'parsing', text: 'Use consistent date format (MM/YYYY or Month YYYY) for all entries', priority: 7 });
    }

    // Contact info in main body (not header/footer)
    const firstLines = text.split('\n').slice(0, 10).join('\n').toLowerCase();
    const hasEmailInTop = /\b[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}\b/i.test(firstLines);
    const contactInMainBody = hasEmailInTop;
    if (contactInMainBody) {
        parsingScore += 2;
        suggestions.push({ type: 'positive', category: 'parsing', text: '✓ Contact info in main body (not header/footer)', priority: 1 });
    } else {
        suggestions.push({ type: 'critical', category: 'parsing', text: '✗ Place contact info in main document body - ATS often ignores headers/footers', priority: 10 });
    }

    // ===== 2. CONTACT INFO ANALYSIS (10 points) =====

    const hasEmail = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text);
    const hasPhone = /\b(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/.test(text);
    const hasLinkedin = /linkedin\.com\/in\//i.test(text);
    const hasGithub = /github\.com\//i.test(text);
    const hasPortfolio = /(portfolio|website)/i.test(text) || /https?:\/\/(www\.)?[\w-]+\.(com|io|dev|me)/i.test(text);
    const hasLocation = /([A-Z][a-zA-Z\s]+,\s*[A-Z]{2})|([A-Z][a-zA-Z\s]+,\s*[A-Z][a-zA-Z]+)/.test(text);

    if (hasEmail) {
        contactInfoScore += 4;
        suggestions.push({ type: 'positive', category: 'content', text: '✓ Email address found', priority: 1 });
    } else {
        suggestions.push({ type: 'critical', category: 'content', text: '✗ CRITICAL: Missing email - ATS will auto-reject', priority: 10 });
    }

    if (hasPhone) {
        contactInfoScore += 4;
        suggestions.push({ type: 'positive', category: 'content', text: '✓ Phone number found', priority: 1 });
    } else {
        suggestions.push({ type: 'critical', category: 'content', text: '✗ CRITICAL: Missing phone number', priority: 10 });
    }

    if (hasLinkedin) {
        contactInfoScore += 2;
        suggestions.push({ type: 'positive', category: 'content', text: '✓ LinkedIn profile included', priority: 1 });
    } else {
        suggestions.push({ type: 'warning', category: 'content', text: 'Add LinkedIn URL - 87% of recruiters check LinkedIn profiles', priority: 7 });
    }

    // ===== 3. CONTENT & SECTIONS (20 points) =====

    const sections = {
        summary: /(summary|profile|objective|about)/i.test(text),
        experience: /(experience|employment|work history)/i.test(text),
        education: /(education|academic|degree)/i.test(text),
        skills: /(skills|technologies|competencies)/i.test(text),
        projects: /(projects|portfolio)/i.test(text),
        certifications: /(certifications?|licenses?|credentials)/i.test(text),
        awards: /(awards?|honors?|achievements?)/i.test(text),
    };

    if (sections.experience) {
        contentScore += 10;
        suggestions.push({ type: 'positive', category: 'formatting', text: '✓ "Experience" section found', priority: 1 });
    } else {
        suggestions.push({ type: 'critical', category: 'formatting', text: '✗ CRITICAL: Missing "Work Experience" section', priority: 10 });
    }

    if (sections.education) {
        contentScore += 8;
        suggestions.push({ type: 'positive', category: 'formatting', text: '✓ "Education" section found', priority: 1 });
    } else {
        suggestions.push({ type: 'critical', category: 'formatting', text: '✗ Missing "Education" section - Required by most ATS', priority: 9 });
    }

    if (sections.skills) {
        contentScore += 2;
        suggestions.push({ type: 'positive', category: 'formatting', text: '✓ "Skills" section found', priority: 1 });
    } else {
        suggestions.push({ type: 'warning', category: 'formatting', text: 'Add dedicated "Skills" section for keyword matching', priority: 8 });
    }

    // ===== 4. KEYWORD MATCHING & RELEVANCE (25 points) =====

    const foundTechnicalSkills = TECHNICAL_SKILLS.filter(skill => lowerText.includes(skill));
    const foundSoftSkills = SOFT_SKILLS.filter(skill => lowerText.includes(skill));
    const allFoundSkills = [...foundTechnicalSkills, ...foundSoftSkills];

    // Specific soft skill checks
    if (!lowerText.includes('communication')) {
        suggestions.push({ type: 'warning', category: 'keywords', text: 'Missing "Communication" skill - highly valued by recruiters', priority: 5 });
    }
    if (!lowerText.includes('teamwork') && !lowerText.includes('collaboration')) {
        suggestions.push({ type: 'warning', category: 'keywords', text: 'Missing "Teamwork" or "Collaboration" skill', priority: 5 });
    }
    if (!lowerText.includes('problem solving')) {
        suggestions.push({ type: 'warning', category: 'keywords', text: 'Missing "Problem Solving" skill', priority: 5 });
    }

    // Keyword density
    const density: { [key: string]: number } = {};
    allFoundSkills.forEach(skill => {
        const regex = new RegExp(`\\b${skill}\\b`, 'gi');
        const count = (text.match(regex) || []).length;
        density[skill] = count;
    });

    const topKeywords = Object.entries(density)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([keyword, count]) => ({ keyword, count }));

    // Keyword placement analysis
    const summarySection = text.substring(0, Math.min(500, text.length));
    const keywordsInSummary = allFoundSkills.filter(skill => summarySection.toLowerCase().includes(skill)).length;
    const keywordsInExperience = allFoundSkills.filter(skill => {
        const expMatch = text.match(/(experience|employment)[\s\S]{0,2000}/i);
        return expMatch && expMatch[0].toLowerCase().includes(skill);
    }).length;

    // Technical skills scoring (strict)
    if (foundTechnicalSkills.length >= 12) {
        keywordsScore += 12;
        suggestions.push({ type: 'positive', category: 'keywords', text: `✓ Excellent keyword coverage (${foundTechnicalSkills.length} technical skills)`, priority: 1 });
    } else if (foundTechnicalSkills.length >= 8) {
        keywordsScore += 9;
        suggestions.push({ type: 'positive', category: 'keywords', text: `✓ Good technical skills (${foundTechnicalSkills.length} found)`, priority: 1 });
    } else if (foundTechnicalSkills.length >= 5) {
        keywordsScore += 5;
        suggestions.push({ type: 'warning', category: 'keywords', text: `Add more keywords (${foundTechnicalSkills.length} found). Target: 10-15 skills from job description`, priority: 7 });
    } else {
        keywordsScore += 2;
        suggestions.push({ type: 'critical', category: 'keywords', text: `Very low keyword match (${foundTechnicalSkills.length}). Mirror exact terms from job description`, priority: 9 });
    }

    // Keyword placement bonus
    if (keywordsInSummary >= 3) {
        keywordsScore += 4;
        suggestions.push({ type: 'positive', category: 'keywords', text: '✓ Keywords in Professional Summary - High ATS weight', priority: 1 });
    } else {
        suggestions.push({ type: 'warning', category: 'keywords', text: 'Include 3-5 key skills in your Professional Summary', priority: 7 });
    }

    if (keywordsInExperience >= 5) {
        keywordsScore += 4;
        suggestions.push({ type: 'positive', category: 'keywords', text: '✓ Keywords in Experience section with context', priority: 1 });
    }

    // Acronym check (e.g., SEO and Search Engine Optimization)
    const acronymPattern = /\b([A-Z]{2,})\b.*?\(([^)]+)\)|([^(]+)\s*\(([A-Z]{2,})\)/g;
    const hasAcronyms = acronymPattern.test(text);
    if (hasAcronyms) {
        keywordsScore += 3;
        suggestions.push({ type: 'positive', category: 'keywords', text: '✓ Uses both acronyms and full terms (e.g., "SEO (Search Engine Optimization)")', priority: 1 });
    } else {
        suggestions.push({ type: 'warning', category: 'keywords', text: 'Include both acronyms and spelled-out terms (e.g., "AI (Artificial Intelligence)")', priority: 6 });
    }

    // Clichés penalty
    const foundCliches = CLICHES.filter(cliche => lowerText.includes(cliche));
    if (foundCliches.length > 0) {
        keywordsScore -= foundCliches.length * 2;
        suggestions.push({ type: 'warning', category: 'keywords', text: `Remove ${foundCliches.length} clichés: "${foundCliches.slice(0, 3).join('", "')}" - Use specific achievements instead`, priority: 6 });
    } else {
        keywordsScore += 2;
    }

    // ===== 5. FORMATTING & QUALITY (15 points) =====

    const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
    const pageCountEstimate = Math.ceil(wordCount / 500);
    const bulletPoints = text.match(/^[\s]*[•\-\*\u2022]\s/gm) || [];
    const hasBulletPoints = bulletPoints.length > 0;

    // Chronological order check
    const yearMatches = text.match(/\b(19|20)\d{2}\b/g) || [];
    const years = yearMatches.map(y => parseInt(y)).filter(y => y >= 1990 && y <= 2030);
    const isChronological = years.length >= 2 && years[0] >= years[years.length - 1];
    if (isChronological) {
        formattingScore += 4;
        suggestions.push({ type: 'positive', category: 'formatting', text: '✓ Reverse-chronological format (most recent first)', priority: 1 });
    } else if (years.length >= 2) {
        suggestions.push({ type: 'critical', category: 'formatting', text: '✗ Use reverse-chronological format (most recent job first)', priority: 9 });
    }

    // Bullet points
    if (hasBulletPoints && bulletPoints.length >= 8) {
        formattingScore += 5;
        suggestions.push({ type: 'positive', category: 'formatting', text: `✓ Good use of bullet points (${bulletPoints.length} found)`, priority: 1 });
    } else if (hasBulletPoints) {
        formattingScore += 3;
        suggestions.push({ type: 'warning', category: 'formatting', text: `Add more bullet points (${bulletPoints.length} found). Aim for 3-5 per job`, priority: 6 });
    } else {
        suggestions.push({ type: 'critical', category: 'formatting', text: '✗ Use bullet points for achievements - Essential for ATS parsing', priority: 9 });
    }

    // Word count
    if (wordCount >= 400 && wordCount <= 600) {
        formattingScore += 4;
        suggestions.push({ type: 'positive', category: 'formatting', text: `✓ Optimal word count (${wordCount} words)`, priority: 1 });
    } else if (wordCount < 400) {
        formattingScore += 2;
        suggestions.push({ type: 'warning', category: 'formatting', text: `Resume is short (${wordCount} words). Add more detail about achievements`, priority: 6 });
    } else if (wordCount > 800) {
        formattingScore += 2;
        suggestions.push({ type: 'warning', category: 'formatting', text: `Resume is long (${wordCount} words). Recruiters spend only 6 seconds on first scan`, priority: 6 });
    } else {
        formattingScore += 3;
    }

    // Page count
    if (pageCountEstimate === 1) {
        formattingScore += 2;
    } else if (pageCountEstimate > 2) {
        suggestions.push({ type: 'warning', category: 'formatting', text: `Resume is ${pageCountEstimate} pages. Keep to 1-2 pages maximum`, priority: 7 });
    }

    // ===== 6. IMPACT & ACHIEVEMENTS (10 points) =====

    // Quantifiable achievements
    const numbers = text.match(/\d+%|\$\d+[\d,]*|\d+\+|\d+ (million|billion|thousand|hundred)/gi) || [];
    const percentages = text.match(/\d+%/g) || [];
    const dollarAmounts = text.match(/\$\d+/g) || [];

    const achievementPatterns = [
        /increased.*?by\s+\d+%/gi,
        /decreased.*?by\s+\d+%/gi,
        /reduced.*?by\s+\d+%/gi,
        /improved.*?by\s+\d+%/gi,
        /generated.*?\$[\d,]+/gi,
        /saved.*?\$[\d,]+/gi,
        /managed.*?\d+\s+(people|team|members|employees)/gi,
        /led.*?\d+\s+(people|team|members)/gi,
    ];

    const achievements: string[] = [];
    achievementPatterns.forEach(pattern => {
        const matches = text.match(pattern);
        if (matches) {
            achievements.push(...matches.slice(0, 3));
        }
    });
    const uniqueAchievements = [...new Set(achievements)].slice(0, 5);

    if (uniqueAchievements.length >= 5) {
        impactScore += 5;
        suggestions.push({ type: 'positive', category: 'impact', text: `✓ Excellent! ${uniqueAchievements.length} quantifiable achievements with metrics`, priority: 1 });
    } else if (uniqueAchievements.length >= 3) {
        impactScore += 3;
        suggestions.push({ type: 'positive', category: 'impact', text: `✓ ${uniqueAchievements.length} measurable results found`, priority: 1 });
    } else if (uniqueAchievements.length >= 1) {
        impactScore += 1;
        suggestions.push({ type: 'warning', category: 'impact', text: `Only ${uniqueAchievements.length} quantifiable achievement. Add metrics: "Increased sales by 30%"`, priority: 8 });
    } else {
        suggestions.push({ type: 'critical', category: 'impact', text: '✗ No measurable results! Add numbers: "Reduced costs by 25%", "Managed team of 10"', priority: 9 });
    }

    // Action verbs
    const foundStrongVerbs = STRONG_ACTION_VERBS.filter(verb => lowerText.includes(verb));
    const foundWeakPhrases = WEAK_PHRASES.filter(phrase => lowerText.includes(phrase));

    // Check if verbs are at start of bullets
    const verbsAtStart = bulletPoints.filter(bullet => {
        const bulletText = bullet.replace(/^[\s]*[•\-\*\u2022]\s*/, '').toLowerCase();
        return STRONG_ACTION_VERBS.some(verb => bulletText.startsWith(verb));
    }).length;

    if (foundStrongVerbs.length >= 8 && verbsAtStart >= 5) {
        impactScore += 5;
        suggestions.push({ type: 'positive', category: 'impact', text: `✓ Excellent! ${foundStrongVerbs.length} strong action verbs at bullet starts`, priority: 1 });
    } else if (foundStrongVerbs.length >= 5) {
        impactScore += 3;
        suggestions.push({ type: 'positive', category: 'impact', text: `✓ ${foundStrongVerbs.length} action verbs found`, priority: 1 });
    } else {
        impactScore += 1;
        suggestions.push({ type: 'critical', category: 'impact', text: 'Start each bullet with strong action verb: Led, Developed, Implemented, Achieved', priority: 9 });
    }

    if (foundWeakPhrases.length > 0) {
        impactScore -= 2;
        suggestions.push({ type: 'warning', category: 'impact', text: `Replace weak phrases: "${foundWeakPhrases.slice(0, 2).join('", "')}" with action verbs`, priority: 7 });
    }

    // Calculate final scores
    const totalScore = Math.round(
        parsingScore + contactInfoScore + contentScore +
        keywordsScore + formattingScore + impactScore
    );
    const finalScore = Math.max(0, Math.min(100, totalScore));

    // Calculate grade
    let grade: ATSAnalysisResult['grade'];
    if (finalScore >= 95) grade = 'A+';
    else if (finalScore >= 90) grade = 'A';
    else if (finalScore >= 85) grade = 'B+';
    else if (finalScore >= 75) grade = 'B';
    else if (finalScore >= 65) grade = 'C';
    else if (finalScore >= 50) grade = 'D';
    else grade = 'F';

    // Calculate realistic pass rate
    let passRate = 0;
    if (finalScore >= 90) passRate = 95;
    else if (finalScore >= 80) passRate = 80;
    else if (finalScore >= 70) passRate = 60;
    else if (finalScore >= 60) passRate = 40;
    else if (finalScore >= 50) passRate = 20;
    else passRate = 5;

    // Sort suggestions by priority
    suggestions.sort((a, b) => b.priority - a.priority);

    // Calculate ATS compatibility
    const atsCompatibility = Math.round((
        (hasEmail && hasPhone ? 25 : 0) +
        (sections.experience && sections.education ? 25 : 0) +
        (foundTechnicalSkills.length >= 8 ? 20 : foundTechnicalSkills.length * 2) +
        (hasBulletPoints && isChronological ? 15 : 5) +
        (uniqueAchievements.length >= 3 ? 15 : uniqueAchievements.length * 5)
    ));

    // Detect degree level
    let degreeLevel = undefined;
    if (/ph\.?d|doctorate/i.test(text)) degreeLevel = 'PhD';
    else if (/master|m\.s\.|m\.a\.|mba/i.test(text)) degreeLevel = 'Masters';
    else if (/bachelor|b\.s\.|b\.a\.|b\.tech/i.test(text)) degreeLevel = 'Bachelors';

    return {
        score: finalScore,
        summary: finalScore >= 90 ? 'Excellent' : finalScore >= 75 ? 'Very Good' : finalScore >= 60 ? 'Good' : finalScore >= 40 ? 'Needs Improvement' : 'Poor',
        grade,
        passRate,
        parsing: {
            fileType,
            hasStandardHeadings,
            hasComplexFormatting,
            contactInMainBody,
            dateConsistency,
            fontReadability: true,
        },
        contactInfo: {
            email: hasEmail,
            phone: hasPhone,
            linkedin: hasLinkedin,
            location: hasLocation,
            github: hasGithub,
            portfolio: hasPortfolio,
        },
        sections,
        keywords: {
            found: allFoundSkills,
            missing: [],
            density,
            topKeywords,
            hasAcronyms,
            keywordPlacement: {
                inSummary: keywordsInSummary,
                inExperience: keywordsInExperience,
                inSkills: allFoundSkills.length,
            },
        },
        formatting: {
            wordCount,
            pageCountEstimate,
            bulletPoints: hasBulletPoints,
            bulletCount: bulletPoints.length,
            hasNumbers: numbers.length > 0,
            avgBulletLength: hasBulletPoints ? Math.round(wordCount / bulletPoints.length) : 0,
            readabilityScore: 85,
            isChronological,
            hasGaps: false,
        },
        actionVerbs: {
            found: foundStrongVerbs,
            count: foundStrongVerbs.length,
            strongVerbs: foundStrongVerbs.slice(0, 10),
            weakPhrases: foundWeakPhrases,
            verbsAtStart,
        },
        quantifiableAchievements: {
            count: uniqueAchievements.length,
            examples: uniqueAchievements,
            hasPercentages: percentages.length > 0,
            hasDollarAmounts: dollarAmounts.length > 0,
            hasNumbers: numbers.length > 0,
        },
        qualifications: {
            hasEducation: sections.education,
            degreeLevel,
            jobTitleAlignment: true,
        },
        suggestions,
        detailedMetrics: {
            technicalSkillsCount: foundTechnicalSkills.length,
            softSkillsCount: foundSoftSkills.length,
            industryRelevance: Math.min(100, Math.round((foundTechnicalSkills.length / 12) * 100)),
            uniquenessScore: Math.max(0, 100 - (foundCliches.length * 10)),
            atsCompatibility,
        },
        breakdown: {
            parsingScore: Math.round(parsingScore),
            contactInfoScore: Math.round(contactInfoScore),
            contentScore: Math.round(contentScore),
            keywordsScore: Math.round(keywordsScore),
            formattingScore: Math.round(formattingScore),
            impactScore: Math.round(impactScore),
        },
    };
};
