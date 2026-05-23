const DEFAULT_META = {
    title: 'ResearchXplore | OpenThink Publishing Platform',
    description:
        'ResearchXplore by OpenThink is a publishing platform for manuscript submission, editorial workflows, author guidance, and open-access publication support.'
};

const ROUTE_META = [
    {
        match: '#/submit-paper',
        title: 'Submit Your Paper | ResearchXplore',
        description:
            'Upload your manuscript, author details, and submission files through the ResearchXplore submission flow.'
    },
    {
        match: '#/about-us',
        title: 'About Us | ResearchXplore',
        description:
            'Learn about ResearchXplore, OpenThink, and the publishing vision behind the platform.'
    },
    {
        match: '#/how-works',
        title: 'How It Works | ResearchXplore',
        description:
            'See how papers move through ResearchXplore from submission and screening to editorial review and online publication.'
    },
    {
        match: '#/author-guidelines',
        title: 'Author Guidelines | ResearchXplore',
        description:
            'Read the author guidelines for preparing and submitting manuscripts to ResearchXplore.'
    },
    {
        match: '#/author-responsibilities',
        title: 'Author Responsibilities & Code of Conduct | ResearchXplore',
        description:
            'Understand authorship standards, ethical responsibilities, and conduct expectations on ResearchXplore.'
    },
    {
        match: '#/submission-guidelines',
        title: 'Submission & Formatting Guide | ResearchXplore',
        description:
            'Follow ResearchXplore formatting, structure, and submission requirements before uploading your manuscript.'
    },
    {
        match: '#/copyright-and-licensing',
        title: 'Copyright, Licensing, and Open Access Rights | ResearchXplore',
        description:
            'Review copyright ownership, licensing terms, and open-access rights for ResearchXplore publications.'
    },
    {
        match: '#/pricing',
        title: 'Pricing | ResearchXplore',
        description:
            'Explore ResearchXplore publishing plans, pricing, and what is included in the submission workflow.'
    },
    {
        match: '#/terms-and-conditions',
        title: 'Terms and Conditions | ResearchXplore',
        description:
            'Read the terms and conditions governing use of the ResearchXplore platform and services.'
    },
    {
        match: '#/contact',
        title: 'Contact | ResearchXplore',
        description:
            'Reach ResearchXplore for editorial guidance, submission support, and publishing questions.'
    },
    {
        match: '#/cookie-policy',
        title: 'Cookie Policy | ResearchXplore',
        description:
            'Learn how ResearchXplore uses cookies and similar technologies across the platform.'
    },
    {
        match: '#/privacy-policy',
        title: 'Privacy Policy | ResearchXplore',
        description:
            'Review how ResearchXplore collects, uses, and manages personal and submission-related information.'
    },
    {
        match: '#/policies',
        title: 'Editorial and Ethics Policies | ResearchXplore',
        description:
            'Explore the editorial, ethics, and publication integrity policies followed by ResearchXplore.'
    }
];

const ensureMeta = (selector, attributes) => {
    let element = document.head.querySelector(selector);

    if (!element) {
        element = document.createElement('meta');
        document.head.appendChild(element);
    }

    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });

    return element;
};

const ensureLink = (selector, attributes) => {
    let element = document.head.querySelector(selector);

    if (!element) {
        element = document.createElement('link');
        document.head.appendChild(element);
    }

    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });

    return element;
};

const resolveRouteMeta = (hash) => ROUTE_META.find((item) => hash.startsWith(item.match)) || DEFAULT_META;

export const applySiteMetadata = (hash = '#/') => {
    const routeMeta = resolveRouteMeta(hash);
    const title = routeMeta.title || DEFAULT_META.title;
    const description = routeMeta.description || DEFAULT_META.description;
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname}${hash || '#/'}`;
    const imageUrl = `${origin}/logo.png`;

    document.title = title;
    document.documentElement.lang = 'en';

    ensureMeta('meta[name="description"]', { name: 'description', content: description });
    ensureMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    ensureMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    ensureMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    ensureMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl });
    ensureMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    ensureMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    ensureMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl });
    ensureLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });

    let jsonLd = document.head.querySelector('script[data-seo="organization"]');
    const organizationSchema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'ResearchXplore',
        alternateName: 'OpenThink ResearchXplore',
        url: origin,
        logo: imageUrl
    };

    if (!jsonLd) {
        jsonLd = document.createElement('script');
        jsonLd.type = 'application/ld+json';
        jsonLd.dataset.seo = 'organization';
        document.head.appendChild(jsonLd);
    }

    jsonLd.textContent = JSON.stringify(organizationSchema);
};
