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
    gameController: 'game-controller',
    leaderboard: 'leaderboard',
    globe: 'globe',
});

/** Which list a project belongs to on /projects. */
export const PROJECT_CATEGORIES = Object.freeze({
    work: 'work',
    app: 'app',
    website: 'website',
});

export const PROJECT_CATEGORY_HEADINGS = Object.freeze({
    [PROJECT_CATEGORIES.work]: 'Work at Northwest Biofuel',
    [PROJECT_CATEGORIES.app]: 'Apps you can try',
    [PROJECT_CATEGORIES.website]: 'Websites I manage',
});

/** Where each live app is served. Fruit Force is proxied under this site; the others have subdomains. */
export const APP_URLS = Object.freeze({
    fruitForce: '/fruit-force/',
    chickySandieReviews: 'https://chicky.marcauscruz.com',
    familiaTrackilia: 'https://familia.marcauscruz.com',
    northwestBiofuel: 'https://www.nwbiofuel.com',
    northwestBiofuelPortal: 'https://portal.nwbiofuel.com',
    joansCones: 'https://joanscones.com',
    elementEnterprise: 'https://elemententerprise.com',
});

export const PROJECT_CONTEXTS = Object.freeze({
    northwestBiofuel: 'Northwest Biofuel',
    sideProject: 'Side project',
    managedWebsite: 'Website I manage',
});

type VisualKind = (typeof VISUAL_KINDS)[keyof typeof VISUAL_KINDS];
type ProjectCategory = (typeof PROJECT_CATEGORIES)[keyof typeof PROJECT_CATEGORIES];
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
    category: ProjectCategory;
    isFeatured: boolean;
    showsOnHome: boolean;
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
        category: PROJECT_CATEGORIES.work,
        isFeatured: false,
        showsOnHome: true,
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
        links: [{ label: 'Open the app ↗', url: APP_URLS.chickySandieReviews }],
        category: PROJECT_CATEGORIES.app,
    }),
    defineProject({
        slug: 'familia-trackilia',
        title: 'familia Trackilia',
        context: PROJECT_CONTEXTS.sideProject,
        date: 'December 2026',
        summary:
            'Family challenges: everyone logs a daily score, like steps or minutes read, and climbs a shared leaderboard.',
        details: [
            'Google sign-in, invite links, challenge chat and an evening reminder by push notification.',
            'Built for phones first, with bottom sheets and tabs, and a two-column layout on desktop.',
        ],
        stack: ['Vue', 'TypeScript', 'Vercel Functions', 'Postgres'],
        visual: { kind: VISUAL_KINDS.icon, icon: ICONS.leaderboard, label: 'Leaderboard' },
        links: [{ label: 'Open the app ↗', url: APP_URLS.familiaTrackilia }],
        category: PROJECT_CATEGORIES.app,
        showsOnHome: false,
    }),
    defineProject({
        slug: 'fruit-force',
        title: 'Fruit Force',
        context: PROJECT_CONTEXTS.sideProject,
        date: 'December 2026',
        summary:
            'A tower-defense game for the browser, built in Phaser. Plays on desktop, or on a phone held sideways.',
        stack: ['Phaser', 'Vite'],
        visual: { kind: VISUAL_KINDS.icon, icon: ICONS.gameController, label: 'Game controller' },
        links: [{ label: 'Play it here →', url: APP_URLS.fruitForce }],
        category: PROJECT_CATEGORIES.app,
        showsOnHome: false,
    }),
    defineProject({
        slug: 'northwest-biofuel-website',
        title: 'nwbiofuel.com',
        context: PROJECT_CONTEXTS.managedWebsite,
        date: '2026',
        summary:
            'The company website, with service pages and a booking form that turns every request into a Salesforce Lead carrying its Google Ads click.',
        stack: ['JavaScript', 'Salesforce', 'Google Ads', 'GA4'],
        visual: { kind: VISUAL_KINDS.icon, icon: ICONS.globe, label: 'Website' },
        links: [{ label: 'Visit nwbiofuel.com ↗', url: APP_URLS.northwestBiofuel }],
        category: PROJECT_CATEGORIES.website,
        showsOnHome: false,
    }),
    defineProject({
        slug: 'northwest-biofuel-portal',
        title: 'portal.nwbiofuel.com',
        context: PROJECT_CONTEXTS.managedWebsite,
        date: '2026',
        summary:
            'The customer portal: invoices, autopay, visit photos, FOG reports and service requests for 1,807 accounts.',
        stack: ['Experience Cloud', 'LWC', 'Stripe'],
        visual: { kind: VISUAL_KINDS.icon, icon: ICONS.globe, label: 'Website' },
        links: [{ label: 'Visit the portal ↗', url: APP_URLS.northwestBiofuelPortal }],
        category: PROJECT_CATEGORIES.website,
        showsOnHome: false,
    }),
    defineProject({
        slug: 'joans-cones',
        title: "Joan's Cones",
        context: PROJECT_CONTEXTS.managedWebsite,
        date: 'Ongoing',
        summary: "The website for Joan's Cones, including the event booking form.",
        stack: ['Square Online'],
        visual: { kind: VISUAL_KINDS.icon, icon: ICONS.globe, label: 'Website' },
        links: [{ label: 'Visit joanscones.com ↗', url: APP_URLS.joansCones }],
        category: PROJECT_CATEGORIES.website,
        showsOnHome: false,
    }),
    defineProject({
        slug: 'element-enterprise',
        title: 'Element Enterprise',
        context: PROJECT_CONTEXTS.managedWebsite,
        date: 'Ongoing',
        summary:
            'The website for Element Enterprise Heating & Air Conditioning, a family-owned HVAC company in Kalispell, Montana.',
        stack: ['WordPress'],
        visual: { kind: VISUAL_KINDS.icon, icon: ICONS.globe, label: 'Website' },
        links: [{ label: 'Visit elemententerprise.com ↗', url: APP_URLS.elementEnterprise }],
        category: PROJECT_CATEGORIES.website,
        showsOnHome: false,
    }),
]);

export const HOME_PROJECTS = Object.freeze(PROJECTS.filter((project) => project.showsOnHome));

export const PROJECTS_BY_CATEGORY = Object.freeze(
    Object.values(PROJECT_CATEGORIES).map((category) =>
        Object.freeze({
            category,
            heading: PROJECT_CATEGORY_HEADINGS[category],
            projects: Object.freeze(PROJECTS.filter((project) => project.category === category)),
        })
    )
);

export type { ProjectCategory, VisualKind };
