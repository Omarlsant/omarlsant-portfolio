import microsoftDp800Badge from '../../assets/images/microsoft-dp-800.webp';
import microsoftAiBadge from '../../assets/images/microsoft-ai.png';
import microsoftScBadge from '../../assets/images/microsoft-sc.png';
import googleCertBadge from '../../assets/images/google-sc.webp';
import pythonCertBadge from '../../assets/images/python-ess.png';
import { CertificationItem } from './types';

export const certificationsEn: CertificationItem[] = [
  {
    name: 'Microsoft Certified: SQL AI Developer Associate',
    issuer: 'Microsoft (DP-800)',
    date: 'November 2026',
    badgeUrl: microsoftDp800Badge,
  },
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
    name: 'Python Essentials 1',
    issuer: 'Cisco',
    badgeUrl: pythonCertBadge,
  },
];

export const certificationsEs: CertificationItem[] = [
  {
    name: 'Certificación de Microsoft: Desarrollador asociado de SQL AI',
    issuer: 'Microsoft (DP-800)',
    date: 'Noviembre 2026',
    badgeUrl: microsoftDp800Badge,
  },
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
    name: 'Python Essentials 1',
    issuer: 'Cisco',
    badgeUrl: pythonCertBadge,
  },
];
