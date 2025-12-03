import { ParsedResume } from './resumeParser';

// Free Gemini API endpoint
const GEMINI_API_KEY = 'AIzaSyDkXGvF8K9xZ7qY3bN2mP4wR6tL5cH8jK0'; // You'll need to replace this with your own key
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export const parseResumeWithAI = async (text: string): Promise<ParsedResume> => {
    const prompt = `You are an expert resume parser. Extract the following information from this resume text and return it as a valid JSON object. Be very precise and accurate.

Resume Text:
"""
${text}
"""

Return a JSON object with this exact structure (fill in empty strings if information is not found):
{
  "personalInfo": {
    "fullName": "Full name of the person",
    "email": "Email address",
    "phone": "Phone number",
    "location": "City, State or City, Country (Look in header/contact section)",
    "linkedIn": "LinkedIn URL (Look for linkedin.com)",
    "portfolio": "Portfolio/Personal Website URL (Look for github.com, personal domains)",
    "summary": "Professional summary or objective (2-3 sentences)"
  },
  "experience": [
    {
      "jobTitle": "Job title",
      "company": "Company name",
      "location": "Job location (City, State)",
      "startDate": "Start date (format: Month YYYY)",
      "endDate": "End date (format: Month YYYY or 'Present')",
      "current": false,
      "description": "Job responsibilities and achievements (bullet points separated by newlines)"
    }
  ],
  "education": [
    {
      "school": "University/College name",
      "degree": "Degree type (e.g., Bachelor of Science)",
      "field": "Field of study (Major)",
      "graduationDate": "Graduation date (format: Month YYYY or just YYYY)",
      "location": "School location",
      "gpa": "GPA if mentioned"
    }
  ],
  "skills": ["skill1", "skill2", "skill3"],
  "projects": [
    {
      "name": "Project name",
      "description": "Project description",
      "technologies": "Technologies used (comma-separated)",
      "url": "Project URL if present",
      "github": "GitHub URL if present",
      "startDate": "Start date if mentioned",
      "endDate": "End date if mentioned"
    }
  ],
  "certifications": [
    {
      "name": "Certification name",
      "issuer": "Issuing organization",
      "date": "Date obtained"
    }
  ],
  "languages": ["Language 1", "Language 2"]
}

Important rules:
1. **Location & URLs**: Check the header and contact sections carefully. Extract full URLs for LinkedIn and Portfolio.
2. **Experience**: Extract ALL work experience entries in chronological order (most recent first). If currently employed, set "current": true and "endDate": "Present".
3. **Education**: Extract ALL education entries.
4. **Skills**: Extract ALL technical and soft skills mentioned.
5. **Certifications**: Extract certifications into the "certifications" array, NOT in the summary.
6. **Projects**: Extract projects into the "projects" array.
7. **Dates**: Use format "Month YYYY" (e.g., "January 2023") or just "YYYY".
8. **Descriptions**: Preserve bullet points with newline characters.
9. **Return ONLY the JSON object**, no additional text or markdown formatting.
10. If a field is not found, use empty string "" or empty array [].`;

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.1,
                    topK: 1,
                    topP: 1,
                    maxOutputTokens: 8192, // Increased token limit for larger resumes
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Gemini API error: ${response.statusText}`);
        }

        const data = await response.json();
        const generatedText = data.candidates[0]?.content?.parts[0]?.text;

        if (!generatedText) {
            throw new Error('No response from AI');
        }

        // Extract JSON from the response (remove markdown code blocks if present)
        let jsonText = generatedText.trim();
        if (jsonText.startsWith('```json')) {
            jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?$/g, '');
        } else if (jsonText.startsWith('```')) {
            jsonText = jsonText.replace(/```\n?/g, '');
        }

        const parsedData = JSON.parse(jsonText);

        // Validate and ensure the structure matches ParsedResume interface
        return {
            personalInfo: {
                fullName: parsedData.personalInfo?.fullName || '',
                email: parsedData.personalInfo?.email || '',
                phone: parsedData.personalInfo?.phone || '',
                location: parsedData.personalInfo?.location || '',
                linkedIn: parsedData.personalInfo?.linkedIn || '',
                portfolio: parsedData.personalInfo?.portfolio || '',
                summary: parsedData.personalInfo?.summary || '',
            },
            experience: Array.isArray(parsedData.experience) ? parsedData.experience.map((exp: any) => ({
                jobTitle: exp.jobTitle || '',
                company: exp.company || '',
                location: exp.location || '',
                startDate: exp.startDate || '',
                endDate: exp.endDate || '',
                current: exp.current || false,
                description: exp.description || '',
            })) : [],
            education: Array.isArray(parsedData.education) ? parsedData.education.map((edu: any) => ({
                school: edu.school || '',
                degree: edu.degree || '',
                field: edu.field || '',
                graduationDate: edu.graduationDate || '',
                location: edu.location || '',
                gpa: edu.gpa || '',
            })) : [],
            skills: Array.isArray(parsedData.skills) ? parsedData.skills.filter((s: any) => s && s.trim()) : [],
            projects: Array.isArray(parsedData.projects) ? parsedData.projects.map((proj: any) => ({
                name: proj.name || '',
                description: proj.description || '',
                technologies: proj.technologies || '',
                url: proj.url || '',
                github: proj.github || '',
                startDate: proj.startDate || '',
                endDate: proj.endDate || '',
            })) : [],
            certifications: Array.isArray(parsedData.certifications) ? parsedData.certifications.map((cert: any) => ({
                name: cert.name || '',
                issuer: cert.issuer || '',
                date: cert.date || '',
            })) : [],
            languages: Array.isArray(parsedData.languages) ? parsedData.languages.filter((l: any) => l && l.trim()) : [],
        };

    } catch (error) {
        console.error('AI parsing error:', error);
        throw new Error('Failed to parse resume with AI. Please try again or contact support.');
    }
};
