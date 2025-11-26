import fs from 'fs/promises';
import path from 'path';

const SETTINGS_FILE = path.join(process.cwd(), 'settings.json');

interface IKSearchResult {
    tid: number;
    title: string;
    doc: string;
    headline: string;
    docsource: string;
    publishdate: string;
}

export class IndianKanoonClient {
    private token: string | null = null;
    private baseUrl = 'https://api.indiankanoon.org';

    constructor() { }

    private async loadToken() {
        try {
            const data = await fs.readFile(SETTINGS_FILE, 'utf-8');
            const settings = JSON.parse(data);
            this.token = settings.indianKanoonToken;
        } catch (e) {
            this.token = null;
        }
    }

    async search(query: string): Promise<IKSearchResult[]> {
        await this.loadToken();

        if (!this.token) {
            console.warn("Indian Kanoon Token not found. Returning empty list.");
            return [];
        }

        try {
            const response = await fetch(`${this.baseUrl}/search/?formInput=${encodeURIComponent(query)}&pagenum=0`, {
                headers: {
                    'Authorization': `Token ${this.token}`
                }
            });

            if (!response.ok) {
                throw new Error(`Indian Kanoon API Error: ${response.statusText}`);
            }

            const data = await response.json();
            // Transform data to match our app's needs if necessary
            // The API returns a list of docs.
            return data.docs || [];
        } catch (error) {
            console.error("Failed to fetch from Indian Kanoon:", error);
            return [];
        }
    }

    async getDoc(docId: number) {
        await this.loadToken();
        if (!this.token) return null;

        try {
            const response = await fetch(`${this.baseUrl}/doc/${docId}/`, {
                headers: {
                    'Authorization': `Token ${this.token}`
                }
            });
            if (!response.ok) return null;
            return await response.json();
        } catch (e) {
            return null;
        }
    }
}
