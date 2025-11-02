import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CaptionGenerator } from "@/components/tools/caption-generator";
import { ContentOptimizer } from "@/components/tools/content-optimizer";
import { Sparkles } from "lucide-react";

export default function ToolsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Sparkles className="h-8 w-8 text-accent" />
        <h1 className="text-3xl font-bold tracking-tight">AI Content Tools</h1>
      </div>
      <p className="text-muted-foreground">
        Leverage AI to enhance your content. Generate engaging captions and get optimization suggestions based on performance data.
      </p>

      <Tabs defaultValue="caption-generator" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="caption-generator">AI Caption Generator</TabsTrigger>
          <TabsTrigger value="content-optimizer">Content Optimizer</TabsTrigger>
        </TabsList>
        <TabsContent value="caption-generator">
          <CaptionGenerator />
        </TabsContent>
        <TabsContent value="content-optimizer">
          <ContentOptimizer />
        </TabsContent>
      </Tabs>
    </div>
  );
}
