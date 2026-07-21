import logoImage from '@/components/logo-1.webp'
import isoCertificateImage from '@/components/iso.webp'
import msmeCertificateImage from '@/components/msme.webp'

export { isoCertificateImage, msmeCertificateImage }
export const companyLogo = logoImage

export const certificationBadges = [
  'ISO 9001:2015 Certified',
  'MSME Registered',
  'Quality Assured',
]

export const companyCertifications = [
  {
    id: 'iso-9001-2015',
    title: 'ISO 9001:2015 Certified',
    shortTitle: 'ISO 9001:2015',
    description:
      'Quality Management System certification reinforcing disciplined processes, traceable quality standards, and dependable customer satisfaction.',
    image: isoCertificateImage,
  },
  {
    id: 'msme-registered',
    title: 'MSME Registered',
    shortTitle: 'MSME Certificate',
    description:
      'Government-recognized MSME registration that reflects our established manufacturing operations and compliant business credentials.',
    image: msmeCertificateImage,
  },
] as const
