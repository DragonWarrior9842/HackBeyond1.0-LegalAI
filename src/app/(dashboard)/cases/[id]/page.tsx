import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, BookOpen, Scale } from "lucide-react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

async function getCase(id: string) {
    const caseItem = await prisma.case.findUnique({
        where: { id },
    });
    return caseItem;
}

async function getAnalysis(caseItem: any) {
    // Call the internal API logic or just run it here directly.
    // Since we are server-side, we can call the logic directly or fetch the API.
    // For simplicity, let's fetch the API we just made to test it.
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/analyze`, {
            method: 'POST',
            body: JSON.stringify({
                caseId: caseItem.id,
                description: caseItem.description,
                tags: caseItem.tags
            })
        });
        if (!res.ok) return { matches: [] };
        return res.json();
    } catch (e) {
        return { matches: [] };
    }
}

export default async function CaseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const caseData = await getCase(id);

    if (!caseData) {
        return <div>Case not found</div>;
    }

    const analysis = await getAnalysis(caseData);

    return (
        <div className="space-y-6">
            <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/cases">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">{caseData.title}</h1>
                <Badge>{caseData.status}</Badge>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Case Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h3 className="font-semibold text-sm text-slate-500">Description</h3>
                            <p className="mt-1">{caseData.description}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h3 className="font-semibold text-sm text-slate-500">Type</h3>
                                <p>{caseData.type}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm text-slate-500">Filing Date</h3>
                                <p>{new Date(caseData.filingDate).toLocaleDateString()}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm text-slate-500">Next Hearing</h3>
                                <p>{caseData.hearingDate ? new Date(caseData.hearingDate).toLocaleDateString() : 'N/A'}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm text-slate-500">Tags</h3>
                                <p>{caseData.tags}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-amber-200 bg-amber-50/50">
                    <CardHeader>
                        <div className="flex items-center space-x-2">
                            <Scale className="h-5 w-5 text-amber-600" />
                            <CardTitle className="text-amber-900">AI Legal Analysis</CardTitle>
                        </div>
                        <CardDescription>
                            Matching judgments and insights based on case details.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {analysis.matches && analysis.matches.length > 0 ? (
                            analysis.matches.map((match: any) => (
                                <div key={match.id} className="rounded-md bg-white p-4 shadow-sm border border-amber-100">
                                    <h4 className="font-semibold text-amber-800 flex items-center">
                                        <BookOpen className="h-4 w-4 mr-2" />
                                        {match.title}
                                    </h4>
                                    <p className="text-sm mt-2 text-slate-700">
                                        <strong>{match.court} ({new Date(match.date).getFullYear()})</strong>
                                    </p>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Outcome: {match.outcome}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Summary: {match.summary}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-slate-600">No similar precedents found yet.</p>
                        )}

                        <div className="pt-2">
                            <h4 className="font-semibold text-sm text-slate-700">Suggested Strategy</h4>
                            <p className="text-sm text-slate-600 mt-1">
                                Based on the matched cases, focus on the specific points of law highlighted in the outcomes above.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
