import { ContentCalendar } from "@/components/calendar/content-calendar";
import { CalendarDays } from "lucide-react";

export default function CalendarPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <CalendarDays className="h-8 w-8" />
        <h1 className="text-3xl font-bold tracking-tight">Content Calendar</h1>
      </div>
      <p className="text-muted-foreground">
        Here's your content schedule for the month. Click on a post to see details or add a new one.
      </p>
      <ContentCalendar />
    </div>
  );
}
