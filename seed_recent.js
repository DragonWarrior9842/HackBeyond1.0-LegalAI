const recentJudgments = [
    {
        title: 'Association for Democratic Reforms v. Union of India (Electoral Bonds Case)',
        summary: 'A 5-judge bench unanimously struck down the Electoral Bonds Scheme as unconstitutional, holding that it violated the Right to Information under Article 19(1)(a). The court ordered the SBI to disclose details of all bonds purchased and encashed.',
        court: 'Supreme Court',
        date: '2024-02-15',
        outcome: 'Scheme Struck Down',
        tags: 'Constitutional Law, Electoral Bonds, Right to Information, Transparency, Political Funding',
    },
    {
        title: 'In Re: Demolition of Properties (Bulldozer Justice Case)',
        summary: 'The Supreme Court strongly condemned the practice of demolishing homes of accused persons as a punitive measure ("Bulldozer Justice"). It held that such actions violate the rule of law and due process, stating that demolition cannot be a punishment for crime.',
        court: 'Supreme Court',
        date: '2024-11-13',
        outcome: 'Practice Condemned',
        tags: 'Rule of Law, Human Rights, Demolition, Due Process, Constitutional Rights',
    },
    {
        title: 'Sita Soren v. Union of India',
        summary: 'A 7-judge bench overruled the 1998 PV Narasimha Rao judgment, holding that MPs and MLAs do not enjoy immunity from prosecution for taking bribes to vote or speak in the legislature.',
        court: 'Supreme Court',
        date: '2024-03-04',
        outcome: 'Immunity Denied',
        tags: 'Parliamentary Privilege, Corruption, Bribery, Constitutional Law',
    }
];

async function seed() {
    console.log('Seeding recent 2024 judgments...');
    for (const judgment of recentJudgments) {
        try {
            const res = await fetch('http://localhost:3000/api/judgments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(judgment)
            });
            const data = await res.json();
            if (res.ok) {
                console.log(`Seeded: ${judgment.title}`);
            } else {
                console.error(`Failed to seed ${judgment.title}:`, data);
            }
        } catch (e) {
            console.error(`Error seeding ${judgment.title}:`, e);
        }
    }
    console.log('Seeding completed.');
}

seed();
