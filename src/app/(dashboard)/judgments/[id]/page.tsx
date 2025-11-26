import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Gavel, Tag } from "lucide-react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

async function getJudgment(id: string) {
    const judgment = await prisma.judgment.findUnique({
        where: { id },
    });
    return judgment;
}

export default async function JudgmentDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const judgment = await getJudgment(id);

    if (!judgment) {
        return <div>Judgment not found</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/judgments">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">{judgment.title}</h1>
                    <div className="flex items-center text-slate-500 text-sm mt-1 space-x-4">
                        <span className="flex items-center"><Gavel className="h-3 w-3 mr-1" /> {judgment.court}</span>
                        <span className="flex items-center"><Calendar className="h-3 w-3 mr-1" /> {new Date(judgment.date).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Judgment Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="leading-relaxed text-slate-700">
                            {judgment.summary}
                        </p>
                        <div className="mt-8 pt-8 border-t">
                            <h3 className="font-semibold mb-2">Full Judgment Text</h3>
                            <div className="bg-slate-50 p-4 rounded-md text-sm text-slate-600 h-64 overflow-y-auto italic">
                                (Full text of the judgment would be displayed here. For this prototype, we are showing the summary above.)
                                <br /><br />
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Case Info</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h3 className="font-semibold text-sm text-slate-500">Outcome</h3>
                            <Badge variant="outline" className="mt-1 text-base">
                                {judgment.outcome}
                            </Badge>
                        </div>
                        <div>
                            <h3 className="font-semibold text-sm text-slate-500 flex items-center">
                                <Tag className="h-3 w-3 mr-1" /> Keywords
                            </h3>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {judgment.tags.split(',').map((tag) => (
                                    <Badge key={tag} variant="secondary" className="text-xs">
                                        {tag.trim()}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
