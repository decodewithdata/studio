'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Instagram, Youtube } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isToday, getDay, isSameDay } from 'date-fns';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { calendarEvents } from '@/lib/placeholder-data';

type CalendarEvent = {
  date: number;
  title: string;
  platform: 'instagram' | 'youtube' | 'pinterest';
};

const platformIcons = {
  instagram: <Instagram className="h-3 w-3" />,
  youtube: <Youtube className="h-3 w-3" />,
  pinterest: <svg className="h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.34 2.822 8.025 6.69 9.403.04-.336.058-.72.01-1.121-.05-.41-.336-1.405-.336-1.405s-.09-.378-.09-.93c0-.87.506-1.522 1.137-1.522.535 0 .79.402.79.894 0 .54-.343 1.35-.516 2.09-.143.61.306 1.11.908 1.11.94 0 1.83-1.18 1.83-2.87 0-1.487-1.01-2.58-2.67-2.58-1.84 0-2.924 1.38-2.924 2.76 0 .44.15.93.344 1.2.116.16.13.22.09.38-.03.11-.11.45-.14.56-.03.13-.08.16-.2.07-1.02-.73-1.67-2.14-1.67-3.56 0-1.9 1.4-4.23 4.5-4.23 2.37 0 4.01 1.69 4.01 3.8 0 2.37-1.31 4.2-3.13 4.2-.61 0-1.19-.33-1.38-.72 0 0-.3.1.2-.78c.08-.18.27-.85.4-1.12.18-.38.35-.74.35-1.02 0-.48-.24-.92-.72-.92-.81 0-1.47.88-1.47 2.13 0 .78.27 1.32.27 1.32s-1.55 6.55-1.84 7.63a9.9 9.9 0 0 0 3.23.41c5.523 0 10-4.477 10-10C22 6.477 17.523 2 12 2z"/></svg>,
};

const platformColors: { [key: string]: string } = {
  instagram: 'bg-pink-500/20 text-pink-700 border-pink-500/30',
  youtube: 'bg-red-500/20 text-red-700 border-red-500/30',
  pinterest: 'bg-red-600/20 text-red-800 border-red-600/30',
};

export function ContentCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const firstDayOfMonth = startOfMonth(currentMonth);
  const lastDayOfMonth = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({
    start: startOfWeek(firstDayOfMonth),
    end: endOfWeek(lastDayOfMonth),
  });

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const getEventsForDay = (day: Date): CalendarEvent[] => {
    return calendarEvents.filter(event => isSameDay(new Date(day.getFullYear(), day.getMonth(), event.date), day));
  };
  
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-xl font-bold font-headline">{format(currentMonth, 'MMMM yyyy')}</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={prevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-7">
        {weekdays.map(day => (
          <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground border-r border-b">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {daysInMonth.map((day, index) => (
          <div
            key={day.toString()}
            className={cn(
              "p-2 h-36 border-b border-r flex flex-col overflow-hidden",
              !isSameMonth(day, currentMonth) && 'bg-muted/50 text-muted-foreground',
              isToday(day) && 'bg-accent/20'
            )}
          >
            <span className={cn(
              "font-semibold mb-2 self-start",
              isToday(day) && 'bg-primary text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center'
            )}>
              {format(day, 'd')}
            </span>
            <div className="space-y-1 overflow-y-auto -mr-2 pr-2">
              {getEventsForDay(day).map((event, i) => (
                <div key={i} className={cn("p-1.5 rounded-md text-xs flex items-center gap-1.5", platformColors[event.platform])}>
                  {platformIcons[event.platform as keyof typeof platformIcons]}
                  <span className="truncate">{event.title}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
