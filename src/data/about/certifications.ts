import googleCertBadge from '../../assets/images/google-sc.webp';
import microsoftScBadge from '../../assets/images/microsoft-sc.png';
import microsoftAiBadge from '../../assets/images/microsoft-ai.png';
import pythonCertBadge from '../../assets/images/python-ess.png';
import { CertificationItem } from './types';

const baseCertifications: CertificationItem[] = [
  { name: 'Cybersecurity of Google', issuer: 'Google (via Coursera)', badgeUrl: googleCertBadge },
  { name: 'SC-900: Security, Compliance and Identity Fundamentals', issuer: 'Microsoft', badgeUrl: microsoftScBadge },
  { name: 'AI-900: Azure AI Fundamentals', issuer: 'Microsoft', badgeUrl: microsoftAiBadge },
  { name: 'Python Essentials 1', issuer: 'Cisco', badgeUrl: pythonCertBadge },
];

export const certificationsEn: CertificationItem[] = [...baseCertifications];
export const certificationsEs: CertificationItem[] = [...baseCertifications];
