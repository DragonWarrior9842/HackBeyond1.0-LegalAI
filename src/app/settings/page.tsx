"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";

export default function SettingsPage() {
    const [loading, setLoading] = useState(false);
    const [settings, setSettings] = useState({ indianKanoonToken: '', openAIKey: '' });

    // Load settings on mount
    useEffect(() => {
        fetch('/api/settings')
            .then(res => res.json())
            .then(data => setSettings(data))
            .catch(console.error);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await fetch('/api/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings)
            });
            alert("Settings saved!");
        } catch (e) {
            alert("Failed to save settings");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSettings(prev => ({ ...prev, [e.target.id]: e.target.value }));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Settings</h1>

            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>External Data Sources</CardTitle>
                        <CardDescription>
                            Connect to third-party legal APIs to fetch real-time judgments and case status.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="indianKanoonToken">Indian Kanoon API Token</Label>
                                <Input
                                    id="indianKanoonToken"
                                    placeholder="Enter your API token"
                                    type="password"
                                    value={settings.indianKanoonToken}
                                    onChange={handleChange}
                                />
                                <p className="text-xs text-slate-500">
                                    Required to fetch full judgment texts from IndianKanoon.org.
                                </p>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="openAIKey">OpenAI API Key</Label>
                                <Input
                                    id="openAIKey"
                                    placeholder="sk-..."
                                    type="password"
                                    value={settings.openAIKey}
                                    onChange={handleChange}
                                />
                                <p className="text-xs text-slate-500">
                                    Used for advanced semantic analysis and case matching.
                                </p>
                            </div>

                            <div className="pt-4">
                                <Button type="submit" disabled={loading}>
                                    {loading ? "Saving..." : <><Save className="mr-2 h-4 w-4" /> Save Configuration</>}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Application Preferences</CardTitle>
                        <CardDescription>
                            Customize your experience.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                                <Label className="text-base">Dark Mode</Label>
                                <p className="text-sm text-slate-500">Enable dark theme for the dashboard.</p>
                            </div>
                            <Button variant="outline" size="sm">Toggle</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
