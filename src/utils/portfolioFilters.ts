import type { PortfolioCategory, PortfolioProject } from '../data/cvData';

export interface ContactInquiryInput {
  clientName: string;
  clientEmail: string;
  subject: string;
  projectDetails: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactInquiryInput, string>>;
}

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  category: PortfolioCategory,
  searchQuery: string = '',
): PortfolioProject[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.category,
      project.projectType,
      project.description,
      project.creativeObjective,
      ...project.toolsUsed,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function validateContactInquiry(input: ContactInquiryInput): ValidationResult {
  const errors: Partial<Record<keyof ContactInquiryInput, string>> = {};

  if (!input.clientName.trim() || input.clientName.trim().length < 2) {
    errors.clientName = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.clientEmail.trim() || !emailPattern.test(input.clientEmail.trim())) {
    errors.clientEmail = 'Please enter a valid email address.';
  }

  if (!input.subject.trim() || input.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief project subject (at least 3 characters).';
  }

  if (!input.projectDetails.trim() || input.projectDetails.trim().length < 10) {
    errors.projectDetails = 'Please share your project details (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatInquiryBrief(input: ContactInquiryInput): string {
  const lines = [
    'PROJECT INQUIRY — TARIQUE ANAN',
    '------------------------------------------------',
    `Name: ${input.clientName.trim()}`,
    `Email: ${input.clientEmail.trim()}`,
    `Subject: ${input.subject.trim()}`,
    '',
    'Project Details:',
    input.projectDetails.trim(),
  ];
  return lines.join('\n');
}
