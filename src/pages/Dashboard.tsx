import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { CallTrendsChart } from "@/components/dashboard/CallTrendsChart";
import { Button } from "@/components/ui/button";
import { fetchDashboardStats, fetchActivityFeed } from "@/lib/api";
import { DashboardStats, ActivityItem } from "@/types";
import { Users, Phone, Calendar, TrendingUp, Plus, PhoneCall, CalendarPlus } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [statsData, activityData] = await Promise.all([
          fetchDashboardStats(),
          fetchActivityFeed(),
        ]);
        setStats(statsData);
        setActivities(activityData);
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/leads">
            <Button className="gap-2">
              <PhoneCall className="h-4 w-4" />
              Trigger Call
            </Button>
          </Link>
          <Button variant="outline" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Lead
          </Button>
          <Link to="/appointments">
            <Button variant="outline" className="gap-2">
              <CalendarPlus className="h-4 w-4" />
              View Appointments
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            <>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 animate-pulse rounded-lg bg-card border border-border" />
              ))}
            </>
          ) : stats ? (
            <>
              <StatCard
                title="Total Leads Today"
                value={stats.total_leads_today}
                change={stats.total_leads_change}
                icon={Users}
              />
              <StatCard
                title="AI Calls Triggered"
                value={stats.calls_triggered}
                change={stats.calls_change}
                icon={Phone}
              />
              <StatCard
                title="Appointments Booked"
                value={stats.appointments_booked}
                change={stats.appointments_change}
                icon={Calendar}
              />
              <StatCard
                title="Conversion Rate"
                value={`${stats.conversion_rate}%`}
                change={stats.conversion_change}
                icon={TrendingUp}
              />
            </>
          ) : null}
        </div>

        {/* Charts and Activity */}
        <div className="grid gap-6 lg:grid-cols-5">
          <CallTrendsChart className="lg:col-span-3" />
          <ActivityFeed activities={activities} className="lg:col-span-2" />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
