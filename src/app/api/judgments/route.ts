import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const judgments = await prisma.judgment.findMany({
            orderBy: { date: 'desc' },
        });
        return NextResponse.json(judgments);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch judgments' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        // Allow bulk creation or single creation
        if (Array.isArray(body)) {
            // SQLite createMany is supported in recent Prisma versions but let's be safe
            // and map explicitly to avoid 'unknown field' errors if the input has extras.
            const dataToInsert = body.map((j: any) => ({
                title: j.title,
                summary: j.summary,
                court: j.court,
                date: new Date(j.date),
                outcome: j.outcome,
                tags: j.tags
            }));

            // SQLite createMany might have issues in some envs, using transaction/allSettled
            const results = await prisma.$transaction(
                dataToInsert.map((data: any) => prisma.judgment.create({ data }))
            );
            return NextResponse.json({ count: results.length }, { status: 201 });
        } else {
            const { title, summary, court, date, outcome, tags } = body;
            const judgment = await prisma.judgment.create({
                data: {
                    title,
                    summary,
                    court,
                    date: new Date(date),
                    outcome,
                    tags,
                },
            });
            return NextResponse.json(judgment, { status: 201 });
        }
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to create judgment' }, { status: 500 });
    }
}
