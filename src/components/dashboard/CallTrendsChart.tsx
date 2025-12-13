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
    <div className={cn("rounded-lg border border-border bg-card p-6", className)}>
      <div className="mb-6">
        <h3 className="font-semibold text-foreground">Call Trends</h3>
        <p className="text-sm text-muted-foreground">Weekly overview of AI calls and bookings</p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(199, 89%, 48%)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(199, 89%, 48%)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorBooked" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 20%)" />
            <XAxis 
              dataKey="name" 
              stroke="hsl(215, 20%, 65%)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(215, 20%, 65%)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(222, 47%, 13%)',
                border: '1px solid hsl(217, 33%, 20%)',
                borderRadius: '8px',
                color: 'hsl(210, 40%, 98%)'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="calls" 
              stroke="hsl(199, 89%, 48%)" 
              fillOpacity={1} 
              fill="url(#colorCalls)"
              strokeWidth={2}
              name="Total Calls"
            />
            <Area 
              type="monotone" 
              dataKey="booked" 
              stroke="hsl(142, 76%, 36%)" 
              fillOpacity={1} 
              fill="url(#colorBooked)"
              strokeWidth={2}
              name="Appointments Booked"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-primary" />
          <span className="text-sm text-muted-foreground">Total Calls</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-status-success" />
          <span className="text-sm text-muted-foreground">Appointments Booked</span>
        </div>
      </div>
    </div>
  );
}
