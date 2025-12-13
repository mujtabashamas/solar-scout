import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { LeadTable } from "@/components/leads/LeadTable";
import { LeadDetailDrawer } from "@/components/leads/LeadDetailDrawer";
import { fetchLeads, fetchCallLogs } from "@/lib/api";
import { Lead, CallLog } from "@/types";
import { Button } from "@/components/ui/button";
import { Plus, RefreshCw } from "lucide-react";

const Leads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [callLogs, setCallLogs] = useState<CallLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const loadLeads = async (filters?: { status?: string; search?: string }) => {
    setIsLoading(true);
    try {
      const data = await fetchLeads(filters);
      setLeads(data);
    } catch (error) {
      console.error("Failed to load leads:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadCallLogs = async () => {
    try {
      const data = await fetchCallLogs();
      setCallLogs(data);
    } catch (error) {
      console.error("Failed to load call logs:", error);
    }
  };

  useEffect(() => {
    loadLeads();
    loadCallLogs();
  }, []);

  const handleLeadClick = (lead: Lead) => {
    setSelectedLead(lead);
    setDrawerOpen(true);
  };

  const handleFilterChange = (filters: { status?: string; search?: string }) => {
    loadLeads(filters);
  };

  const leadCallHistory = selectedLead 
    ? callLogs.filter(call => call.lead_id === selectedLead.id)
    : [];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Leads</h1>
            <p className="text-sm text-muted-foreground">
              Manage and track all your solar leads
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" onClick={() => loadLeads()}>
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Lead
            </Button>
          </div>
        </div>

        {/* Lead Table */}
        <LeadTable 
          leads={leads}
          isLoading={isLoading}
          onLeadClick={handleLeadClick}
          onFilterChange={handleFilterChange}
        />

        {/* Lead Detail Drawer */}
        <LeadDetailDrawer
          lead={selectedLead}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          callHistory={leadCallHistory}
        />
      </div>
    </DashboardLayout>
  );
};

export default Leads;
