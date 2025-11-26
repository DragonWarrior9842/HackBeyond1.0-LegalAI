import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const judgments = [
        {
            title: 'State vs. Kumar',
            summary: 'The Supreme Court held that in cases of theft involving intellectual property, the intent to permanently deprive must be proven beyond reasonable doubt. Lack of physical taking does not negate theft if digital assets are copied.',
            court: 'Supreme Court',
            date: new Date('2019-05-15'),
            outcome: 'Conviction Upheld',
            tags: 'Theft, IP, Intellectual Property, Digital Assets, Criminal',
        },
        {
            title: 'Mehta vs. Housing Society',
            summary: 'High Court ruled that housing societies cannot arbitrarily increase maintenance charges without a general body resolution. Transparency in accounts is mandatory.',
            court: 'High Court',
            date: new Date('2021-08-20'),
            outcome: 'Petition Allowed',
            tags: 'Civil, Housing, Maintenance, Society, Property',
        },
        {
            title: 'TechSol vs. Ex-Employees',
            summary: 'The court enforced the non-compete clause but limited its duration to 1 year, stating that indefinite restriction on trade is void.',
            court: 'High Court',
            date: new Date('2020-02-10'),
            outcome: 'Partial Relief',
            tags: 'Corporate, Employment, Non-Compete, Contract, Civil',
        },
        {
            title: 'City Municipal vs. Builders Assoc',
            summary: 'Supreme Court clarified that environmental clearance is a prerequisite for construction projects exceeding 20,000 sq. meters.',
            court: 'Supreme Court',
            date: new Date('2018-11-05'),
            outcome: 'Stay Order Vacated',
            tags: 'Environmental, Construction, Real Estate, Civil, Public Interest',
        },
        {
            title: 'State vs. Singh (Fraud Case)',
            summary: 'In a case of financial fraud, the court emphasized that the burden of proof lies with the prosecution to establish the money trail.',
            court: 'High Court',
            date: new Date('2022-04-12'),
            outcome: 'Acquitted',
            tags: 'Criminal, Fraud, Financial, Money Laundering, Evidence',
        },
    ]

    for (const judgment of judgments) {
        await prisma.judgment.create({
            data: judgment,
        })
    }

    console.log('Seeding completed.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
