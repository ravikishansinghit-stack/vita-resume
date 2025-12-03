import React, { useState, useCallback, useMemo } from 'react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Download, Eye, TrendingUp, Edit, ArrowLeft, ArrowRight, Palette, Type, FileText, ChevronDown, ChevronUp, LayoutTemplate, Wand2 } from 'lucide-react';
import { generatePDF } from '../utils/puppeteerPdfGenerator';
import ATSScoreTab from './ats/ATSScoreTab';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ResumeCustomizationPanel } from './resume/ResumeCustomizationPanel';
import { EditorProvider } from './editor/EditorContext';
import { TextFormattingToolbar } from './editor/TextFormattingToolbar';
import { ContentEditor } from './editor/ContentEditor';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useResumePagination } from '@/hooks/useResumePagination';


// --- TEMPLATE IMPORTS ---
import ClassicTemplate from './templates/ClassicTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import TechTemplate from './templates/TechTemplate';
import ExecutiveTemplate from './templates/ExecutiveTemplate';
import ProfessionalTemplate from './templates/ProfessionalTemplate';
import AcademicTemplate from './templates/AcademicTemplate';
import HealthcareTemplate from './templates/HealthcareTemplate';
import LegalTemplate from './templates/LegalTemplate';
import SalesTemplate from './templates/SalesTemplate';
import MarketingTemplate from './templates/MarketingTemplate';
import FinanceTemplate from './templates/FinanceTemplate';
import ConsultingTemplate from './templates/ConsultingTemplate';
import EducationTemplate from './templates/EducationTemplate';
import NonProfitTemplate from './templates/NonProfitTemplate';
import StartupTemplate from './templates/StartupTemplate';
import RetailTemplate from './templates/RetailTemplate';
import HospitalityTemplate from './templates/HospitalityTemplate';
import ManufacturingTemplate from './templates/ManufacturingTemplate';
import MediaTemplate from './templates/MediaTemplate';
import GovernmentTemplate from './templates/GovernmentTemplate';
import EngineeringTemplate from './templates/EngineeringTemplate';
import ArchitectureTemplate from './templates/ArchitectureTemplate';
import FreelancerTemplate from './templates/FreelancerTemplate';
import InternTemplate from './templates/InternTemplate';
import RemoteTemplate from './templates/RemoteTemplate';
import InternationalTemplate from './templates/InternationalTemplate';
import ScienceTemplate from './templates/ScienceTemplate';
import ArtisticTemplate from './templates/ArtisticTemplate';
import SportsTemplate from './templates/SportsTemplate';
import VeteranTemplate from './templates/VeteranTemplate';
import EntryLevelTemplate from './templates/EntryLevelTemplate';
import CareerChangeTemplate from './templates/CareerChangeTemplate';
import ExecutiveCTemplate from './templates/ExecutiveCTemplate';
import DataScienceTemplate from './templates/DataScienceTemplate';

import CybersecurityTemplate from './templates/CybersecurityTemplate';
import PlainBankingTemplate from './templates/PlainBankingTemplate';
import PlainLegalTemplate from './templates/PlainLegalTemplate';
import PlainMedicalTemplate from './templates/PlainMedicalTemplate';
import PlainAdminTemplate from './templates/PlainAdminTemplate';
import PlainHRTemplate from './templates/PlainHRTemplate';
import PlainAccountingTemplate from './templates/PlainAccountingTemplate';
import PlainLogisticsTemplate from './templates/PlainLogisticsTemplate';
import PlainConstructionTemplate from './templates/PlainConstructionTemplate';
import PlainITTemplate from './templates/PlainITTemplate';
import PlainTeachingTemplate from './templates/PlainTeachingTemplate';
import PlainSalesTemplate from './templates/PlainSalesTemplate';
import PlainEngineeringTemplate from './templates/PlainEngineeringTemplate';
import ModernTechTemplate from './templates/ModernTechTemplate';
import CleanProfessionalTemplate from './templates/CleanProfessionalTemplate';
import SleekMinimalTemplate from './templates/SleekMinimalTemplate';
import VibrantCreativeTemplate from './templates/VibrantCreativeTemplate';
import CorporateClassicTemplate from './templates/CorporateClassicTemplate';
import SimpleEntryTemplate from './templates/SimpleEntryTemplate';
import ModernExecutiveTemplate from './templates/ModernExecutiveTemplate';
import BoldDesignTemplate from './templates/BoldDesignTemplate';
import PortfolioFocusTemplate from './templates/PortfolioFocusTemplate';
import ArtisticModernTemplate from './templates/ArtisticModernTemplate';
import TraditionalLegalTemplate from './templates/TraditionalLegalTemplate';
import AcademicResearchTemplate from './templates/AcademicResearchTemplate';
import MedicalProfessionalTemplate from './templates/MedicalProfessionalTemplate';
import CompactModernTemplate from './templates/CompactModernTemplate';
import TimelineModernTemplate from './templates/TimelineModernTemplate';
import GradientHeaderTemplate from './templates/GradientHeaderTemplate';
import MinimalistProTemplate from './templates/MinimalistProTemplate';
import DarkSidebarTemplate from './templates/DarkSidebarTemplate';
import ColorBlockTemplate from './templates/ColorBlockTemplate';
import TwoToneTemplate from './templates/TwoToneTemplate';
import BoxedSectionsTemplate from './templates/BoxedSectionsTemplate';
import AccentBorderTemplate from './templates/AccentBorderTemplate';
import SplitColumnTemplate from './templates/SplitColumnTemplate';
import ModernGradientTemplate from './templates/ModernGradientTemplate';
import CleanLineTemplate from './templates/CleanLineTemplate';
import ProfessionalBlueTemplate from './templates/ProfessionalBlueTemplate';
import ElegantSerifTemplate from './templates/ElegantSerifTemplate';
import ModernSidebarTemplate from './templates/ModernSidebarTemplate';
import { SimpleBorderTemplate, CreativeDotsTemplate, BoldHeaderTemplate, NeutralToneTemplate, CompactExecutiveTemplate } from './templates/AdditionalTemplates1';
import { HighlightedSkillsTemplate, ModernCardTemplate, ClassicBorderedTemplate, FreshGraduateTemplate, IndustryProTemplate } from './templates/AdditionalTemplates2';
import GenZBoldTemplate from './templates/GenZBoldTemplate';
import NeonVibesTemplate from './templates/NeonVibesTemplate';
import { SocialMediaProTemplate, MinimalChicTemplate, TechStartupTemplate, CreativeStudioTemplate, DigitalNomadTemplate } from './templates/GenZTemplates1';
import { RetroWaveTemplate, ModernInfluencerTemplate, GamerProTemplate, EcoFriendlyTemplate, StartupHustlerTemplate } from './templates/GenZTemplates2';
import { AestheticPastelTemplate, StreetStyleTemplate, MinimalArtTemplate, PopArtTemplate } from './templates/GenZTemplates3';
import { TEMPLATE_NAMES, TEMPLATE_DESCRIPTIONS } from '@/constants/templateNames';
import SAMPLE_RESUME_DATA from '@/data/sample-resume';

