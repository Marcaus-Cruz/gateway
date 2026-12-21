/** Site-wide facts. Every page reads names, links and copy from here. */

export const ROUTES = Object.freeze({
    home: '/',
    experience: '/experience',
    projects: '/projects',
    resume: '/resume',
    resumePdf: '/Marcaus_Cruz_Resume.pdf',
});

export const SECTION_IDS = Object.freeze({
    projects: 'projects',
    experience: 'experience',
    skills: 'skills',
    contact: 'contact',
});

export const SITE = Object.freeze({
    url: 'https://www.marcauscruz.com',
    name: 'Marcaus Cruz',
    title: 'Marcaus Cruz, Software Engineer',
    description:
        'Software engineer with nearly five years across frontend, AWS backends and systems integration. Sole engineer at Northwest Biofuel.',
    location: 'Vancouver, WA',
    email: 'marcauscruz@gmail.com',
});

export const SOCIAL_LINKS = Object.freeze({
    linkedin: Object.freeze({
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/marcaus-cruz/',
    }),
    github: Object.freeze({ label: 'GitHub', url: 'https://github.com/Marcaus-Cruz' }),
});

export const NAVIGATION_LINKS = Object.freeze([
    Object.freeze({ label: 'Projects', href: ROUTES.projects }),
    Object.freeze({ label: 'Experience', href: ROUTES.experience }),
    Object.freeze({ label: 'Skills', href: `${ROUTES.home}#${SECTION_IDS.skills}` }),
    Object.freeze({ label: 'Contact', href: `${ROUTES.home}#${SECTION_IDS.contact}` }),
]);

export const HOME_TEXT = Object.freeze({
    eyebrow: 'Systems Integration Engineer at Northwest Biofuel',
    summary:
        'Software engineer with nearly five years across frontend, AWS backends and systems integration.',
    currentRole:
        "Today I'm the only engineer at a field-services company: architecture, code and IT. I own Salesforce, MuleSoft and every integration from the first order to the final payment.",
    primaryAction: 'See projects',
    resumeAction: 'Download resume',
    portraitAlt: 'Marcaus Cruz in Paris, with the Eiffel Tower behind him',
    projectsHeading: 'Projects',
    projectsLink: 'All projects and apps →',
    experienceHeading: 'Experience',
    experienceLink: 'Full details →',
    skillsHeading: 'Skills',
    contactHeading: "Let's talk",
    contactText: 'Have a role or a project in mind? Email is the fastest way to reach me.',
    contactAction: 'Email me',
});

/** Numbers from the Northwest Biofuel role, shown under the hero. */
export const HIGHLIGHTS = Object.freeze([
    Object.freeze({ value: '250+', label: 'features shipped in five months' }),
    Object.freeze({ value: '14', label: 'repositories, one engineer' }),
    Object.freeze({ value: '3,000+', label: 'customer accounts in Salesforce' }),
    Object.freeze({ value: '77', label: 'inherited defects fixed' }),
]);
