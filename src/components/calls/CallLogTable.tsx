import { CallLog } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Clock, FileText, Play, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";

interface CallLogTableProps {
  callLogs: CallLog[];
  isLoading?: boolean;
  onFilterChange?: (filters: { outcome?: string }) => void;
}

export function CallLogTable({ callLogs, isLoading, onFilterChange }: CallLogTableProps) {
  const [outcomeFilter, setOutcomeFilter] = useState("all");
  const [transcriptDialogOpen, setTranscriptDialogOpen] = useState(false);
  const [selectedCall, setSelectedCall] = useState<CallLog | null>(null);

  const handleOutcomeFilter = (value: string) => {
    setOutcomeFilter(value);
    onFilterChange?.({ outcome: value });
  };

  const openTranscript = (call: CallLog) => {
    setSelectedCall(call);
    setTranscriptDialogOpen(true);
  };

  const formatDuration = (seconds: number) => {
    if (seconds === 0) return "—";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getOutcomeBadgeVariant = (outcome: CallLog['outcome']) => {
    return outcome as any;
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Call History</h3>
        <Select value={outcomeFilter} onValueChange={handleOutcomeFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by outcome" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Outcomes</SelectItem>
            <SelectItem value="booked">Appointment Booked</SelectItem>
            <SelectItem value="qualified">Qualified</SelectItem>
            <SelectItem value="voicemail">Voicemail</SelectItem>
            <SelectItem value="hangup">Hangup</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
            <SelectItem value="dnc">DNC</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Lead</TableHead>
              <TableHead>Date/Time</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Outcome</TableHead>
              <TableHead>Latency</TableHead>
              <TableHead>Summary</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center">
                  <Loader2 className="mx-auto h-6 w-6 animate-spin text-muted-foreground" />
                </TableCell>
              </TableRow>
            ) : callLogs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  No call logs found
                </TableCell>
              </TableRow>
            ) : (
              callLogs.map((call) => (
                <TableRow key={call.id} className="transition-colors hover:bg-accent/50">
                  <TableCell>
                    <p className="font-medium text-foreground">{call.lead_name}</p>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {format(new Date(call.created_at), 'MMM d, h:mm a')}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      <span className="font-mono text-sm">{formatDuration(call.duration_seconds)}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getOutcomeBadgeVariant(call.outcome)} className="capitalize">
                      {call.outcome.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {call.latency_p50 ? (
                      <span className="font-mono text-sm text-muted-foreground">
                        {call.latency_p50}ms
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="max-w-[200px]">
                    <p className="truncate text-sm text-muted-foreground">
                      {call.transcript_summary || '—'}
                    </p>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      {call.recording_url && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Play className="h-4 w-4" />
                        </Button>
                      )}
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8"
                        onClick={() => openTranscript(call)}
                      >
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Transcript Dialog */}
      <Dialog open={transcriptDialogOpen} onOpenChange={setTranscriptDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Call Transcript</DialogTitle>
          </DialogHeader>
          {selectedCall && (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-secondary p-4">
                <div>
                  <p className="font-medium text-foreground">{selectedCall.lead_name}</p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(selectedCall.created_at), 'MMMM d, yyyy h:mm a')}
                  </p>
                </div>
                <Badge variant={getOutcomeBadgeVariant(selectedCall.outcome)} className="capitalize">
                  {selectedCall.outcome.replace('_', ' ')}
                </Badge>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h4 className="mb-2 font-medium text-foreground">Summary</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedCall.transcript_summary || 'No summary available'}
                </p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h4 className="mb-2 font-medium text-foreground">Full Transcript</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {selectedCall.transcript_full || 
                    'Full transcript not available. This would contain the complete conversation between the AI agent and the lead.'}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
