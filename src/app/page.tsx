import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, BarChart, Target, TrendingUp, Instagram, Youtube } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Reach" value="125,670" icon={TrendingUp} period="+20.1% from last month" />
        <StatCard title="Engagement Rate" value="4.58%" icon={Target} period="+12.2% from last month" />
        <StatCard title="Conversions" value="+1,234" icon={BarChart} period="+5% from last month" />
        <StatCard title="Revenue" value="$24,567" icon={DollarSign} period="+35.9% from last month" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <PerformanceChart />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Platform Integrations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">Connect your social media accounts to post directly from PlanItOut.</p>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-4">
                <Instagram className="h-8 w-8 text-[#E1306C]" />
                <div>
                  <p className="font-semibold">Instagram</p>
                  <p className="text-sm text-muted-foreground">@planitout_official</p>
                </div>
              </div>
              <Button variant="secondary">Disconnect</Button>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-4">
                <Youtube className="h-8 w-8 text-[#FF0000]" />
                <div>
                  <p className="font-semibold">YouTube</p>
                  <p className="text-sm text-muted-foreground">PlanItOut Channel</p>
                </div>
              </div>
              <Button variant="secondary">Disconnect</Button>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4 opacity-60">
               <div className="flex items-center gap-4">
                <svg className="h-8 w-8 text-[#E60023]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.34 2.822 8.025 6.69 9.403.04-.336.058-.72.01-1.121-.05-.41-.336-1.405-.336-1.405s-.09-.378-.09-.93c0-.87.506-1.522 1.137-1.522.535 0 .79.402.79.894 0 .54-.343 1.35-.516 2.09-.143.61.306 1.11.908 1.11.94 0 1.83-1.18 1.83-2.87 0-1.487-1.01-2.58-2.67-2.58-1.84 0-2.924 1.38-2.924 2.76 0 .44.15.93.344 1.2.116.16.13.22.09.38-.03.11-.11.45-.14.56-.03.13-.08.16-.2.07-1.02-.73-1.67-2.14-1.67-3.56 0-1.9 1.4-4.23 4.5-4.23 2.37 0 4.01 1.69 4.01 3.8 0 2.37-1.31 4.2-3.13 4.2-.61 0-1.19-.33-1.38-.72 0 0-.3.1.2-.78c.08-.18.27-.85.4-1.12.18-.38.35-.74.35-1.02 0-.48-.24-.92-.72-.92-.81 0-1.47.88-1.47 2.13 0 .78.27 1.32.27 1.32s-1.55 6.55-1.84 7.63a9.9 9.9 0 0 0 3.23.41c5.523 0 10-4.477 10-10C22 6.477 17.523 2 12 2z"/></svg>
                <p className="font-semibold text-muted-foreground">Pinterest</p>
              </div>
              <Button>Connect</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monetization Tools</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <p className="text-muted-foreground">Integrate tools to track revenue and manage monetization funnels.</p>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-4">
                <DollarSign className="h-8 w-8 text-green-500" />
                <div>
                  <p className="font-semibold">Ad Revenue</p>
                  <p className="text-sm text-muted-foreground">Connected via Google AdSense</p>
                </div>
              </div>
              <Button variant="outline">Manage</Button>
            </div>
             <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-4">
                 <svg className="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
                <div>
                  <p className="font-semibold">Lead Funnels</p>
                  <p className="text-sm text-muted-foreground">3 active funnels</p>
                </div>
              </div>
              <Button variant="outline">Optimize</Button>
            </div>
            <Button className="w-full">
              Explore More Tools
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
