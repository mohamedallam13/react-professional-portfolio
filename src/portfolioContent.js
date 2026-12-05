import cairoConfessions from './images/projects/cc.jpg';
import widely from './images/projects/widely.jpg';
import afi from './images/projects/afi.jpg';
import afiErp from './images/projects/afi-erp.jpg';
import afiErpThumbnail from './images/projects/afi-erp-thumbnail.jpg';
import kroo from './images/projects/kroo.jpg';
import instapay from './images/projects/instapay.jpg';
import sheetsManagement from './images/projects/sheets-management.jpg';
import openai from './images/tech/openai.png';
import gemini from './images/tech/gemini-color.png';
import claude from './images/tech/claude-color.png';
import codex from './images/tech/codex.png';
import mcp from './images/tech/mcp.png';
import javascript from './images/js.png';
import typescript from './images/tech/typescript.svg';
import python from './images/tech/python.svg';
import react from './images/react.png';
import node from './images/nodejs.png';
import gas from './images/gas.png';
import gcp from './images/gcp.png';
import supabase from './images/tech/supabase.svg';
import cloudflare from './images/tech/cloudflare.svg';
import hellofresh from './images/employers/hellofresh.png';
import auto1 from './images/employers/auto1.png';
import internsValley from './images/employers/interns.png';
import ibVogt from './images/employers/ibvogt.svg';
import solarizEgypt from './images/employers/solariz.png';
import kisun from './images/employers/kisun.png';
import microEnergy from './images/employers/microenergy.png';

export const aiTools = [
  { name: 'OpenAI API', logo: openai, use: 'Editorial audits' },
  { name: 'Gemini', logo: gemini, use: 'Media workflows and Gemini CLI' },
  { name: 'Claude Code', logo: claude, use: 'Repository-aware development' },
  { name: 'Codex', logo: codex, use: 'Implementation and testing' },
  { name: 'MCP', logo: mcp, use: 'Giving agents access to real tools' },
];

export const technologies = [
  { name: 'JavaScript', logo: javascript },
  { name: 'TypeScript', logo: typescript },
  { name: 'Python', logo: python },
  { name: 'React', logo: react },
  { name: 'Node.js', logo: node },
  { name: 'Google Apps Script', logo: gas },
  { name: 'Google Cloud', logo: gcp },
  { name: 'Supabase', logo: supabase },
  { name: 'Cloudflare', logo: cloudflare },
];

