import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AddCaseDialog } from "@/components/AddCaseDialog";
import { prisma } from "@/lib/prisma";

// Force dynamic rendering to fetch latest data
export const dynamic = 'force-dynamic';

async function getCases() {
    const cases = await prisma.case.findMany({
        orderBy: { createdAt: 'desc' },
    });
    return cases;
}

export default async function CasesPage() {
    const cases = await getCases();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Cases</h1>
                <AddCaseDialog />
            </div>

            <div className="rounded-md border bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Case Title</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Filing Date</TableHead>
                            <TableHead>Next Hearing</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cases.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                                    No cases found. Add one to get started.
                                </TableCell>
                            </TableRow>
                        ) : (
                            cases.map((c) => (
                                <TableRow key={c.id}>
                                    <TableCell className="font-medium">{c.title}</TableCell>
                                    <TableCell>{c.type}</TableCell>
                                    <TableCell>
                                        <Badge variant={c.status === "Pending" ? "secondary" : "default"}>
                                            {c.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{new Date(c.filingDate).toLocaleDateString()}</TableCell>
                                    <TableCell>{c.hearingDate ? new Date(c.hearingDate).toLocaleDateString() : 'N/A'}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" asChild>
                                            <Link href={`/cases/${c.id}`}>View</Link>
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
