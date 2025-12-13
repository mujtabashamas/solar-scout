import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { fetchSettings, updateSettings } from "@/lib/api";
import { Settings as SettingsType } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Save, Key, Webhook, Bell, Phone } from "lucide-react";

const Settings = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState<SettingsType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const data = await fetchSettings();
        setSettings(data);
      } catch (error) {
        console.error("Failed to load settings:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handleSave = async () => {
    if (!settings) return;
    
    setIsSaving(true);
    try {
      await updateSettings(settings);
      toast({
        title: "Settings Saved",
        description: "Your settings have been updated successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const updateSetting = <K extends keyof SettingsType>(key: K, value: SettingsType[K]) => {
    setSettings(prev => prev ? { ...prev, [key]: value } : null);
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Settings</h1>
            <p className="text-sm text-muted-foreground">
              Configure your AI voice agent and integrations
            </p>
          </div>
          <Button onClick={handleSave} disabled={isSaving} className="gap-2">
            {isSaving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save Changes
          </Button>
        </div>

        {/* API Configuration */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Key className="h-5 w-5 text-primary" />
              <CardTitle>API Configuration</CardTitle>
            </div>
            <CardDescription>
              Configure your API keys and webhook endpoints
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="api_key">API Key</Label>
              <Input
                id="api_key"
                type="password"
                value={settings?.api_key || ''}
                onChange={(e) => updateSetting('api_key', e.target.value)}
                placeholder="sk_live_..."
              />
              <p className="text-xs text-muted-foreground">
                Your OpenAI API key for the Realtime API
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="webhook_url">Webhook URL</Label>
              <Input
                id="webhook_url"
                type="url"
                value={settings?.webhook_url || ''}
                onChange={(e) => updateSetting('webhook_url', e.target.value)}
                placeholder="https://api.example.com/webhook"
              />
              <p className="text-xs text-muted-foreground">
                Endpoint for receiving call status updates
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Dialing Behavior */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              <CardTitle>Dialing Behavior</CardTitle>
            </div>
            <CardDescription>
              Configure how the AI agent handles calls
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-Dial New Leads</Label>
                <p className="text-xs text-muted-foreground">
                  Automatically call new leads within 60 seconds
                </p>
              </div>
              <Switch
                checked={settings?.auto_dial_enabled || false}
                onCheckedChange={(checked) => updateSetting('auto_dial_enabled', checked)}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Double Dial Strategy</Label>
                <p className="text-xs text-muted-foreground">
                  Call again after 30 seconds if first attempt fails
                </p>
              </div>
              <Switch
                checked={settings?.double_dial_enabled || false}
                onCheckedChange={(checked) => updateSetting('double_dial_enabled', checked)}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Leave Voicemail</Label>
                <p className="text-xs text-muted-foreground">
                  Leave a voicemail if lead doesn't answer
                </p>
              </div>
              <Switch
                checked={settings?.voicemail_enabled || false}
                onCheckedChange={(checked) => updateSetting('voicemail_enabled', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <CardTitle>Notifications</CardTitle>
            </div>
            <CardDescription>
              Configure where to receive alerts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="notification_email">Notification Email</Label>
              <Input
                id="notification_email"
                type="email"
                value={settings?.notification_email || ''}
                onChange={(e) => updateSetting('notification_email', e.target.value)}
                placeholder="user@example.com"
              />
              <p className="text-xs text-muted-foreground">
                Receive alerts for booked appointments and failed calls
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