export const projects = [
  {
    name: 'Cairo Confessions',
    category: 'AI projects',
    kind: 'AI-powered publishing',
    image: cairoConfessions,
    alt: 'Cairo Confessions homepage against the Cairo skyline',
    imageLabel: 'Public submission app',
    description: 'From an anonymous submission to a published story. AI audits entries and helps select posts for Facebook. Gemini helps turn high-performing posts into branded Instagram carousels.',
    details: 'Submissions land in a database and go through an OpenAI editorial audit. Google Apps Script schedules eligible Facebook posts through Meta Graph API. High-performing posts become Instagram carousels using Gemini and a Cloud Run renderer.',
    tags: ['OpenAI', 'Gemini', 'Cloud Run', 'Meta Graph API'],
    url: 'https://app.cairoconfessions.com/',
  },
  {
    name: 'Widely',
    category: 'AI projects',
    kind: 'Agent tools',
    image: widely,
    alt: 'Widely homepage displaying link-in-bio profiles and its MCP features',
    imageLabel: 'Live product',
    description: 'A link-in-bio product you can update from an AI agent. Change your links, feature a launch, or switch themes with a prompt.',
    details: 'I built a REST API and a 10-tool MCP server that expose profile, theme, and link management to agents and scripts. The web product runs on React, Supabase, and Cloudflare.',
    tags: ['MCP', 'React', 'Supabase', 'Cloudflare'],
    url: 'https://widely.app/',
  },
  {
    name: 'Advanced Food Industries',
    category: 'Business systems',
    kind: 'Corporate website and manufacturing ERP',
    previewViews: [
      {
        label: 'Corporate website',
        image: afi,
        alt: 'AFI corporate website showing the manufacturer’s brands and product photography',
        imageLabel: 'Bilingual corporate website',
      },
      {
        label: 'ERP system',
        image: afiErpThumbnail,
        fullImage: afiErp,
        alt: 'AFI logo and Arabic order header above the sample order information',
        imageLabel: 'Order entry module shown with sample data',
      },
    ],
    description: 'Built a bilingual corporate website and a custom manufacturing ERP covering sales orders, procurement, CRM, recipe costing, and equipment maintenance.',
    details: 'I built Google Apps Script web apps on a shared Google Sheets data layer. Teams use an order inbox and Kanban dashboard to track work, a costing tool to calculate recipe costs from raw-material prices, and a machinery register to log maintenance. The public site presents AFI’s brands, factory, and laboratory services in English and Arabic.',
    tags: ['ERP', 'Google Apps Script', 'Google Sheets', 'JavaScript'],
    url: 'https://advancedfoodeg.com/',
    linkLabel: 'Visit the AFI website',
  },
  {
    name: 'KROO Admin Ops',
    category: 'Business systems',
    kind: 'Coworking operations',
    image: kroo,
    alt: 'KROO Admin Ops Today dashboard with occupancy, check-ins, billing, and rooms',
    imageLabel: 'Admin Ops dashboard with fictional sample data',
    description: 'The operations dashboard for running a coworking branch, from QR check-ins and bookings to billing, expenses, and café sales.',
    details: 'The Today dashboard brings occupancy, room activity, and outstanding charges into one view. Staff also use Admin Ops for member records, invoices, rentals, reports, and access management.',
    tags: ['Vue', 'JavaScript', 'Cloudflare Pages', 'Operations software'],
    url: kroo,
    linkLabel: 'View dashboard screenshot',
  },
  {
    name: 'InstaPay Receipt Parser',
    category: 'AI projects',
    kind: 'Document AI',
    image: instapay,
    alt: 'Illustrative receipt beside an example JSON API response',
    imageLabel: 'Illustrative API example with fictional receipt data',
    description: 'Turns a screenshot of a payment receipt into structured JSON for downstream workflows.',
    details: 'A Google Cloud Function uses Document AI for OCR, then returns amounts, references, timestamps, and confidence scores. It also reads image metadata to help resolve the transaction timestamp.',
    tags: ['Document AI', 'Google Cloud Functions', 'OCR', 'JSON'],
    url: 'https://github.com/mohamedallam13/instapay-receipt-parser',
    linkLabel: 'View source code',
  },
  {
    name: 'Google Apps Script Libraries',
    category: 'Developer tools',
    kind: 'Reusable JavaScript libraries',
    image: sheetsManagement,
    alt: 'Advanced Sheets Manager example showing an Orders sheet and the Apps Script code that reads it',
    imageLabel: 'Advanced Sheets Manager (ASM) with sample data',
    description: 'I built a collection of reusable Google Apps Script libraries. Advanced Sheets Manager (ASM) simplifies batch updates and turns Google Sheets rows into JavaScript objects.',
    details: 'ASM provides a consistent API for reading, creating, and updating spreadsheet tables. TabularDB builds on it with typed schemas, relational queries, and automatic archiving. The collection also includes libraries for Drive-backed storage and API integrations.',
    tags: ['Google Apps Script', 'Google Sheets API', 'Google Drive', 'JavaScript'],
    url: 'https://github.com/mohamedallam13/TabularDB',
    linkLabel: 'View TabularDB source',
  },
];

export const background = [
  {
    title: 'Multidisciplinary engineering',
    description: 'I started in mechanical engineering and moved into solar, battery storage, and software. I’ve used Python to design battery systems and built automation for identity, publishing, and business operations.',
  },
  {
    title: 'Team leadership',
    description: 'I’ve led projects from requirements through rollout, worked across IT and business teams, and mentored an engineer through building and taking ownership of a production tool.',
  },
  {
    title: 'Entrepreneurship',
    description: 'I build and run ventures as well as software. At KROO, that means building tools for the people running the space. With Widely, it means turning an idea into a product people can use.',
  },
];

export const employers = [
  {
    field: 'Software and operations',
    companies: [
      { name: 'HelloFresh', logo: hellofresh },
      { name: 'AUTO1', logo: auto1 },
      { name: 'InternsValley', logo: internsValley },
    ],
  },
  {
    field: 'Mechanical and energy engineering',
    companies: [
      { name: 'ib vogt', logo: ibVogt },
      { name: 'SolarizEgypt', logo: solarizEgypt },
      { name: 'Kisun Solar', logo: kisun },
      { name: 'MicroEnergy International', logo: microEnergy },
    ],
  },
];
