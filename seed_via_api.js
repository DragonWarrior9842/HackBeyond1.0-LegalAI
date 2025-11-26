const judgments = [
    {
        title: 'State vs. Kumar',
        summary: 'The Supreme Court held that in cases of theft involving intellectual property, the intent to permanently deprive must be proven beyond reasonable doubt. Lack of physical taking does not negate theft if digital assets are copied.',
        court: 'Supreme Court',
        date: '2019-05-15',
        outcome: 'Conviction Upheld',
        tags: 'Theft, IP, Intellectual Property, Digital Assets, Criminal',
    },
    {
        title: 'Mehta vs. Housing Society',
        summary: 'High Court ruled that housing societies cannot arbitrarily increase maintenance charges without a general body resolution. Transparency in accounts is mandatory.',
        court: 'High Court',
        date: '2021-08-20',
        outcome: 'Petition Allowed',
        tags: 'Civil, Housing, Maintenance, Society, Property',
    },
    {
        title: 'TechSol vs. Ex-Employees',
        summary: 'The court enforced the non-compete clause but limited its duration to 1 year, stating that indefinite restriction on trade is void.',
        court: 'High Court',
        date: '2020-02-10',
        outcome: 'Partial Relief',
        tags: 'Corporate, Employment, Non-Compete, Contract, Civil',
    },
];

async function seed() {
    try {
        const res = await fetch('http://localhost:3000/api/judgments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(judgments)
        });
        const data = await res.json();
        console.log('Seeding result:', data);
    } catch (e) {
        console.error('Seeding failed:', e);
    }
}

seed();
