
import { ATSAnalysisResult, analyzeResume } from './atsAnalyzer';

// Mock function to simulate AI tailoring
// In a real app, this would call an OpenAI/Claude API
export const tailorResume = async (resumeText: string, jobDescription: string): Promise<string> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    let tailoredText = resumeText;
    const analysis = analyzeResume(resumeText, jobDescription);
    const missingKeywords = analysis.keywords.missing;

    // 1. Enhance Summary
    // If there's a summary section, inject a tailored sentence
    if (missingKeywords.length > 0) {
        const topKeywords = missingKeywords.slice(0, 3).join(', ');
        const tailoringSentence = `\n\nTargeted Expertise: Proficient in ${topKeywords}, aligning with the specific requirements of this role.`;

        if (/summary|profile|objective/i.test(tailoredText)) {
            tailoredText = tailoredText.replace(/(summary|profile|objective)[\s\S]*?(?=\n\n|\n[A-Z])/i, (match) => {
                return `${match.trim()} ${tailoringSentence}`;
            });
        } else {
            // Prepend summary if missing
            tailoredText = `Professional Summary\nResults-oriented professional with expertise in ${topKeywords}. Dedicated to driving success through proven methodologies and technical excellence.${tailoringSentence}\n\n${tailoredText}`;
        }
    }

    // 2. Upgrade Action Verbs
    // Replace some weak verbs with stronger ones if found
    const weakVerbs = {
        'worked on': 'Developed',
        'helped': 'Assisted',
        'made': 'Created',
        'used': 'Utilized',
        'responsible for': 'Managed',
        'did': 'Executed'
    };

    Object.entries(weakVerbs).forEach(([weak, strong]) => {
        const regex = new RegExp(`\\b${weak}\\b`, 'gi');
        tailoredText = tailoredText.replace(regex, strong);
    });

    // 3. Add Skills Section if missing or enhance it
    if (missingKeywords.length > 0) {
        const skillsToAdd = missingKeywords.join(', ');

        if (/skills|technologies|competencies/i.test(tailoredText)) {
            // Append to existing skills
            tailoredText = tailoredText.replace(/(skills|technologies|competencies)[\s\S]*?(?=\n\n|\n[A-Z])/i, (match) => {
                return `${match.trim()}, ${skillsToAdd}`;
            });
        } else {
            // Add skills section
            tailoredText += `\n\nSkills\n${skillsToAdd}`;
        }
    }

    return tailoredText;
};

export const generateTailoringSummary = (original: string, tailored: string): string[] => {
    const changes = [];
    if (tailored.length > original.length) changes.push("Added missing keywords from Job Description");
    if (tailored.includes("Targeted Expertise")) changes.push("Enhanced Professional Summary with role-specific focus");
    if (!original.includes("Skills") && tailored.includes("Skills")) changes.push("Added a dedicated Skills section");
    changes.push("Upgraded weak action verbs to stronger alternatives");
    return changes;
};
