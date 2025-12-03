// Template name formatting utility
export const formatTemplateName = (templateId: string): string => {
    const templateNames: Record<string, string> = {
        // Professional Templates
        'professional': 'Professional',
        'classic': 'Classic',
        'creative': 'Creative',
        'minimal': 'Minimal',
        'executive': 'Executive',
        'tech': 'Tech',

        // Industry-Specific Templates
        'academic': 'Academic',
        'healthcare': 'Healthcare',
        'legal': 'Legal',
        'sales': 'Sales',
        'marketing': 'Marketing',
        'finance': 'Finance',
        'consulting': 'Consulting',
        'education': 'Education',
        'nonprofit': 'Non-Profit',
        'startup': 'Startup',
        'retail': 'Retail',
        'hospitality': 'Hospitality',
        'manufacturing': 'Manufacturing',
        'media': 'Media',
        'government': 'Government',
        'engineering': 'Engineering',
        'architecture': 'Architecture',
        'freelancer': 'Freelancer',
        'intern': 'Intern',
        'remote': 'Remote',
        'international': 'International',
        'science': 'Science',
        'artistic': 'Artistic',
        'sports': 'Sports',
        'veteran': 'Veteran',
        'entrylevel': 'Entry Level',
        'careerchange': 'Career Change',
        'executivec': 'C-Suite',
        'datascience': 'Data Science',
        'cybersecurity': 'Cybersecurity',

        // Plain Templates
        'plainbanking': 'Banking (Plain)',
        'plainlegal': 'Legal (Plain)',
        'plainmedical': 'Medical (Plain)',
        'plainadmin': 'Admin (Plain)',
        'plainhr': 'HR (Plain)',
        'plainaccounting': 'Accounting (Plain)',
        'plainlogistics': 'Logistics (Plain)',
        'plainconstruction': 'Construction (Plain)',
        'plainit': 'IT (Plain)',
        'plainteaching': 'Teaching (Plain)',
        'plainsales': 'Sales (Plain)',
        'plainengineering': 'Engineering (Plain)',
    };

    return templateNames[templateId.toLowerCase()] || templateId
        .split(/(?=[A-Z])/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

// Get resume display title based on user's name or fallback
export const getResumeDisplayTitle = (resumeData: any, fallbackTitle?: string): string => {
    const fullName = resumeData?.personalInfo?.fullName?.trim();

    if (fullName) {
        return `${fullName}'s Resume`;
    }

    return fallbackTitle || 'My Resume';
};
