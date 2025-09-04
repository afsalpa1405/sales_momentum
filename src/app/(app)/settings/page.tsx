import { CrmImporter } from "@/components/settings/crm-importer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
    return (
        <div className="space-y-6">
             <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">
                    Manage your team settings and integrations.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>CRM Integration (Simulated)</CardTitle>
                    <CardDescription>Upload a CSV of sales activities to automatically update goal progress.</CardDescription>
                </CardHeader>
                <CardContent>
                   <CrmImporter />
                </CardContent>
            </Card>
        </div>
    )
}
