import { ActivityItem } from "@/types";
import { cn } from "@/lib/utils";
import { 
  Phone, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  UserPlus 
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ActivityFeedProps {
  activities: ActivityItem[];
  className?: string;
}

const activityIcons = {
  call_completed: { icon: Phone, color: "text-status-info" },
  appointment_booked: { icon: Calendar, color: "text-status-success" },
  lead_qualified: { icon: CheckCircle, color: "text-status-success" },
  call_failed: { icon: XCircle, color: "text-status-error" },
  new_lead: { icon: UserPlus, color: "text-status-new" },
};

export function ActivityFeed({ activities, className }: ActivityFeedProps) {
  return (
    <div className={cn("rounded-lg border border-border bg-card", className)}>
      <div className="border-b border-border px-6 py-4">
        <h3 className="font-semibold text-foreground">Recent Activity</h3>
        <p className="text-sm text-muted-foreground">Real-time updates from your AI agent</p>
      </div>
      <div className="divide-y divide-border">
        {activities.map((activity) => {
          const { icon: Icon, color } = activityIcons[activity.type];
          return (
            <div
              key={activity.id}
              className="flex items-start gap-4 px-6 py-4 transition-colors hover:bg-accent/50"
            >
              <div className={cn("mt-0.5 rounded-full bg-secondary p-2", color)}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm text-foreground">
                  {activity.message}{" "}
                  {activity.lead_name && (
                    <span className="font-semibold text-primary">{activity.lead_name}</span>
                  )}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                </p>
              </div>
              {activity.type === "appointment_booked" && (
                <span className="inline-flex items-center rounded-full bg-status-success/20 px-2 py-1 text-xs font-medium text-status-success">
                  Booked
                </span>
              )}
              {activity.type === "call_failed" && (
                <span className="inline-flex items-center rounded-full bg-status-error/20 px-2 py-1 text-xs font-medium text-status-error">
                  Failed
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
