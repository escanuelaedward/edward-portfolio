import type { EmploymentRecord } from '../lib/employment-types';

export const employmentRecords: readonly EmploymentRecord[] = [
  {
    id: 'crocs', employer: 'Crocs', role: 'Sales Associate', startYear: 2025, endYear: 2026, current: false, dateLabel: '2025 — March 2026', location: null, context: 'Customer-facing retail',
    summary: 'Welcomes and engages customers, recommends products around customer needs, explains promotions, and supports an organized sales floor.',
    responsibilities: ['Recommend products based on customer needs.', 'Explain promotions and appropriate additional products.', 'Maintain sales-floor organization and assist with stocking and merchandise presentation.'],
    capabilities: ['Customer Service', 'Sales', 'Product Communication', 'Upselling', 'Store Operations'], interaction: 'retail', sourceIds: ['sales-2026', 'technical-2026'],
  },
  {
    id: 'ups-store', employer: 'The UPS Store', role: 'Customer Service Associate', startYear: 2024, endYear: 2025, current: false, dateLabel: '2024 — 2025', location: null, context: 'Front-counter service operations',
    summary: 'Provided front-counter help for shipping, package drop-offs, printing, faxing, and other customer service requests in a fast-paced setting.',
    responsibilities: ['Handle shipping, package drop-off, printing, and faxing requests.', 'Help customers choose an appropriate available service.', 'Manage multiple customer requests while maintaining service quality.'],
    capabilities: ['Customer Assistance', 'Communication', 'Service Prioritization', 'Practical Troubleshooting', 'Multitasking'], interaction: 'service-queue', sourceIds: ['sales-2026', 'technical-2026', 'resume-2025'],
  },
  {
    id: 'jab-sa', employer: 'Jab-Sa Korean BBQ', role: 'Server', startYear: 2023, endYear: 2024, current: false, dateLabel: '2023 — 2024', location: null, context: 'Hospitality and guest service',
    summary: 'Delivered an interactive dining experience by cooking food tableside, engaging with guests, and balancing food, drink, and table requests.',
    responsibilities: ['Cook food tableside as part of the dining experience.', 'Manage food service, drink refills, and guest requests.', 'Balance service across multiple tables.'],
    capabilities: ['Guest Service', 'Communication', 'Prioritization', 'Teamwork', 'Hospitality'], interaction: 'hospitality', sourceIds: ['sales-2026'],
  },
  {
    id: 'cracker-barrel', employer: 'Cracker Barrel', role: 'Hostess / Retail Associate', startYear: 2021, endYear: 2023, current: false, dateLabel: '2021 — 2023', location: null, context: 'Restaurant hosting and retail floor',
    summary: 'Supported restaurant guest seating and retail customers while maintaining merchandise, displays, floor resets, and seasonal transitions.',
    responsibilities: ['Assist retail customers with merchandise, recommendations, and sales.', 'Support restaurant guest seating.', 'Stock merchandise and maintain displays.', 'Help execute floor resets and seasonal merchandise transitions.', 'Complete all four levels of Cracker Barrel employee training.'],
    capabilities: ['Customer Service', 'Retail Sales', 'Merchandising', 'Stocking', 'Guest Coordination'], interaction: 'floor-reset', sourceIds: ['sales-2026', 'resume-2025'],
  },
];

export const employmentRangeLabel = `${Math.min(...employmentRecords.map((record) => record.startYear))} → ${employmentRecords.some((record) => record.current) ? 'PRESENT' : Math.max(...employmentRecords.map((record) => record.endYear ?? record.startYear))}`;
