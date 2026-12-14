/**
 * CERTIFICATES
 * ------------------------------------------------------------------
 * Add a new certificate by copying one object below.
 *
 *   name     certificate title
 *   issuer   issuing organization
 *   date     issue date as text, e.g. 'March 2025' (null = "Date to be added")
 *   image    image path inside /public, e.g. 'images/certificates/bnsp.jpg'
 *            (4:3 landscape works best; null = placeholder)
 *   url      optional verification / credential link (null = none)
 *
 * "View Certificate" opens the image in a lightbox, or the url if there is no image.
 */
export const certificates = [
  {
    id: 'nvidia-fundamentals-of-deep-learning',
    name: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA',
    date: 'November 18, 2026',
    image: 'images/certificates/nvidia-fundamentals-of-deep-learning.jpg',
    url: null,
  },
  {
    id: 'bnsp-junior-technical-support',
    name: 'Junior Technical Support',
    issuer: 'BNSP (Badan Nasional Sertifikasi Profesi)',
    date: 'April 29, 2024',
    image: 'images/certificates/bnsp-junior-technical-support.jpg',
    url: null,
  },
];
