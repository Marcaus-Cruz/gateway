/** One entry per employer. Each employer gets its own page at /experience/<slug>. */

export interface Role {
    title: string;
    dates: string;
    summary: string;
    highlights: readonly string[];
}

export interface Employer {
    slug: string;
    name: string;
    location: string;
    dates: string;
    shortDates: string;
    tagline: string;
    stack: readonly string[];
    roles: readonly Role[];
}

function defineRole(role: Role): Role {
    return Object.freeze({ ...role, highlights: Object.freeze([...role.highlights]) });
}

function defineEmployer(employer: Employer): Employer {
    return Object.freeze({
        ...employer,
        stack: Object.freeze([...employer.stack]),
        roles: Object.freeze(employer.roles.map(defineRole)),
    });
}

export const EXPERIENCE_TEXT = Object.freeze({
    heading: 'Experience',
    intro: 'Nearly five years across frontend, AWS backends and systems integration. Each role has its own link you can share.',
    rolesLabel: 'Employers',
    projectsLink: 'See the projects',
    resumeLink: 'Download full resume',
    nextPrefix: 'Next:',
});

export const EMPLOYERS: readonly Employer[] = Object.freeze([
    defineEmployer({
        slug: 'northwest-biofuel',
        name: 'Northwest Biofuel',
        location: 'Portland, OR',
        dates: 'July 2026 – present',
        shortDates: '2026 – now',
        tagline: "The company's only engineer: architect, developer and IT, all in one.",
        stack: [
            'Salesforce',
            'Apex',
            'LWC',
            'MuleSoft',
            'DataWeave',
            'QuickBooks',
            'Stripe',
            'Twilio',
            'OptimoRoute',
            'Samsara',
            'Grafana',
        ],
        roles: [
            {
                title: 'Systems Integration Engineer',
                dates: 'Jul 2026 – now',
                summary:
                    'Sole engineer and IT lead: Salesforce, MuleSoft, QuickBooks, OptimoRoute, Samsara, and 20+ Claude Code agent skills.',
                highlights: [
                    'Lead developer owning every integration across Salesforce, MuleSoft, QuickBooks, OptimoRoute and Samsara.',
                    'Shipped 250+ features across 14 repositories in five months.',
                    'Built order-to-cash on MuleSoft (Mule 4, DataWeave): invoices that send themselves, Stripe autopay, Twilio texts.',
                    'Moved Samsara and HazTrack into MuleSoft, replacing hourly polling with event-driven writes.',
                    'Set up Grafana log conventions, daily integration health checks and a weekday production change audit.',
                    'Wrote 20+ Claude Code agent skills and scheduled audit agents; every change ships through diff review.',
                ],
            },
            {
                title: 'Salesforce Developer and IT Administrator',
                dates: 'Jul 2026 – now',
                summary: 'Production Salesforce org and company IT.',
                highlights: [
                    'Develop and run the production org (3,000+ accounts, 32,000+ work orders) in Apex, Flows and LWC.',
                    'Cut scheduled Apex jobs from 98 to 75 of a 100-job cap by grouping jobs and replacing polling with events.',
                    'Re-engineered inherited Apex and Flow automation: removed abandoned classes and fixed 77 defects.',
                    'Built one-click DocuSign agreements and a web booking flow that creates Leads with Google Ads attribution.',
                    'Built one driver proof-of-delivery form across three OptimoRoute accounts, and a live Leaflet asset map.',
                    'Run company IT: Google Workspace, Salesforce users, Jira, phone lines and new-hire setup in seven systems.',
                ],
            },
        ],
    }),
    defineEmployer({
        slug: 'exponential-entertainment',
        name: 'Exponential Entertainment',
        location: 'Seattle, WA (remote)',
        dates: 'May 2022 – September 2025',
        shortDates: '2022 – 2025',
        tagline: 'Promotional games for major studios, cable TV game rooms and party games.',
        stack: ['JavaScript', 'TypeScript', 'Vue', 'Node.js', 'AWS', 'Webpack'],
        roles: [
            {
                title: 'Software Engineer II',
                dates: 'Jun 2023 – Sep 2025',
                summary:
                    'Lead frontend on promo games for MAX, Paramount and FOX; 20 game engines with millions of plays.',
                highlights: [
                    'Lead Frontend Engineer on promotional products for MAX, Paramount and FOX across 40+ contracts.',
                    'Built 20 custom JavaScript game engines for HollywoodPlayer, driving millions of playthroughs.',
                    'Managed production AWS database systems, protecting the quality, integrity and security of user data.',
                    'Modernized Node and JavaScript architecture and builds through root-cause debugging and daily code reviews.',
                ],
            },
            {
                title: 'Software Engineer I',
                dates: 'May 2022 – Jun 2023',
                summary:
                    'AWS backends, cable TV game rooms, image-recognition search, Vue components for Clipology (190,000+ players).',
                highlights: [
                    'Maintained scalable AWS backend systems that work across browsers, phones and set-top boxes.',
                    'Shipped monthly Game Room updates (Webpack, Google and Amazon services) on Comcast, Contour and Verizon.',
                    'Created an AI image-recognition search tool (AWS Rekognition) over terabytes of product assets.',
                    'Engineered Vue components in TypeScript for Clipology, supporting growth to 190,000+ player accounts.',
                ],
            },
        ],
    }),
    defineEmployer({
        slug: 'western-washington-university',
        name: 'Western Washington University',
        location: 'Bellingham, WA',
        dates: 'October 2020 – December 2021',
        shortDates: '2020 – 2021',
        tagline: 'Computer Science Department, while finishing my B.S. in Computer Science.',
        stack: ['JavaScript', 'Node', 'Express', 'D3', 'Python'],
        roles: [
            {
                title: 'Junior Frontend Engineer',
                dates: 'Jan 2021 – Dec 2021',
                summary:
                    'Led the frontend of the CAAML tool, charting machine-learning output in D3.',
                highlights: [
                    'Led the frontend of the CAAML web tool, visualizing machine-learning output on classroom activity in D3 so instructors could plan class time.',
                ],
            },
            {
                title: 'Research Assistant',
                dates: 'Oct 2020 – Dec 2021',
                summary: 'Simulated and benchmarked hardware security models in Python.',
                highlights: [
                    'Built Python models simulating physical unclonable functions (PUFs) and benchmarked them with machine learning, tracked in Weights & Biases.',
                ],
            },
        ],
    }),
]);

export function experiencePath(employer: Employer): string {
    return `/experience/${employer.slug}`;
}
