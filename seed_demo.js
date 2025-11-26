const demoJudgments = [
    {
        title: 'Shreya Singhal v. Union of India',
        summary: 'Supreme Court struck down Section 66A of the IT Act, which criminalized "offensive" messages online, as unconstitutional and a violation of free speech. A landmark case for cyber law and internet freedom.',
        court: 'Supreme Court',
        date: '2015-03-24',
        outcome: 'Section 66A Struck Down',
        tags: 'Cyber Law, Free Speech, IT Act, Internet, Constitution',
    },
    {
        title: 'State v. Ajmal Kasab (26/11 Mumbai Attacks)',
        summary: 'The Supreme Court upheld the death penalty for Ajmal Kasab, the lone surviving terrorist of the 26/11 Mumbai attacks, confirming his involvement in waging war against India.',
        court: 'Supreme Court',
        date: '2012-08-29',
        outcome: 'Death Penalty Upheld',
        tags: 'Terrorism, National Security, Waging War, Criminal Law, Mumbai Attacks',
    },
    {
        title: 'Syed Asifuddin v. State of Andhra Pradesh',
        summary: 'Andhra Pradesh High Court held that tampering with source code invokes Section 65 of the IT Act. This was one of the first cases to recognize digital assets as intellectual property punishable under the IT Act.',
        court: 'High Court',
        date: '2005-09-22',
        outcome: 'Conviction Upheld',
        tags: 'Cyber Crime, Source Code, Hacking, IT Act, Intellectual Property',
    },
    {
        title: 'Mohd. Afzal Guru v. State (Parliament Attack Case)',
        summary: 'Supreme Court confirmed the death sentence for Afzal Guru for his role in the 2001 Parliament attack, emphasizing that the "collective conscience of the society" was shocked.',
        court: 'Supreme Court',
        date: '2005-08-04',
        outcome: 'Death Sentence Confirmed',
        tags: 'Terrorism, Parliament Attack, Conspiracy, Capital Punishment',
    },
    {
        title: 'Google India Pvt. Ltd. v. Visaka Industries',
        summary: 'The Supreme Court ruled that intermediaries like Google can be held liable for defamatory content if they fail to act after receiving a complaint, clarifying the scope of "safe harbor" protection.',
        court: 'Supreme Court',
        date: '2019-12-10',
        outcome: 'Intermediary Liability',
        tags: 'Cyber Law, Defamation, Intermediary, Social Media, IT Act',
    },
    {
        title: 'Sanjay Kumar v. State of Haryana (Cyber Stalking)',
        summary: 'The court addressed the issue of cyber stalking and harassment of women online, laying down strict interpretations of the IT Act to protect victims of digital abuse.',
        court: 'High Court',
        date: '2013-01-15',
        outcome: 'Conviction for Stalking',
        tags: 'Cyber Crime, Women Safety, Stalking, Harassment, IT Act',
    },
    {
        title: 'State of Tamil Nadu v. Nalini (Rajiv Gandhi Assassination)',
        summary: 'A historic judgment confirming the death sentences of the conspirators in the assassination of former PM Rajiv Gandhi, dealing with complex issues of conspiracy and terrorism.',
        court: 'Supreme Court',
        date: '1999-05-11',
        outcome: 'Conviction Confirmed',
        tags: 'Terrorism, Assassination, Conspiracy, TADA, Criminal Law',
    },
    {
        title: 'Avnish Bajaj v. State (Baazee.com Case)',
        summary: 'A pivotal case regarding the liability of CEO/Directors of e-commerce platforms for obscene content listed by third parties. Led to amendments in the IT Act regarding intermediary liability.',
        court: 'High Court',
        date: '2008-05-29',
        outcome: 'Director Not Vicariously Liable',
        tags: 'Cyber Law, E-commerce, Obscenity, Corporate Liability, IT Act',
    }
];

async function seed() {
    console.log('Seeding Demo Data (Cyber & Terrorism)...');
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
    console.log('Demo Seeding completed.');
}

seed();
