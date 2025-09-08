
'use client';
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ActivityChart } from "./activity-chart";
import { BarChart, Gauge, PieChart } from "lucide-react";


export function TeamPerformanceTabs() {
    return (
        <Card>
            <Tabs defaultValue="bd">
                <div className="p-6">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="bd">Business Development</TabsTrigger>
                        <TabsTrigger value="sales">Sales</TabsTrigger>
                        <TabsTrigger value="presales">Pre-sales</TabsTrigger>
                    </TabsList>
                </div>
                <TabsContent value="bd" className="px-6 pb-6 pt-0">
                    <div className="space-y-4">
                        <h3 className="font-semibold">Business Development (Leading Indicators)</h3>
                         <p className="text-sm text-muted-foreground">Tracking the inputs that create the pipeline.</p>
                        <ActivityChart />
                    </div>
                </TabsContent>
                <TabsContent value="sales" className="px-6 pb-6 pt-0">
                    <div className="space-y-4">
                        <h3 className="font-semibold">Sales (Pipeline & Closing)</h3>
                        <p className="text-sm text-muted-foreground">Measuring pipeline health and closing effectiveness.</p>
                         <div className="grid md:grid-cols-2 gap-6">
                            <div className="p-6 bg-muted rounded-lg text-center">
                                <Gauge className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                                <h3 className="font-semibold">Pipeline Coverage</h3>
                                <p className="text-sm text-muted-foreground">A gauge showing pipeline value vs. quota.</p>
                            </div>
                            <div className="p-6 bg-muted rounded-lg text-center">
                                <BarChart className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                                <h3 className="font-semibold">Deal Size vs. Cycle Length</h3>
                                <p className="text-sm text-muted-foreground">A scatter plot identifying trends.</p>
                            </div>
                         </div>
                    </div>
                </TabsContent>
                <TabsContent value="presales" className="px-6 pb-6 pt-0">
                    <div className="space-y-4">
                         <h3 className="font-semibold">Pre-sales (Efficiency & Quality)</h3>
                        <p className="text-sm text-muted-foreground">Analyzing the speed and accuracy of the quoting team.</p>
                         <div className="p-6 bg-muted rounded-lg text-center">
                                <PieChart className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                                <h3 className="font-semibold">Quote Revision Reasons</h3>
                                <p className="text-sm text-muted-foreground">A pie chart showing top reasons for revisions.</p>
                            </div>
                    </div>
                </TabsContent>
            </Tabs>
        </Card>
    );
}
