import { RoadmapForm } from "@/components/roadmap/roadmap-form";
import { Route } from "lucide-react";

export default function RoadmapPage() {
  return (
    <div className="space-y-8">
       <div className="flex items-center gap-4">
        <Route className="h-8 w-8" />
        <h1 className="text-3xl font-bold tracking-tight">Social Media Roadmap Generator</h1>
      </div>
      <p className="text-muted-foreground">
        Fill in your business details below to generate a personalized social media growth roadmap. Our AI strategist will create a step-by-step plan to help you grow your brand and revenue.
      </p>
      <RoadmapForm />
    </div>
  );
}
