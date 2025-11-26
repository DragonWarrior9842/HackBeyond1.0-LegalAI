import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const cases = await prisma.case.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(cases);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch cases' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, description, type, status, hearingDate, tags } = body;

        const newCase = await prisma.case.create({
            data: {
                title,
                description,
                type,
                status: status || 'Pending',
                hearingDate: hearingDate ? new Date(hearingDate) : null,
                tags: tags || '',
            },
        });

        return NextResponse.json(newCase, { status: 201 });
    } catch (error) {
        console.error("Error creating case:", error);
        return NextResponse.json({ error: 'Failed to create case' }, { status: 500 });
    }
}
