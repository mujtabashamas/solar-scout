import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from "@/lib/utils";

const data = [
  { name: 'Mon', calls: 24, booked: 8 },
  { name: 'Tue', calls: 32, booked: 12 },
  { name: 'Wed', calls: 28, booked: 10 },
  { name: 'Thu', calls: 45, booked: 18 },
  { name: 'Fri', calls: 38, booked: 15 },
  { name: 'Sat', calls: 12, booked: 4 },
  { name: 'Sun', calls: 8, booked: 2 },
];

interface CallTrendsChartProps {
  className?: string;
}

export function CallTrendsChart({ className }: CallTrendsChartProps) {
  return (
    <div className={cn("rounded-lg border border-border bg-card p-5", className)}>
      <div className="mb-4">
        <h3 className="font-medium text-foreground">Call Trends</h3>
        <p className="text-sm text-muted-foreground">This week's activity</p>
      </div>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(221, 83%, 53%)" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="hsl(221, 83%, 53%)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorBooked" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" className="dark:stroke-[hsl(220,14%,20%)]" />
            <XAxis 
              dataKey="name" 
              stroke="hsl(220, 9%, 46%)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(220, 9%, 46%)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px',
                color: 'hsl(var(--foreground))'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="calls" 
              stroke="hsl(221, 83%, 53%)" 
              fillOpacity={1} 
              fill="url(#colorCalls)"
              strokeWidth={2}
              name="Calls"
            />
            <Area 
              type="monotone" 
              dataKey="booked" 
              stroke="hsl(142, 71%, 45%)" 
              fillOpacity={1} 
              fill="url(#colorBooked)"
              strokeWidth={2}
              name="Booked"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-primary" />
          <span className="text-xs text-muted-foreground">Calls</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-status-success" />
          <span className="text-xs text-muted-foreground">Booked</span>
        </div>
      </div>
    </div>
  );
}
