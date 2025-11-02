'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { contentOptimization } from '@/ai/flows/content-optimization';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  contentDescription: z.string().min(10, 'Please provide a detailed content description.'),
  targetAudience: z.string().min(5, 'Target audience is required.'),
  recentEngagementData: z.string().min(10, 'Please provide some engagement data.'),
});

type OptimizerFormValues = z.infer<typeof formSchema>;

export function ContentOptimizer() {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<OptimizerFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contentDescription: '',
      targetAudience: '',
      recentEngagementData: 'e.g., recent posts about AI tools got 20% more likes and shares compared to general marketing tips.',
    },
  });

  async function onSubmit(data: OptimizerFormValues) {
    setIsLoading(true);
    setSuggestions(null);
    try {
      const result = await contentOptimization(data);
      setSuggestions(result.suggestions);
    } catch (error) {
      console.error('Error optimizing content:', error);
      toast({
        title: "Error",
        description: "Failed to get optimization suggestions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Content Optimizer</CardTitle>
        <CardDescription>Provide details about your content and recent performance to get AI-powered optimization suggestions.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="contentDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe the content you want to optimize. What is it about? What's the format?" {...field} className="min-h-[100px]" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="targetAudience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Audience</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Who are you trying to reach with this content?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="recentEngagementData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Recent Engagement Data/Context</FormLabel>
                  <FormControl>
                    <Textarea placeholder="What has been working well or not so well recently? Any specific metrics or observations?" {...field} className="min-h-[100px]" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get Suggestions
            </Button>
          </form>
        </Form>
        {isLoading && (
          <div className="mt-8 flex justify-center items-center flex-col text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 font-semibold">Analyzing your data...</p>
          </div>
        )}
        {suggestions && (
          <div className="mt-8 space-y-4">
             <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Wand2 className="text-primary" />
                        AI Optimization Suggestions
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm whitespace-pre-wrap">{suggestions}</p>
                </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
