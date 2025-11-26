import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { IndianKanoonClient } from "@/lib/indiankanoon";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

async function getJudgments(query?: string) {
    // 1. Local Search
    const where = query ? {
        OR: [
            { title: { contains: query } },
            { summary: { contains: query } },
            { tags: { contains: query } }
        ]
    } : {};

    const localJudgments = await prisma.judgment.findMany({
        where,
        orderBy: { date: 'desc' },
    });

    // 2. External Search (Indian Kanoon)
    let externalJudgments: any[] = [];
    if (query) {
        const ikClient = new IndianKanoonClient();
        const ikResults = await ikClient.search(query);

        // Map IK results to our Judgment model structure for display
        externalJudgments = ikResults.map(doc => ({
            id: `ik-${doc.tid}`, // Prefix ID to avoid collision
            title: doc.title,
            court: doc.docsource || 'External Source',
            date: doc.publishdate ? new Date(doc.publishdate) : new Date(),
            outcome: 'View on IndianKanoon',
            tags: 'External, API',
            summary: doc.headline || 'No summary available.',
            isExternal: true // Flag to identify external results
        }));
    }

    // Merge results
    return [...localJudgments, ...externalJudgments];
}

export default async function JudgmentsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
    const { q } = await searchParams;
    const judgments = await getJudgments(q);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Judgments Archive</h1>
                <div className="flex items-center space-x-2">
                    <Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" /> Filters
                    </Button>
                </div>
            </div>

            <div className="flex items-center space-x-2 bg-white p-4 rounded-md border shadow-sm">
                <Search className="h-5 w-5 text-slate-400" />
                <form className="flex-1">
                    <Input
                        name="q"
                        placeholder="Search by title, keyword, or year..."
                        className="border-none shadow-none focus-visible:ring-0"
                        defaultValue={q}
                    />
                </form>
            </div>

            <div className="rounded-md border bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Case Title</TableHead>
                            <TableHead>Court</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Outcome</TableHead>
                            <TableHead>Tags</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {judgments.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                                    No judgments found. Try a different search.
                                </TableCell>
                            </TableRow>
                        ) : (
                            judgments.map((j) => (
                                <TableRow key={j.id}>
                                    <TableCell className="font-medium">
                                        {j.title}
                                        {/* @ts-ignore */}
                                        {j.isExternal && <Badge variant="secondary" className="ml-2 text-[10px]">External</Badge>}
                                    </TableCell>
                                    <TableCell>{j.court}</TableCell>
                                    <TableCell>{new Date(j.date).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={
                                            j.outcome.includes("Allowed") || j.outcome.includes("Acquitted") ? "text-green-600 border-green-200 bg-green-50" :
                                                j.outcome.includes("Dismissed") || j.outcome.includes("Conviction") ? "text-red-600 border-red-200 bg-red-50" :
                                                    "text-slate-600"
                                        }>
                                            {j.outcome}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="max-w-xs truncate text-xs text-slate-500">{j.tags}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" asChild>
                                            <Link href={`/judgments/${j.id}`}>Read</Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
