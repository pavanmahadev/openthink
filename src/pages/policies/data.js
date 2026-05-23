export const policyHighlights = [
    'COPE-aligned ethics framework',
    'Double-blind peer review',
    'CrossMark-linked corrections'
];

export const policyFacts = [
    { label: 'Editorial pledge', value: 'Integrity of the scientific record comes first' },
    { label: 'Review design', value: 'Minimum two expert reviewers, often three' },
    { label: 'First editorial pass', value: 'Initial triage targeted within 7 days' }
];

export const integritySignals = [
    {
        title: 'Data Fabrication',
        tag: 'Zero tolerance',
        body: 'Invented datasets, unsupported results, or fictional observations trigger immediate rejection and may lead to retraction if discovered after publication.'
    },
    {
        title: 'Falsification',
        tag: 'Methods must remain true',
        body: 'Manipulating materials, workflows, images, or analytical outputs in a misleading way is treated as a serious breach of research integrity.'
    },
    {
        title: 'Plagiarism',
        tag: 'Credit is mandatory',
        body: 'Using another researcher’s words, ideas, data, or structure without clear attribution is prohibited and screened before peer review progresses.'
    }
];

export const reviewStages = [
    {
        step: '01',
        title: 'Initial Triage',
        detail: 'The Editor-in-Chief checks scope, presentation quality, and baseline suitability within 7 days.'
    },
    {
        step: '02',
        title: 'Expert Evaluation',
        detail: 'Each manuscript moves to at least two independent specialists, with a third reviewer added when the subject or conclusions demand extra scrutiny.'
    },
    {
        step: '03',
        title: 'Decision Framing',
        detail: 'Reviewer feedback is synthesized into a clear editorial decision and communicated with revision priorities where needed.'
    }
];

export const decisionCards = [
    {
        title: 'Accept',
        note: 'Rare',
        body: 'The manuscript is publishable without substantive changes.'
    },
    {
        title: 'Minor Revision',
        note: 'Precision pass',
        body: 'Small technical, editorial, or language adjustments are required before final approval.'
    },
    {
        title: 'Major Revision',
        note: 'Second-round likely',
        body: 'Meaningful structural, analytical, or data-related revisions are needed and usually return to review.'
    },
    {
        title: 'Reject',
        note: 'Threshold not met',
        body: 'The submission does not meet expectations for novelty, rigor, clarity, or ethical reliability.'
    }
];

export const governanceCards = [
    {
        title: 'Conflict of Interest',
        body: 'Authors, editors, and reviewers must disclose any financial, professional, or personal relationships that could influence judgment.'
    },
    {
        title: 'Confidentiality',
        body: 'Editors and reviewers must protect manuscript contents and may not use unpublished findings for personal or professional advantage.'
    }
];

export const correctionTracks = [
    {
        label: 'Erratum',
        description: 'Used when the journal is responsible for the published error.'
    },
    {
        label: 'Corrigendum',
        description: 'Used when authors identify and correct their own published error.'
    },
    {
        label: 'Retraction',
        description: 'Used when a fundamental flaw or confirmed misconduct compromises the work.'
    }
];
