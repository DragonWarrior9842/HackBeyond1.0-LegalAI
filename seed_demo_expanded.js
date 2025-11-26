const demoJudgments = [
    // Environment
    {
        title: 'M.C. Mehta v. Union of India (Oleum Gas Leak)',
        summary: 'Established the principle of "Absolute Liability" for hazardous industries. A cornerstone of environmental law in India.',
        court: 'Supreme Court',
        date: '1986-12-20',
        outcome: 'Absolute Liability Principle Established',
        tags: 'Environment, Pollution, Hazardous Industry, Tort Law',
    },
    {
        title: 'M.C. Mehta v. Union of India (Taj Trapezium Case)',
        summary: 'Supreme Court ordered the closure of industries near the Taj Mahal to protect the monument from pollution (acid rain).',
        court: 'Supreme Court',
        date: '1996-12-30',
        outcome: 'Protection of Taj Mahal',
        tags: 'Environment, Heritage, Pollution, Taj Mahal',
    },

    // Women's Rights
    {
        title: 'Vishaka v. State of Rajasthan',
        summary: 'Laid down the famous "Vishaka Guidelines" to prevent sexual harassment of women at workplaces, filling a legislative vacuum until the 2013 Act.',
        court: 'Supreme Court',
        date: '1997-08-13',
        outcome: 'Guidelines for Workplace Harassment',
        tags: 'Women Rights, Sexual Harassment, Workplace Safety, Human Rights',
    },
    {
        title: 'Shayara Bano v. Union of India (Triple Talaq)',
        summary: 'Declared the practice of instantaneous Triple Talaq (Talaq-e-Biddat) as unconstitutional and violative of Muslim women\'s fundamental rights.',
        court: 'Supreme Court',
        date: '2017-08-22',
        outcome: 'Triple Talaq Unconstitutional',
        tags: 'Women Rights, Personal Law, Constitution, Gender Justice',
    },

    // Constitution
    {
        title: 'Kesavananda Bharati v. State of Kerala',
        summary: 'The most famous case in Indian history. Established the "Basic Structure Doctrine", stating that Parliament cannot alter the basic features of the Constitution.',
        court: 'Supreme Court',
        date: '1973-04-24',
        outcome: 'Basic Structure Doctrine',
        tags: 'Constitution, Basic Structure, Parliament Power, Fundamental Rights',
    },
    {
        title: 'Maneka Gandhi v. Union of India',
        summary: 'Expanded the meaning of "Personal Liberty" under Article 21. Held that the right to travel abroad is a fundamental right.',
        court: 'Supreme Court',
        date: '1978-01-25',
        outcome: 'Right to Travel Abroad',
        tags: 'Constitution, Article 21, Personal Liberty, Passport Act',
    },

    // Corruption / Public Interest
    {
        title: 'Vineet Narain v. Union of India (Jain Hawala Case)',
        summary: 'Gave autonomy to the CBI and CVC to investigate corruption cases against high-ranking officials, establishing the principle of insulation from political pressure.',
        court: 'Supreme Court',
        date: '1997-12-18',
        outcome: 'CBI Autonomy',
        tags: 'Corruption, CBI, Public Interest, Governance',
    }
];

async function seed() {
    console.log('Seeding Expanded Demo Data (Environment, Women, Constitution)...');
    for (const judgment of demoJudgments) {
        try {
            const res = await fetch('http://localhost:3000/api/judgments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(judgment)
            });
            if (res.ok) {
                console.log(`Seeded: ${judgment.title}`);
            } else {
                console.error(`Failed to seed ${judgment.title}`);
            }
        } catch (e) {
            console.error(`Error seeding ${judgment.title}:`, e);
        }
    }
    console.log('Expanded Demo Seeding completed.');
}

seed();
