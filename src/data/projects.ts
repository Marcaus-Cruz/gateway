import type { ImageMetadata } from 'astro';
import chickySandieReviewsScreenshot from '../assets/images/chicky-sandie-reviews.jpg';

/** How a project card draws its picture. Each kind has one renderer in ProjectVisual.astro. */
export const VISUAL_KINDS = Object.freeze({
    routeMap: 'route-map',
    statistic: 'statistic',
    icon: 'icon',
    screenshot: 'screenshot',
});

export const ICONS = Object.freeze({
    invoice: 'invoice',
    integrationHub: 'integration-hub',
});

export const PROJECT_CONTEXTS = Object.freeze({
    northwestBiofuel: 'Northwest Biofuel',
    sideProject: 'Side project',
});

type VisualKind = (typeof VISUAL_KINDS)[keyof typeof VISUAL_KINDS];
type IconName = (typeof ICONS)[keyof typeof ICONS];

export type ProjectVisual =
    | { kind: typeof VISUAL_KINDS.routeMap; label: string }
    | { kind: typeof VISUAL_KINDS.statistic; value: string; label: string }
    | { kind: typeof VISUAL_KINDS.icon; icon: IconName; label: string }
    | { kind: typeof VISUAL_KINDS.screenshot; image: ImageMetadata; label: string };

export interface ProjectLink {
    label: string;
    url: string;
}

export interface Project {
    slug: string;
    title: string;
    context: string;
    date: string;
    summary: string;
    details: readonly string[];
    stack: readonly string[];
    visual: ProjectVisual;
    links: readonly ProjectLink[];
    isFeatured: boolean;
}

function defineProject(
    project: Partial<Project> & Pick<Project, 'slug' | 'title' | 'summary' | 'visual'>
): Project {
    return Object.freeze({
        context: PROJECT_CONTEXTS.northwestBiofuel,
        date: '',
        details: Object.freeze([]),
        stack: Object.freeze([]),
        links: Object.freeze([]),
        isFeatured: false,
        ...project,
    });
}

export const PROJECTS: readonly Project[] = Object.freeze([
    defineProject({
        slug: 'profit-margin-routing-engine',
        title: 'Profit-Margin Routing Engine',
        date: 'December 2026',
        summary:
            'A routing engine built around profit margin: it plans routes for three dispatch accounts at once, from live Salesforce orders, to earn the most per route.',
        details: [
            'Costs every plan in dollars with pure functions, beside the plan the routing vendor would have made.',
            'Searches objectives you weight with sliders, under hard rules for drivers, trucks and stops.',
            'Sends the chosen plan to OptimoRoute in one click, with Undo.',
        ],
        stack: ['TypeScript', 'Node', 'Docker', 'Railway', 'Salesforce'],
        visual: {
            kind: VISUAL_KINDS.routeMap,
            label: 'Three delivery routes planned from one depot',
        },
        isFeatured: true,
    }),
    defineProject({
        slug: 'fog-report-automation',
        title: 'FOG Report Automation',
        date: 'August 2026',
        summary:
            "A bot that files each grease-trap pump-out report with the city's portal as soon as the work order is done.",
        details: ['Duplicate guards and a receipt written back to Salesforce for every attempt.'],
        stack: ['Node.js', 'Playwright', 'GitHub Actions'],
        visual: {
            kind: VISUAL_KINDS.statistic,
            value: '1,315',
            label: 'reports filed in three months',
        },
    }),
    defineProject({
        slug: 'customer-portal',
        title: 'Customer Portal',
        date: 'November 2026',
        summary:
            'Self-service for customers: invoices, autopay, visit photos, FOG reports and service requests.',
        details: ['A Customer Action Center puts every portal request and text on one staff page.'],
        stack: ['Experience Cloud', 'LWC', 'Apex', 'Stripe'],
        visual: { kind: VISUAL_KINDS.statistic, value: '1,807', label: 'accounts given logins' },
    }),
    defineProject({
        slug: 'invoice-action-center',
        title: 'Invoice Action Center',
        date: 'December 2026',
        summary: 'QuickBooks invoicing rebuilt inside Salesforce, so staff never switch apps.',
        details: [
            'Overdue view, credit freeze, and edit, send, remind or charge a saved card in one place.',
            'Invoices e-mail themselves; Stripe autopay retries a declined card on days 4, 8 and 12.',
        ],
        stack: ['LWC', 'Apex', 'MuleSoft', 'QuickBooks', 'Stripe'],
        visual: { kind: VISUAL_KINDS.icon, icon: ICONS.invoice, label: 'Invoice' },
    }),
    defineProject({
        slug: 'event-driven-integrations',
        title: 'Event-driven integrations',
        date: '2026',
        summary: 'Order-to-cash on MuleSoft, with every outside system behind one connection.',
        details: [
            'Samsara and HazTrack moved from hourly polling to event-driven writes.',
            "Scheduled jobs cut from 98 to 75 of Salesforce's 100-job cap.",
            'Daily health checks and a weekday audit of production changes.',
        ],
        stack: ['MuleSoft', 'DataWeave', 'Samsara', 'Twilio', 'Grafana'],
        visual: {
            kind: VISUAL_KINDS.icon,
            icon: ICONS.integrationHub,
            label: 'Systems connected through one hub',
        },
    }),
    defineProject({
        slug: 'chicky-sandie-reviews',
        title: 'Chicky Sandie Reviews',
        context: PROJECT_CONTEXTS.sideProject,
        date: '2026',
        summary:
            'My chicken sandwich review app, rebuilt for the web from the original Android version.',
        details: ['Photo galleries, saved drafts, and posting a finished review to Instagram.'],
        stack: ['Astro', 'Supabase', 'Vercel'],
        visual: {
            kind: VISUAL_KINDS.screenshot,
            image: chickySandieReviewsScreenshot,
            label: 'Chicky Sandie Reviews, new review screen',
        },
        links: [{ label: 'Open the web app ↗', url: 'https://csr-web.vercel.app/' }],
    }),
]);

export type { VisualKind };
