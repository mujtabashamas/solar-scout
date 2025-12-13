import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AppointmentList } from "@/components/appointments/AppointmentList";
import { fetchAppointments, updateAppointmentStatus } from "@/lib/api";
import { Appointment } from "@/types";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RefreshCw, Calendar, List } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Appointments = () => {
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState<'list' | 'calendar'>('list');

  const loadAppointments = async () => {
    setIsLoading(true);
    try {
      const data = await fetchAppointments();
      setAppointments(data);
    } catch (error) {
      console.error("Failed to load appointments:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleStatusChange = async (appointmentId: string, status: Appointment['status']) => {
    try {
      await updateAppointmentStatus(appointmentId, status);
      setAppointments(prev => 
        prev.map(apt => 
          apt.id === appointmentId ? { ...apt, status } : apt
        )
      );
      toast({
        title: "Appointment Updated",
        description: `Appointment marked as ${status.replace('_', ' ')}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update appointment status",
        variant: "destructive",
      });
    }
  };

  const upcomingAppointments = appointments.filter(
    a => a.status === 'scheduled' || a.status === 'confirmed'
  );
  const completedAppointments = appointments.filter(
    a => a.status === 'completed'
  );
  const cancelledAppointments = appointments.filter(
    a => a.status === 'cancelled' || a.status === 'no_show'
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
            <p className="text-sm text-muted-foreground">
              Manage scheduled site assessments and follow-ups
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-lg border border-border bg-card p-1">
              <Button 
                variant={view === 'list' ? 'secondary' : 'ghost'} 
                size="sm"
                onClick={() => setView('list')}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button 
                variant={view === 'calendar' ? 'secondary' : 'ghost'} 
                size="sm"
                onClick={() => setView('calendar')}
              >
                <Calendar className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline" size="icon" onClick={loadAppointments}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Tabs for filtering */}
        <Tabs defaultValue="upcoming" className="space-y-4">
          <TabsList>
            <TabsTrigger value="upcoming">
              Upcoming ({upcomingAppointments.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({completedAppointments.length})
            </TabsTrigger>
            <TabsTrigger value="cancelled">
              Cancelled ({cancelledAppointments.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            <AppointmentList
              appointments={upcomingAppointments}
              isLoading={isLoading}
              onStatusChange={handleStatusChange}
            />
          </TabsContent>

          <TabsContent value="completed">
            <AppointmentList
              appointments={completedAppointments}
              isLoading={isLoading}
              onStatusChange={handleStatusChange}
            />
          </TabsContent>

          <TabsContent value="cancelled">
            <AppointmentList
              appointments={cancelledAppointments}
              isLoading={isLoading}
              onStatusChange={handleStatusChange}
            />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Appointments;
