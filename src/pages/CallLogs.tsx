import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { CallLogTable } from "@/components/calls/CallLogTable";
import { fetchCallLogs } from "@/lib/api";
import { CallLog } from "@/types";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

const CallLogs = () => {
  const [callLogs, setCallLogs] = useState<CallLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadCallLogs = async (filters?: { outcome?: string }) => {
    setIsLoading(true);
    try {
      const data = await fetchCallLogs(filters);
      setCallLogs(data);
    } catch (error) {
      console.error("Failed to load call logs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCallLogs();
  }, []);

  const handleFilterChange = (filters: { outcome?: string }) => {
    loadCallLogs(filters);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Call Logs</h1>
            <p className="text-sm text-muted-foreground">
              View all AI voice agent call history and transcripts
            </p>
          </div>
          <Button variant="outline" size="icon" onClick={() => loadCallLogs()}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>

        {/* Call Log Table */}
        <CallLogTable
          callLogs={callLogs}
          isLoading={isLoading}
          onFilterChange={handleFilterChange}
        />
      </div>
    </DashboardLayout>
  );
};

export default CallLogs;
