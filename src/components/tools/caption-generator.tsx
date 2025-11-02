'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateCaptionSuggestions } from '@/ai/flows/ai-powered-caption-suggestions';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Copy, Check } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  contentTopic: z.string().min(5, 'Topic is required.'),
  targetAudience: z.string().min(5, 'Audience is required.'),
  tone: z.string().min(3, 'Tone is required.'),
  keywords: z.string().min(3, 'Keywords are required.'),
});

type CaptionFormValues = z.infer<typeof formSchema>;

export function CaptionGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [captions, setCaptions] = useState<string[] | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const { toast } = useToast();

  const form = useForm<CaptionFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contentTopic: '',
      targetAudience: '',
      tone: 'Friendly',
      keywords: '',
    },
  });

  async function onSubmit(data: CaptionFormValues) {
    setIsLoading(true);
    setCaptions(null);
    try {
      const result = await generateCaptionSuggestions(data);
      setCaptions(result.captions);
    } catch (error) {
      console.error('Error generating captions:', error);
      toast({
        title: "Error",
        description: "Failed to generate captions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast({ title: "Copied to clipboard!" });
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Caption Generator</CardTitle>
        <CardDescription>Describe your content, and our AI will generate engaging captions for you.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="contentTopic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content Topic</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., How to grow on Instagram in 2024" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="targetAudience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Audience</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Small business owners" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tone of Voice</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Humorous, professional" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="keywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Keywords</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., social media, growth hacking, marketing" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Captions
            </Button>
          </form>
        </Form>
        {isLoading && (
          <div className="mt-8 flex justify-center items-center flex-col text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 font-semibold">Generating captions...</p>
          </div>
        )}
        {captions && (
          <div className="mt-8 space-y-4">
            <h3 className="text-lg font-semibold">Generated Captions:</h3>
            {captions.map((caption, index) => (
              <div key={index} className="relative rounded-lg border bg-background p-4 pr-12">
                <p className="text-sm">{caption}</p>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8"
                  onClick={() => handleCopy(caption, index)}
                >
                  {copiedIndex === index ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
