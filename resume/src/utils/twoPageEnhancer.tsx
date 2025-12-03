import React from 'react';

/**
 * Two-Page Content Enhancer
 * 
 * This utility intelligently splits resume content across exactly 2 pages
 * for any template, ensuring no blank spaces and proper content distribution.
 */

export interface TwoPageConfig {
    experienceSplit?: number; // Number of experience items on page 1 (default: 2)
    projectsSplit?: number;   // Number of projects on page 1 (default: 2)
    educationPage?: 1 | 2;    // Which page to show education (default: 2)
    skillsPage?: 1 | 2;       // Which page to show skills (default: 1)
    certificationsPage?: 1 | 2; // Which page to show certifications (default: 1 or 2)
    languagesPage?: 1 | 2;    // Which page to show languages (default: 1 or 2)
    awardsPage?: 1 | 2;       // Which page to show awards (default: 2)
    publicationsPage?: 1 | 2; // Which page to show publications (default: 2)
    volunteerPage?: 1 | 2;    // Which page to show volunteer (default: 2)
}

export interface ResumeData {
    personalInfo?: any;
    experience?: any[];
    education?: any[];
    skills?: any[];
    projects?: any[];
    certifications?: any[];
    languages?: any[];
    awards?: any[];
    publications?: any[];
    volunteer?: any[];
}

export interface SplitContent {
    page1: ResumeData;
    page2: ResumeData;
}

/**
 * Intelligently splits resume data across 2 pages
 */
export const splitContentForTwoPages = (
    data: ResumeData,
    config: TwoPageConfig = {}
): SplitContent => {
    const {
        experienceSplit = 2,
        projectsSplit = 2,
        educationPage = 2,
        skillsPage = 1,
        certificationsPage = 1,
        languagesPage = 1,
        awardsPage = 2,
        publicationsPage = 2,
        volunteerPage = 2,
    } = config;

    // Page 1 data
    const page1: ResumeData = {
        personalInfo: data.personalInfo, // Always on page 1
        experience: data.experience?.slice(0, experienceSplit) || [],
        projects: data.projects?.slice(0, projectsSplit) || [],
        education: educationPage === 1 ? data.education : [],
        skills: skillsPage === 1 ? data.skills : [],
        certifications: certificationsPage === 1 ? data.certifications : [],
        languages: languagesPage === 1 ? data.languages : [],
        awards: awardsPage === 1 ? data.awards : [],
        publications: publicationsPage === 1 ? data.publications : [],
        volunteer: volunteerPage === 1 ? data.volunteer : [],
    };

    // Page 2 data
    const page2: ResumeData = {
        personalInfo: data.personalInfo, // Keep for header reference
        experience: data.experience?.slice(experienceSplit) || [],
        projects: data.projects?.slice(projectsSplit) || [],
        education: educationPage === 2 ? data.education : [],
        skills: skillsPage === 2 ? data.skills : [],
        certifications: certificationsPage === 2 ? data.certifications : [],
        languages: languagesPage === 2 ? data.languages : [],
        awards: awardsPage === 2 ? data.awards : [],
        publications: publicationsPage === 2 ? data.publications : [],
        volunteer: volunteerPage === 2 ? data.volunteer : [],
    };

    return { page1, page2 };
};

/**
 * Auto-detect optimal content split based on content length
 */
export const autoDetectSplit = (data: ResumeData): TwoPageConfig => {
    const experienceCount = data.experience?.length || 0;
    const projectsCount = data.projects?.length || 0;
    const hasEducation = (data.education?.length || 0) > 0;
    const hasCertifications = (data.certifications?.length || 0) > 0;
    const hasAwards = (data.awards?.length || 0) > 0;
    const hasPublications = (data.publications?.length || 0) > 0;

    // Calculate estimated content height (rough estimation)
    const experienceHeight = experienceCount * 150; // ~150px per experience
    const projectsHeight = projectsCount * 120; // ~120px per project
    const summaryHeight = data.personalInfo?.summary ? 100 : 0;
    const skillsHeight = (data.skills?.length || 0) > 0 ? 80 : 0;

    const page1EstimatedHeight = summaryHeight + skillsHeight;
    const PAGE_HEIGHT = 1050; // Approximate usable height in pixels

    // Determine optimal split
    let experienceSplit = 2;
    let projectsSplit = 2;

    // If we have lots of experience, split more evenly
    if (experienceCount >= 5) {
        experienceSplit = Math.ceil(experienceCount / 2);
    } else if (experienceCount >= 3) {
        experienceSplit = 2;
    } else {
        experienceSplit = experienceCount; // All on page 1 if only 1-2
    }

    // Adjust projects split based on remaining space
    if (projectsCount >= 4) {
        projectsSplit = 2;
    } else if (projectsCount >= 2) {
        projectsSplit = 1;
    } else {
        projectsSplit = projectsCount;
    }

    return {
        experienceSplit,
        projectsSplit,
        educationPage: 2,
        skillsPage: 1,
        certificationsPage: hasCertifications && (data.certifications?.length || 0) <= 3 ? 1 : 2,
        languagesPage: 1,
        awardsPage: 2,
        publicationsPage: 2,
        volunteerPage: 2,
    };
};

/**
 * Higher-Order Component to wrap any template with two-page functionality
 */