// --- BASE TEMPLATES ARRAY ---
const baseTemplates = [
  // Classic & Traditional
  { id: 'professional', name: 'Sidebar Pro', component: ProfessionalTemplate, description: 'Two-column layout with sidebar' },
  { id: 'classic', name: 'Timeless', component: ClassicTemplate, description: 'Traditional and timeless format' },
  { id: 'executive', name: 'Executive Elite', component: ExecutiveTemplate, description: 'Premium executive format' },
  { id: 'executivec', name: 'C-Level', component: ExecutiveCTemplate, description: 'Top-tier executive design' },
  { id: 'corporateclassic', name: 'Corporate', component: CorporateClassicTemplate, description: 'Traditional corporate with serif fonts' },
  { id: 'elegantserif', name: 'Serif Elegance', component: ElegantSerifTemplate, description: 'Serif font elegance' },
  { id: 'classicbordered', name: 'Bordered Classic', component: ClassicBorderedTemplate, description: 'Traditional bordered design' },

  // Modern & Contemporary
  { id: 'moderntech', name: 'Modern Edge', component: ModernTechTemplate, description: 'Dark header with blue accents' },
  { id: 'modernexecutive', name: 'Modern Executive', component: ModernExecutiveTemplate, description: 'Contemporary executive with dark sidebar' },
  { id: 'compactmodern', name: 'Compact', component: CompactModernTemplate, description: 'Space-efficient modern design' },
  { id: 'moderngradient', name: 'Gradient Flow', component: ModernGradientTemplate, description: 'Vibrant gradient design' },
  { id: 'modernsidebar', name: 'Sidebar Modern', component: ModernSidebarTemplate, description: 'Contemporary sidebar layout' },
  { id: 'moderncard', name: 'Card Style', component: ModernCardTemplate, description: 'Card-style modern layout' },
  { id: 'artisticmodern', name: 'Artistic Edge', component: ArtisticModernTemplate, description: 'Artistic dark sidebar with elegant typography' },

  // Minimal & Clean
  { id: 'minimal', name: 'Minimal', component: MinimalTemplate, description: 'Simple and elegant design' },
  { id: 'sleekminimal', name: 'Sleek', component: SleekMinimalTemplate, description: 'Minimalist centered design with timeline' },
  { id: 'minimalistpro', name: 'Ultra Minimal', component: MinimalistProTemplate, description: 'Ultra-clean professional' },
  { id: 'cleanline', name: 'Clean Lines', component: CleanLineTemplate, description: 'Minimalist with strong lines' },
  { id: 'minimalchic', name: 'Chic Minimal', component: MinimalChicTemplate, description: '✨ Ultra-minimal elegance' },
  { id: 'minimalart', name: 'Art Minimal', component: MinimalArtTemplate, description: '🖤 Artistic minimalism' },
  { id: 'cleanprofessional', name: 'Clean Pro', component: CleanProfessionalTemplate, description: 'Professional sidebar with serif fonts' },

  // Bold & Creative
  { id: 'creative', name: 'Creative Bold', component: CreativeTemplate, description: 'Bold and artistic layout' },
  { id: 'vibrantcreative', name: 'Vibrant', component: VibrantCreativeTemplate, description: 'Bold teal header design' },
  { id: 'bolddesign', name: 'Bold Impact', component: BoldDesignTemplate, description: 'High contrast bold typography' },
  { id: 'boldheader', name: 'Strong Header', component: BoldHeaderTemplate, description: 'Strong header impact' },
  { id: 'creativedots', name: 'Dotted Creative', component: CreativeDotsTemplate, description: 'Dotted creative style' },
  { id: 'creativestudio', name: 'Studio Creative', component: CreativeStudioTemplate, description: '🎨 Artistic professional' },
  { id: 'popart', name: 'Pop Art', component: PopArtTemplate, description: '💥 Bold pop art style' },
  { id: 'streetstyle', name: 'Street Style', component: StreetStyleTemplate, description: '🔥 Urban bold design' },

  // Colorful & Gradient
  { id: 'gradientheader', name: 'Gradient Header', component: GradientHeaderTemplate, description: 'Colorful gradient header' },
  { id: 'genzbold', name: 'Rainbow Gradient', component: GenZBoldTemplate, description: '🌈 Vibrant gradient style' },
  { id: 'twotone', name: 'Two Tone', component: TwoToneTemplate, description: 'Two-color professional' },
  { id: 'colorblock', name: 'Color Block', component: ColorBlockTemplate, description: 'Bold color block design' },
  { id: 'aestheticpastel', name: 'Pastel Dream', component: AestheticPastelTemplate, description: '💫 Soft pastel aesthetic' },
  { id: 'retrowave', name: 'Retro Wave', component: RetroWaveTemplate, description: '🌆 80s retro aesthetic' },

  // Dark & Neon
  { id: 'tech', name: 'Dark Tech', component: TechTemplate, description: 'Developer-focused dark theme' },
  { id: 'darksidebar', name: 'Dark Sidebar', component: DarkSidebarTemplate, description: 'Modern dark sidebar' },
  { id: 'neonvibes', name: 'Neon Vibes', component: NeonVibesTemplate, description: '⚡ Dark neon aesthetic' },
  { id: 'techstartup', name: 'Terminal', component: TechStartupTemplate, description: '💻 Developer terminal vibe' },
  { id: 'gamerpro', name: 'Gaming', component: GamerProTemplate, description: '🎮 Gaming aesthetic' },

  // Structured & Organized
  { id: 'boxedsections', name: 'Boxed', component: BoxedSectionsTemplate, description: 'Card-based layout' },
  { id: 'splitcolumn', name: 'Split Column', component: SplitColumnTemplate, description: 'Two-column split' },
  { id: 'accentborder', name: 'Accent Border', component: AccentBorderTemplate, description: 'Left accent border' },
  { id: 'simpleborder', name: 'Simple Border', component: SimpleBorderTemplate, description: 'Clean bordered design' },
  { id: 'timelinemodern', name: 'Timeline', component: TimelineModernTemplate, description: 'Visual timeline layout' },
  { id: 'portfoliofocus', name: 'Portfolio', component: PortfolioFocusTemplate, description: 'Project-focused layout' },

  // Neutral & Professional
  { id: 'neutraltone', name: 'Neutral', component: NeutralToneTemplate, description: 'Subtle neutral colors' },
  { id: 'professionalblue', name: 'Professional Blue', component: ProfessionalBlueTemplate, description: 'Classic blue theme' },
  { id: 'plainaccounting', name: 'Structured', component: PlainAccountingTemplate, description: 'Structured format' },
  { id: 'plainadmin', name: 'Standard', component: PlainAdminTemplate, description: 'Standard layout' },
  { id: 'plainbanking', name: 'Banking', component: PlainBankingTemplate, description: 'Simple banking format' },

  // Specialty Layouts
  { id: 'highlightedskills', name: 'Skills Focus', component: HighlightedSkillsTemplate, description: 'Skills-focused layout' },
  { id: 'compactexecutive', name: 'One Page', component: CompactExecutiveTemplate, description: 'Executive one-pager' },
  { id: 'simpleentry', name: 'Entry Level', component: SimpleEntryTemplate, description: 'Entry-level focused' },
  { id: 'freshgraduate', name: 'Graduate', component: FreshGraduateTemplate, description: 'Graduate-friendly' },
  { id: 'entrylevel', name: 'Starter', component: EntryLevelTemplate, description: 'Recent graduates' },

  // Industry-Adaptable (Renamed)
  { id: 'academic', name: 'Research', component: AcademicTemplate, description: 'Research and publications' },
  { id: 'academicresearch', name: 'Academic CV', component: AcademicResearchTemplate, description: 'Academic CV with publications' },
  { id: 'traditionallegal', name: 'Formal', component: TraditionalLegalTemplate, description: 'Formal resume format' },
  { id: 'medicalprofessional', name: 'Clinical', component: MedicalProfessionalTemplate, description: 'Clinical professional layout' },
  { id: 'healthcare', name: 'Healthcare', component: HealthcareTemplate, description: 'Healthcare format' },
  { id: 'legal', name: 'Legal', component: LegalTemplate, description: 'Legal format' },
  { id: 'plainlegal', name: 'Legal Plain', component: PlainLegalTemplate, description: 'Traditional legal' },
  { id: 'plainmedical', name: 'Medical Plain', component: PlainMedicalTemplate, description: 'Clean medical CV' },

  // Business & Corporate
  { id: 'sales', name: 'Sales', component: SalesTemplate, description: 'Sales and business' },
  { id: 'plainsales', name: 'Sales Plain', component: PlainSalesTemplate, description: 'Results oriented' },
  { id: 'marketing', name: 'Marketing', component: MarketingTemplate, description: 'Marketing and brand' },
  { id: 'finance', name: 'Finance', component: FinanceTemplate, description: 'Financial sector' },
  { id: 'consulting', name: 'Consulting', component: ConsultingTemplate, description: 'Management consulting' },
  { id: 'industrypro', name: 'Industry', component: IndustryProTemplate, description: 'Industry professional' },

  // Tech & Engineering
  { id: 'datascience', name: 'Data Science', component: DataScienceTemplate, description: 'Data scientists and analysts' },
  { id: 'cybersecurity', name: 'Cybersecurity', component: CybersecurityTemplate, description: 'Security professionals' },
  { id: 'engineering', name: 'Engineering', component: EngineeringTemplate, description: 'Engineering format' },
  { id: 'plainengineering', name: 'Engineering Plain', component: PlainEngineeringTemplate, description: 'Technical and precise' },
  { id: 'plainit', name: 'IT Plain', component: PlainITTemplate, description: 'Simple technical' },

  // Creative & Media
  { id: 'artistic', name: 'Artistic', component: ArtisticTemplate, description: 'Artists and creatives' },
  { id: 'media', name: 'Media', component: MediaTemplate, description: 'Creative media' },
  { id: 'architecture', name: 'Architecture', component: ArchitectureTemplate, description: 'Architects and designers' },
  { id: 'socialmediapro', name: 'Social Media', component: SocialMediaProTemplate, description: '📱 Social media style' },
  { id: 'moderninfluencer', name: 'Influencer', component: ModernInfluencerTemplate, description: '📸 Content creator' },

  // Work Style
  { id: 'freelancer', name: 'Freelancer', component: FreelancerTemplate, description: 'Independent contractors' },
  { id: 'remote', name: 'Remote', component: RemoteTemplate, description: 'Remote work' },
  { id: 'digitalnomad', name: 'Digital Nomad', component: DigitalNomadTemplate, description: '🌍 Remote worker' },
  { id: 'startup', name: 'Startup', component: StartupTemplate, description: 'Entrepreneurial' },
  { id: 'startuphustler', name: 'Hustler', component: StartupHustlerTemplate, description: '🚀 Entrepreneur vibe' },

  // Other Sectors
  { id: 'education', name: 'Education', component: EducationTemplate, description: 'Teachers and educators' },
  { id: 'plainteaching', name: 'Teaching Plain', component: PlainTeachingTemplate, description: 'Education focused' },
  { id: 'nonprofit', name: 'Non-Profit', component: NonProfitTemplate, description: 'Social impact' },
  { id: 'ecofriendly', name: 'Eco Friendly', component: EcoFriendlyTemplate, description: '🌱 Sustainability' },
  { id: 'retail', name: 'Retail', component: RetailTemplate, description: 'Retail and service' },
  { id: 'hospitality', name: 'Hospitality', component: HospitalityTemplate, description: 'Hotels and restaurants' },
  { id: 'manufacturing', name: 'Manufacturing', component: ManufacturingTemplate, description: 'Industrial' },
  { id: 'plainconstruction', name: 'Construction Plain', component: PlainConstructionTemplate, description: 'Bold and solid' },
  { id: 'plainlogistics', name: 'Logistics Plain', component: PlainLogisticsTemplate, description: 'Supply chain' },
  { id: 'government', name: 'Government', component: GovernmentTemplate, description: 'Public sector' },
  { id: 'plainhr', name: 'HR Plain', component: PlainHRTemplate, description: 'People-focused' },
  { id: 'science', name: 'Science', component: ScienceTemplate, description: 'Research scientists' },
  { id: 'sports', name: 'Sports', component: SportsTemplate, description: 'Athletic' },
  { id: 'veteran', name: 'Veteran', component: VeteranTemplate, description: 'Military veterans' },
  { id: 'international', name: 'International', component: InternationalTemplate, description: 'Global professionals' },
  { id: 'careerchange', name: 'Career Change', component: CareerChangeTemplate, description: 'Career transition' },
  { id: 'intern', name: 'Intern', component: InternTemplate, description: 'Students and interns' },
];

