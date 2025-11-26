const landmarkJudgments = [
    {
        title: 'Kesavananda Bharati v. State of Kerala',
        summary: 'The Supreme Court outlined the "Basic Structure" doctrine of the Constitution. It held that while Parliament has wide powers to amend the Constitution, it cannot alter its basic features.',
        court: 'Supreme Court',
        date: '1973-04-24',
        outcome: 'Petition Dismissed (Doctrine Established)',
        tags: 'Constitutional Law, Basic Structure, Amendment, Fundamental Rights',
    },
    {
        title: 'Maneka Gandhi v. Union of India',
        summary: 'Expanded the meaning of "Personal Liberty" under Article 21. The court held that the procedure established by law must be fair, just, and reasonable, not fanciful or arbitrary.',
        court: 'Supreme Court',
        date: '1978-01-25',
        outcome: 'Petition Allowed',
        tags: 'Article 21, Personal Liberty, Fundamental Rights, Passport Act',
    },
    {
        title: 'Shah Bano Case (Mohd. Ahmed Khan v. Shah Bano Begum)',
        summary: 'A landmark judgment regarding the maintenance of a divorced Muslim woman. The SC held that Section 125 of the CrPC applies to all citizens irrespective of religion.',
        court: 'Supreme Court',
        date: '1985-04-23',
        outcome: 'Maintenance Granted',
        tags: 'Family Law, Maintenance, Section 125 CrPC, Secularism',
    },
    {
        title: 'Vishaka v. State of Rajasthan',
        summary: 'Laid down guidelines to prevent sexual harassment at the workplace (Vishaka Guidelines) until legislation was enacted.',
        court: 'Supreme Court',
        date: '1997-08-13',
        outcome: 'Guidelines Issued',
        tags: 'Women Rights, Workplace Safety, Sexual Harassment, Human Rights',
    },
    {
        title: 'Justice K.S. Puttaswamy (Retd.) v. Union of India',
        summary: 'Declared the Right to Privacy as a fundamental right under Article 21 of the Constitution.',
        court: 'Supreme Court',
        date: '2017-08-24',
        outcome: 'Right to Privacy Upheld',
        tags: 'Privacy, Aadhar, Fundamental Rights, Article 21, Constitutional Law',
    },
    {
        title: 'Navtej Singh Johar v. Union of India',
        summary: 'Decriminalized consensual homosexual acts by reading down Section 377 of the IPC.',
        court: 'Supreme Court',
        date: '2018-09-06',
        outcome: 'Section 377 Read Down',
        tags: 'LGBTQ Rights, Section 377, Equality, Article 14, Human Rights',
    },
    {
        title: 'Ayodhya Dispute (M. Siddiq v. Mahant Suresh Das)',
        summary: 'Settled the decades-old dispute over the land in Ayodhya, paving the way for the construction of the Ram Mandir while allotting alternative land for a mosque.',
        court: 'Supreme Court',
        date: '2019-11-09',
        outcome: 'Land Awarded to Deity',
        tags: 'Property Dispute, Religion, Title Suit, Ayodhya',
    },
    {
        title: 'Indra Sawhney v. Union of India',
        summary: 'Upheld the implementation of the Mandal Commission report (27% OBC reservation) but capped total reservation at 50% and excluded the "creamy layer".',
        court: 'Supreme Court',
        date: '1992-11-16',
        outcome: 'Reservation Upheld with Conditions',
        tags: 'Reservation, Mandal Commission, Equality, Constitutional Law',
    },
    {
        title: 'Golaknath v. State of Punjab',
        summary: 'Ruled that Parliament could not curtail any of the Fundamental Rights in the Constitution.',
        court: 'Supreme Court',
        date: '1967-02-27',
        outcome: 'Fundamental Rights Supreme',
        tags: 'Constitutional Law, Amendment Power, Fundamental Rights',
    },
    {
        title: 'A.K. Gopalan v. State of Madras',
        summary: 'Early interpretation of Article 21, holding that "procedure established by law" meant any law enacted by the state, a view later overturned in Maneka Gandhi.',
        court: 'Supreme Court',
        date: '1950-05-19',
        outcome: 'Detention Upheld',
        tags: 'Preventive Detention, Article 21, Early Constitution',
    }
];

async function seed() {
    console.log('Starting seed...');
    for (const judgment of landmarkJudgments) {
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
