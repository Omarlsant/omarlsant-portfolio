import microsoftDp800Badge from '../../assets/images/certifications/microsoft-dp-800.webp';
import microsoftAiBadge from '../../assets/images/certifications/microsoft-ai.png';
import microsoftScBadge from '../../assets/images/certifications/microsoft-sc.png';
import googleCertBadge from '../../assets/images/certifications/google-sc.webp';
import { CertificationItem } from './types';

export const certificationsEn: CertificationItem[] = [
  {
    name: 'AI-900: Azure AI Fundamentals',
    issuer: 'Microsoft',
    badgeUrl: microsoftAiBadge,
  },
  {
    name: 'SC-900: Security, Compliance and Identity Fundamentals',
    issuer: 'Microsoft',
    badgeUrl: microsoftScBadge,
  },
  {
    name: 'Cybersecurity of Google',
    issuer: 'Google (via Coursera)',
    badgeUrl: googleCertBadge,
  },
  {
    name: 'Microsoft Certified: SQL AI Developer Associate',
    issuer: 'Microsoft',
    date: 'Nov 2026',
    badgeUrl: microsoftDp800Badge,
  },
];

export const certificationsEs: CertificationItem[] = [
  {
    name: 'AI-900: Azure AI Fundamentals',
    issuer: 'Microsoft',
    badgeUrl: microsoftAiBadge,
  },
  {
    name: 'SC-900: Security, Compliance and Identity Fundamentals',
    issuer: 'Microsoft',
    badgeUrl: microsoftScBadge,
  },
  {
    name: 'Cybersecurity of Google',
    issuer: 'Google (vía Coursera)',
    badgeUrl: googleCertBadge,
  },
  {
    name: 'Microsoft Certified: SQL AI Developer Associate',
    issuer: 'Microsoft',
    date: 'Nov. 2026',
    badgeUrl: microsoftDp800Badge,
  },
];