// --- HELPER FUNCTIONS FOR TWO-PAGE TEMPLATES ---
// Determine which templates should have auto-generated two-page versions
const shouldHaveTwoPageVersion = (templateId: string): boolean => {
  // Exclude templates from having two-page versions
  const excludedTemplates = [
    'professional',
    'executive',
  ];

  return !excludedTemplates.includes(templateId);
};

// Create a two-page wrapper for any template
const createTwoPageTemplate = (TemplateComponent: any, templateId: string) => {
  return (props: any) => {
    const { data, ...otherProps } = props;

    // Split content for two pages
    const firstPageExperience = data.experience?.slice(0, 2) || [];
    const secondPageExperience = data.experience?.slice(2) || [];
    const firstPageProjects = data.projects?.slice(0, 2) || [];
    const secondPageProjects = data.projects?.slice(2) || [];

    return (
      <div className="two-page-wrapper">
        {/* Page 1 */}
        <div style={{ pageBreakAfter: 'always' }} className="page-1">
          <TemplateComponent
            {...otherProps}
            data={{
              ...data,
              experience: firstPageExperience,
              projects: firstPageProjects,
            }}
          />
        </div>

        {/* Page 2 */}
        <div className="page-2">
          <TemplateComponent
            {...otherProps}
            data={{
              ...data,
              experience: secondPageExperience,
              projects: secondPageProjects,
              // Hide sections already shown on page 1
              personalInfo: {
                ...data.personalInfo,
                summary: '', // Don't repeat summary
              },
            }}
          />
        </div>
      </div>
    );
  };
};