export const withTwoPageLayout = <P extends { data: ResumeData }>(
    TemplateComponent: React.ComponentType<P>,
    config?: TwoPageConfig
) => {
    return (props: P) => {
        const { data, ...restProps } = props;

        // Auto-detect or use provided config
        const splitConfig = config || autoDetectSplit(data);
        const { page1, page2 } = splitContentForTwoPages(data, splitConfig);

        return (
            <div className="two-page-resume">
                {/* Page 1 */}
                <div
                    className="resume-page page-1"
                    style={{
                        minHeight: '297mm',
                        maxHeight: '297mm',
                        pageBreakAfter: 'always',
                        overflow: 'hidden'
                    }}
                >
                    <TemplateComponent {...restProps as P} data={page1} />
                </div>

                {/* Page 2 */}
                <div
                    className="resume-page page-2"
                    style={{
                        minHeight: '297mm',
                        maxHeight: '297mm',
                        overflow: 'hidden'
                    }}
                >
                    <TemplateComponent {...restProps as P} data={page2} />
                </div>
            </div>
        );
    };
};

/**
 * Render any template with two-page layout
 */
export const renderTwoPageTemplate = (
    TemplateComponent: React.ComponentType<any>,
    data: ResumeData,
    config?: TwoPageConfig,
    additionalProps?: any
) => {
    const splitConfig = config || autoDetectSplit(data);
    const { page1, page2 } = splitContentForTwoPages(data, splitConfig);

    return (
        <>
            {/* Page 1 */}
            <div
                className="resume-page page-1"
                style={{
                    minHeight: '297mm',
                    height: '297mm',
                    pageBreakAfter: 'always',
                    overflow: 'hidden',
                    position: 'relative'
                }}
            >
                <TemplateComponent
                    data={page1}
                    {...additionalProps}
                />
            </div>

            {/* Page 2 */}
            <div
                className="resume-page page-2"
                style={{
                    minHeight: '297mm',
                    height: '297mm',
                    overflow: 'hidden',
                    position: 'relative'
                }}
            >
                <TemplateComponent
                    data={page2}
                    {...additionalProps}
                />

                {/* Page 2 indicator */}
                {additionalProps?.showPageNumber && (
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '10mm',
                            right: '10mm',
                            fontSize: '10px',
                            color: '#666'
                        }}
                    >
                        Page 2
                    </div>
                )}
            </div>
        </>
    );
};

/**
 * Get section visibility for each page
 */
export const getSectionVisibility = (
    page: 1 | 2,
    config: TwoPageConfig = {}
): Record<string, boolean> => {
    const {
        educationPage = 2,
        skillsPage = 1,
        certificationsPage = 1,
        languagesPage = 1,
        awardsPage = 2,
        publicationsPage = 2,
        volunteerPage = 2,
    } = config;

    if (page === 1) {
        return {
            summary: true,
            experience: true,
            projects: true,
            education: educationPage === 1,
            skills: skillsPage === 1,
            certifications: certificationsPage === 1,
            languages: languagesPage === 1,
            awards: awardsPage === 1,
            publications: publicationsPage === 1,
            volunteer: volunteerPage === 1,
        };
    } else {
        return {
            summary: false, // Don't repeat summary on page 2
            experience: true,
            projects: true,
            education: educationPage === 2,
            skills: skillsPage === 2,
            certifications: certificationsPage === 2,
            languages: languagesPage === 2,
            awards: awardsPage === 2,
            publications: publicationsPage === 2,
            volunteer: volunteerPage === 2,
        };
    }
};

/**
 * Calculate content metrics for optimization
 */
export const calculateContentMetrics = (data: ResumeData) => {
    const metrics = {
        totalSections: 0,
        experienceCount: data.experience?.length || 0,
        projectsCount: data.projects?.length || 0,
        educationCount: data.education?.length || 0,
        skillsCount: data.skills?.length || 0,
        certificationsCount: data.certifications?.length || 0,
        languagesCount: data.languages?.length || 0,
        awardsCount: data.awards?.length || 0,
        publicationsCount: data.publications?.length || 0,
        volunteerCount: data.volunteer?.length || 0,
        hasSummary: !!data.personalInfo?.summary,
        estimatedHeight: 0,
    };

    // Count non-empty sections
    if (metrics.hasSummary) metrics.totalSections++;
    if (metrics.experienceCount > 0) metrics.totalSections++;
    if (metrics.projectsCount > 0) metrics.totalSections++;
    if (metrics.educationCount > 0) metrics.totalSections++;
    if (metrics.skillsCount > 0) metrics.totalSections++;
    if (metrics.certificationsCount > 0) metrics.totalSections++;
    if (metrics.languagesCount > 0) metrics.totalSections++;
    if (metrics.awardsCount > 0) metrics.totalSections++;
    if (metrics.publicationsCount > 0) metrics.totalSections++;
    if (metrics.volunteerCount > 0) metrics.totalSections++;

    // Rough height estimation (in pixels)
    metrics.estimatedHeight =
        (metrics.hasSummary ? 100 : 0) +
        (metrics.experienceCount * 150) +
        (metrics.projectsCount * 120) +
        (metrics.educationCount * 80) +
        (metrics.skillsCount > 0 ? 100 : 0) +
        (metrics.certificationsCount * 60) +
        (metrics.languagesCount * 40) +
        (metrics.awardsCount * 80) +
        (metrics.publicationsCount * 80) +
        (metrics.volunteerCount * 100);

    return metrics;
};

export default {
    splitContentForTwoPages,
    autoDetectSplit,
    withTwoPageLayout,
    renderTwoPageTemplate,
    getSectionVisibility,
    calculateContentMetrics,
};
