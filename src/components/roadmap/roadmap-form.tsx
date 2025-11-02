'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateSocialRoadmap } from '@/ai/flows/generate-social-roadmap';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { MarkdownDisplay } from './markdown-display';
import { useToast } from "@/hooks/use-toast"

const platforms = [
  { id: 'Instagram', label: 'Instagram' },
  { id: 'YouTube', label: 'YouTube' },
  { id: 'Pinterest', label: 'Pinterest' },
  { id: 'TikTok', label: 'TikTok' },
  { id: 'Facebook', label: 'Facebook' },
  { id: 'LinkedIn', label: 'LinkedIn' },
  { id: 'X (Twitter)', label: 'X (Twitter)' },
];

const formSchema = z.object({
  business_name: z.string().min(2, 'Business name is required.'),
  product_description: z.string().min(10, 'Please provide a more detailed description.'),
  target_audience: z.string().min(5, 'Target audience is required.'),
  goal: z.string().min(3, 'Goal is required.'),
  platforms: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: 'You have to select at least one platform.',
  }),
  budget: z.enum(['low', 'medium', 'high']),
  daily_time_commitment: z.string().min(2, 'Time commitment is required.'),
  content_strength: z.enum(['beginner', 'intermediate', 'advanced']),
  brand_voice: z.string().min(3, 'Brand voice is required.'),
  launch_stage: z.enum(['pre-launch', 'launch', 'post-launch']),
});

type RoadmapFormValues = z.infer<typeof formSchema>;

export function RoadmapForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [roadmap, setRoadmap] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<RoadmapFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      business_name: '',
      product_description: '',
      target_audience: '',
      goal: '',
      platforms: ['Instagram', 'YouTube'],
      budget: 'low',
      daily_time_commitment: '1 hour',
      content_strength: 'beginner',
      brand_voice: 'friendly',
      launch_stage: 'pre-launch',
    },
  });

  async function onSubmit(data: RoadmapFormValues) {
    setIsLoading(true);
    setRoadmap(null);
    try {
      const result = await generateSocialRoadmap(data);
      setRoadmap(result);
    } catch (error) {
      console.error('Error generating roadmap:', error);
      toast({
        title: "Error",
        description: "Failed to generate roadmap. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="business_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., SocialRouteX" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="goal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Primary Goal</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., followers and sales" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="product_description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product/Service Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe what you offer..."
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="target_audience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Audience</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., content creators, small businesses" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="platforms"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">Social Platforms</FormLabel>
                      <FormDescription>
                        Select the platforms you want to focus on.
                      </FormDescription>
                    </div>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {platforms.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="platforms"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, item.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Budget</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select budget level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="content_strength"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content Strength</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select content strength" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="launch_stage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Launch Stage</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select launch stage" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="pre-launch">Pre-Launch</SelectItem>
                          <SelectItem value="launch">Launch</SelectItem>
                          <SelectItem value="post-launch">Post-Launch</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="daily_time_commitment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Daily Time Commitment</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 2 hours" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="brand_voice"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Brand Voice</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., friendly, professional" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Roadmap...
                  </>
                ) : (
                  'Generate Roadmap'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex flex-col items-center justify-center rounded-lg border p-12 text-center">
          <Loader2 className="mb-4 h-12 w-12 animate-spin text-primary" />
          <p className="font-semibold">Our AI is crafting your personalized roadmap...</p>
          <p className="text-sm text-muted-foreground">This may take a moment.</p>
        </div>
      )}

      {roadmap && (
        <div className="mt-8">
            <h2 className="text-2xl font-bold tracking-tight mb-4">Your Generated Roadmap</h2>
            <Card>
                <CardContent className="p-6">
                    <MarkdownDisplay content={roadmap} />
                </CardContent>
            </Card>
        </div>
      )}
    </>
  );
}