// --- AUTO-GENERATE TWO-PAGE VERSIONS ---
// Automatically create two-page versions of all applicable templates
const twoPageTemplates = baseTemplates
  .filter(template => shouldHaveTwoPageVersion(template.id))
  .map(template => ({
    id: `${template.id}-2page`,
    name: `${template.name} (2-Page)`,
    component: createTwoPageTemplate(template.component, template.id),
    description: `${template.description} - Optimized for 2 pages`,
    isTwoPage: true,
  }));

// --- FINAL TEMPLATES ARRAY ---
// Combine base templates with auto-generated two-page versions
const templates = [
  ...baseTemplates,
  // Separator comment for two-page versions
  ...twoPageTemplates,
];

// --- INTERFACES ---
interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedIn?: string;
    portfolio?: string;
    summary?: string;
    jobTitle?: string;
  };
  experience: Array<any>;
  education: Array<any>;
  skills: Array<any>;
  projects?: Array<any>;
  certifications?: Array<any>;
  languages?: Array<any>;
  awards?: Array<any>;
  publications?: Array<any>;
  volunteer?: Array<any>;
}

interface ResumePreviewProps {
  data: ResumeData;
  onUpdate: (section: string, data: any) => void;
  onNext?: () => void;
  onPrevious?: () => void;
  isLastStep?: boolean;
  isFirstStep?: boolean;
  readOnly?: boolean;
  templateName?: string;
  resumeId?: string | null;
}

// Helper to filter out empty sections
const filterEmptySections = (data: ResumeData): ResumeData => {
  const isEmpty = (obj: any) => {
    if (!obj) return true;
    if (typeof obj !== 'object') return !obj;

    return Object.entries(obj).every(([key, value]) => {
      // Ignore internal keys and metadata
      if (['id', 'key', '_id', 'uuid', 'created_at', 'updated_at'].includes(key)) return true;

      if (value === null || value === undefined) return true;
      if (typeof value === 'string') return value.trim() === '';
      if (Array.isArray(value)) return value.length === 0;
      if (typeof value === 'boolean') return true; // Ignore booleans like 'current'
      return false;
    });
  };

  const cleanData = { ...data };

  // Filter arrays
  cleanData.experience = data.experience?.filter(item => !isEmpty(item)) || [];
  cleanData.education = data.education?.filter(item => !isEmpty(item)) || [];
  cleanData.projects = data.projects?.filter(item => !isEmpty(item)) || [];
  cleanData.certifications = data.certifications?.filter(item => !isEmpty(item)) || [];
  cleanData.languages = data.languages?.filter(item => !isEmpty(item)) || [];
  cleanData.awards = data.awards?.filter(item => !isEmpty(item)) || [];
  cleanData.publications = data.publications?.filter(item => !isEmpty(item)) || [];
  cleanData.volunteer = data.volunteer?.filter(item => !isEmpty(item)) || [];

  if (Array.isArray(data.skills)) {
    cleanData.skills = data.skills.filter(s => typeof s === 'string' && s.trim() !== '');
  }

  return cleanData;
};

// --- RESUME PREVIEW COMPONENT ---
const ResumePreview = ({ data, onUpdate, onNext, onPrevious, isLastStep, isFirstStep, readOnly = false, templateName, resumeId }: ResumePreviewProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState(templateName || 'plainaccounting');
  // isEditMode is now implicitly true for the builder
  const [currentTemplateIndex, setCurrentTemplateIndex] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [sections, setSections] = useState([
    { id: 'personalInfo', name: 'Personal Info', icon: '👤', enabled: true },
    { id: 'experience', name: 'Experience', icon: '💼', enabled: true },
    { id: 'education', name: 'Education', icon: '🎓', enabled: true },
    { id: 'skills', name: 'Skills', icon: '🛠️', enabled: true },
    { id: 'projects', name: 'Projects', icon: '📁', enabled: true },
    { id: 'certifications', name: 'Certifications', icon: '🏆', enabled: true },
    { id: 'languages', name: 'Languages', icon: '🌐', enabled: true },
    { id: 'awards', name: 'Awards', icon: '🏅', enabled: true },
    { id: 'publications', name: 'Publications', icon: '📚', enabled: true },
    { id: 'volunteer', name: 'Volunteer', icon: '🤝', enabled: true }
  ]);
  const [customization, setCustomization] = useState<any>(null);

  // Update selected template when prop changes, with validation
  React.useEffect(() => {
    if (templateName) {
      const exists = templates.some(t => t.id === templateName);
      if (exists) {
        setSelectedTemplate(templateName);
      } else {
        console.warn(`Template '${templateName}' not found, falling back to default.`);
        setSelectedTemplate('plainaccounting');
      }
    }
  }, [templateName]);

  // Smart Formatting State
  const [globalScale, setGlobalScale] = useState(1); // 1 = 100%
  const [lineSpacing, setLineSpacing] = useState(1.5); // Standard line height
  const [sectionSpacing, setSectionSpacing] = useState(1.5); // REM units

  const resumeData = data;

  // Create a cleaned version of data for preview rendering
  // Create a cleaned version of data for preview rendering
  const cleanedResumeData = useMemo(() => filterEmptySections(resumeData), [resumeData]);

  // Ref for pagination
  const resumeContentRef = React.useRef<HTMLDivElement>(null);

  // Apply pagination logic
  useResumePagination(resumeContentRef, cleanedResumeData, selectedTemplate, globalScale);

  const handleDownloadPDF = useCallback(async () => {
    try {
      await generatePDF();
    } catch (error) {
      console.error('PDF generation failed:', error);
    }
  }, []);

  const handleSaveProgress = useCallback(() => {
    try {
      const resumeState = {
        template: selectedTemplate,
        sections: sections,
        data: resumeData,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem('resumeProgress', JSON.stringify(resumeState));

      onUpdate('saveStatus', { success: true, message: 'Progress saved successfully!' });
    } catch (error) {
      console.error('Failed to save progress:', error);
      onUpdate('saveStatus', { success: false, message: 'Failed to save progress' });
    }
  }, [selectedTemplate, sections, resumeData, onUpdate]);

  // Adapter function to handle template onUpdate calls
  const handleTemplateUpdate = useCallback((section: string, field: string, value: any, index?: number) => {
    if (!onUpdate) return;

    // Clone the current data
    const updatedData = { ...resumeData };

    // Handle Add/Remove special cases
    if (field === '__ADD__') {
      const currentList = updatedData[section as keyof ResumeData] as any[] || [];
      onUpdate(section, [...currentList, value]);
      return;
    }

    if (field === '__REMOVE__') {
      if (index !== undefined) {
        const currentList = [...(updatedData[section as keyof ResumeData] as any[] || [])];
        currentList.splice(index, 1);
        onUpdate(section, currentList);
      }
      return;
    }

    if (section === 'personalInfo') {
      // Update personal info field
      updatedData.personalInfo = {
        ...updatedData.personalInfo,
        [field]: value
      };
      onUpdate('personalInfo', updatedData.personalInfo);
    } else if (section === 'skills') {
      // Skills are stored as array of strings
      // If value is a string (from textarea), split it. If it's already array (unlikely here but possible), use it.
      if (typeof value === 'string') {
        const skillsArray = value.split(',').map(s => s.trim()).filter(s => s.length > 0);
        onUpdate('skills', skillsArray);
      } else {
        onUpdate('skills', value);
      }
    } else if (section === 'experience' && index !== undefined) {
      // Update specific experience entry
      const updatedExperience = [...(updatedData.experience || [])];
      if (updatedExperience[index]) {
        updatedExperience[index] = {
          ...updatedExperience[index],
          [field]: value
        };
        onUpdate('experience', updatedExperience);
      }
    } else if (section === 'education' && index !== undefined) {
      // Update specific education entry
      const updatedEducation = [...(updatedData.education || [])];
      if (updatedEducation[index]) {
        updatedEducation[index] = {
          ...updatedEducation[index],
          [field]: value
        };
        onUpdate('education', updatedEducation);
      }
    } else if (section === 'projects' && index !== undefined) {
      // Update specific project entry
      const updatedProjects = [...(updatedData.projects || [])];
      if (updatedProjects[index]) {
        updatedProjects[index] = {
          ...updatedProjects[index],
          [field]: value
        };
        onUpdate('projects', updatedProjects);
      }
    } else if (section === 'certifications' && index !== undefined) {
      // Update specific certification entry
      const updatedCertifications = [...(updatedData.certifications || [])];
      if (updatedCertifications[index]) {
        updatedCertifications[index] = {
          ...updatedCertifications[index],
          [field]: value
        };
        onUpdate('certifications', updatedCertifications);
      }
    } else if (section === 'languages' && index !== undefined) {
      // Update specific language entry
      const updatedLanguages = [...(updatedData.languages || [])];
      if (updatedLanguages[index]) {
        updatedLanguages[index] = {
          ...updatedLanguages[index],
          [field]: value
        };
        onUpdate('languages', updatedLanguages);
      }
    } else if (section === 'awards' && index !== undefined) {
      // Update specific award entry
      const updatedAwards = [...(updatedData.awards || [])];
      if (updatedAwards[index]) {
        updatedAwards[index] = {
          ...updatedAwards[index],
          [field]: value
        };
        onUpdate('awards', updatedAwards);
      }
    } else if (section === 'publications' && index !== undefined) {
      // Update specific publication entry
      const updatedPublications = [...(updatedData.publications || [])];
      if (updatedPublications[index]) {
        updatedPublications[index] = {
          ...updatedPublications[index],
          [field]: value
        };
        onUpdate('publications', updatedPublications);
      }
    } else if (section === 'volunteer' && index !== undefined) {
      // Update specific volunteer entry
      const updatedVolunteer = [...(updatedData.volunteer || [])];
      if (updatedVolunteer[index]) {
        updatedVolunteer[index] = {
          ...updatedVolunteer[index],
          [field]: value
        };
        onUpdate('volunteer', updatedVolunteer);
      }
    }
  }, [resumeData, onUpdate]);

  const getCurrentTemplate = useCallback(() => {
    // Find template or fallback to plainaccounting
    const template = templates.find(t => t.id === selectedTemplate) || templates.find(t => t.id === 'plainaccounting');
    if (!template) return null;

    const TemplateComponent = template.component;
    return (
      <TemplateComponent
        data={cleanedResumeData}
        isPDFMode={true}
        isEditing={!readOnly} // Always editable unless readOnly
        onUpdate={handleTemplateUpdate}
        activeSection={activeSection}
      />
    );
  }, [selectedTemplate, cleanedResumeData, readOnly, handleTemplateUpdate, activeSection]);

  const handleTemplateChange = useCallback((templateId: string) => {
    setSelectedTemplate(templateId);
    const index = templates.findIndex(t => t.id === templateId);
    setCurrentTemplateIndex(index);
    onUpdate('template', templateId);
  }, [onUpdate]);

  const handleSectionClick = useCallback((sectionId: string) => {
    setActiveSection(activeSection === sectionId ? null : sectionId);
  }, [activeSection]);

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.setData('text/plain', index.toString());
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newSections = [...sections];
    const draggedSection = newSections[draggedIndex];

    newSections.splice(draggedIndex, 1);
    newSections.splice(index, 0, draggedSection);

    setSections(newSections);
    setDraggedIndex(index);

    onUpdate('sectionOrder', newSections.map(section => section.id));
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const [isCustomizationOpen, setIsCustomizationOpen] = useState(true);

  return (
    <EditorProvider>
      <div className={readOnly ? "flex flex-col w-full" : "h-screen bg-slate-50 flex flex-col overflow-hidden"}>
        {/* Main Content */}
        <div className={readOnly ? "flex flex-1 justify-center" : "flex flex-1 overflow-hidden"}>
          {/* Left Sidebar - Only show if not readOnly */}
          {!readOnly && (
            <div className="w-80 min-w-[320px] bg-white border-r border-slate-200 flex flex-col overflow-hidden shadow-sm z-10">
              <Tabs defaultValue="content" className="flex-1 flex flex-col h-full">
                <TabsList className="grid w-full grid-cols-3 px-4 py-3 bg-slate-50 border-b border-slate-200">
                  <TabsTrigger value="content" className="text-xs font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    <FileText className="w-3 h-3 mr-1" />
                    Content
                  </TabsTrigger>
                  <TabsTrigger value="design" className="text-xs font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    <Palette className="w-3 h-3 mr-1" />
                    Design
                  </TabsTrigger>
                  <TabsTrigger value="template" className="text-xs font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    <LayoutTemplate className="w-3 h-3 mr-1" />
                    Templates
                  </TabsTrigger>
                </TabsList>

                {/* Content Editor Tab */}
                <TabsContent value="content" className="flex-1 h-full overflow-hidden">
                  <div className="h-full p-4 overflow-y-auto">
                    <ContentEditor data={resumeData} onUpdate={handleTemplateUpdate} />
                  </div>
                </TabsContent>

                {/* Design Tab */}
                <TabsContent value="design" className="flex-1 h-full overflow-hidden">
                  <div className="h-full p-4 space-y-6 overflow-y-auto">

                    {/* Text Formatting Toolbar - Sticky Top */}
                    <div className="sticky top-0 z-10 bg-white pb-4 border-b border-slate-200 mb-4 -mx-4 px-4 pt-2">
                      <TextFormattingToolbar />
                    </div>



                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <p className="text-xs text-blue-800">
                        <strong>Tip:</strong> You can also click directly on text in the preview to edit it (if supported by template).
                      </p>
                    </div>

                    {/* Formatting Section */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-sm flex items-center gap-2 text-slate-900">
                          <Type className="w-4 h-4" /> Typography & Spacing
                        </h3>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 text-xs bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100"
                          onClick={() => {
                            setLineSpacing(1.15);
                            setGlobalScale(0.95);
                            if (onUpdate) {
                              onUpdate('saveStatus', { success: true, message: 'Applied compact formatting to fit one page!' });
                            }
                          }}
                          title="Automatically adjust spacing to fit on one page"
                        >
                          <Wand2 className="w-3 h-3 mr-1.5" />
                          One-Page Magic
                        </Button>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <Label className="text-slate-600">Zoom / Scale</Label>
                          <span className="text-slate-500">{Math.round(globalScale * 100)}%</span>
                        </div>
                        <Slider
                          value={[globalScale]}
                          min={0.5}
                          max={1.5}
                          step={0.05}
                          onValueChange={([val]) => setGlobalScale(val)}
                          className="py-2"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <Label className="text-slate-600">Line Spacing</Label>
                          <span className="text-slate-500">{lineSpacing}</span>
                        </div>
                        <Slider
                          value={[lineSpacing]}
                          min={1}
                          max={2.5}
                          step={0.1}
                          onValueChange={([val]) => setLineSpacing(val)}
                          className="py-2"
                        />
                      </div>
                    </div>

                  </div>
                </TabsContent>

                {/* Template Selection Tab */}
                <TabsContent value="template" className="flex-1 h-full overflow-hidden">
                  <div className="h-full p-4 overflow-y-auto">
                    <div className="grid grid-cols-2 gap-4">
                      {templates.map((template) => {
                        const isSelected = template.id === selectedTemplate;
                        return (
                          <div
                            key={template.id}
                            className={`cursor-pointer rounded-lg border-2 transition-all ${isSelected
                              ? 'border-blue-500 bg-blue-50 shadow-md'
                              : 'border-slate-200 hover:border-slate-300 hover:shadow-sm bg-white'
                              }`}
                            onClick={() => handleTemplateChange(template.id)}
                          >
                            <div className="p-3">
                              <div className="w-full aspect-[1/1.414] bg-white rounded-md mb-2 overflow-hidden relative shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                                <div className="scale-[0.15] origin-top-left w-[667%] h-[667%] pointer-events-none">
                                  <div className="max-w-4xl mx-auto bg-white resume-wrapper tight-spacing">
                                    <template.component
                                      data={resumeData}
                                      isPDFMode={true}
                                      isEditing={false}
                                    />
                                  </div>
                                </div>
                              </div>
                              <h4 className="font-medium text-sm text-center text-slate-800">{template.name}</h4>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </TabsContent>

              </Tabs>

              {/* Navigation Buttons - Fixed at Bottom */}
              <div className="p-4 border-t border-slate-200 bg-white">
                {(onNext || onPrevious) && (
                  <div className="flex gap-2">
                    <Button
                      onClick={onPrevious}
                      disabled={isFirstStep}
                      variant="outline"
                      size="sm"
                      className="flex-1 border-slate-200 text-slate-700 hover:bg-slate-50"
                    >
                      <ArrowLeft className="w-3 h-3 mr-1" />
                      Previous
                    </Button>
                    <Button
                      onClick={onNext}
                      disabled={isLastStep}
                      size="sm"
                      className="flex-1 bg-slate-900 hover:bg-slate-800 text-white"
                    >
                      Next
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Main Content - Resume Preview */}
          <div className={readOnly ? "w-full" : "flex-1 bg-slate-100 overflow-auto p-4"}>
            <div
              className={`bg-white shadow-2xl min-h-[297mm] resume-wrapper tight-spacing ${readOnly ? 'mx-auto' : 'w-[210mm] mx-auto p-8'}`}
              id="resume-content"
              ref={resumeContentRef}
              style={{
                zoom: globalScale, // Use zoom for effective scaling
                '--primary-color': customization?.primary_color,
                '--secondary-color': customization?.secondary_color,
                '--accent-color': customization?.accent_color,
                '--text-color': customization?.text_color,
                '--heading-font': customization?.heading_font,
                '--body-font': customization?.body_font,
                '--font-size': customization?.font_size === 'small' ? '0.875rem' : customization?.font_size === 'large' ? '1.125rem' : '1rem',
                '--line-height': customization?.spacing === 'compact' ? '1.2' : customization?.spacing === 'relaxed' ? '1.8' : '1.5',
              } as React.CSSProperties}
            >
              <style>{`
              #resume-content * {
                line-height: ${lineSpacing} !important;
              }
              /* Apply customization variables if present */
              ${customization ? `
                #resume-content {
                  font-family: var(--body-font, inherit);
                  color: var(--text-color, inherit);
                  font-size: var(--font-size, inherit);
                  line-height: var(--line-height, inherit);
                }
                #resume-content h1, #resume-content h2, #resume-content h3, #resume-content h4, #resume-content h5, #resume-content h6 {
                  font-family: var(--heading-font, inherit);
                  color: var(--primary-color, inherit);
                }
                #resume-content a {
                  color: var(--accent-color, inherit);
                }
                #resume-content svg {
                  color: var(--accent-color, inherit);
                }
                #resume-content ul li::marker {
                  color: var(--accent-color, inherit);
                }
              ` : ''}
            `}</style>
              {getCurrentTemplate()}
            </div>
          </div>
        </div>
      </div>
    </EditorProvider>
  );
};

export default ResumePreview;