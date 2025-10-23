import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface NewHireFormData {
  teamMemberName: string;
  startDate: string;
  hiringManager: string;
  hiringManagerEmail: string;
  hiringManagersManager: string;
  hiringManagersManagerEmail: string;
  safetyLeader: string;
  safetyLeaderEmail: string;
  hrContact: string;
  hrContactEmail: string;
  buddyName: string;
  buddyEmail: string;
}

interface NewHireFormProps {
  onSubmit?: (data: NewHireFormData) => void;
  onCancel?: () => void;
}

export function NewHireForm({ onSubmit, onCancel }: NewHireFormProps) {
  const [formData, setFormData] = useState<NewHireFormData>({
    teamMemberName: "",
    startDate: "",
    hiringManager: "",
    hiringManagerEmail: "",
    hiringManagersManager: "",
    hiringManagersManagerEmail: "",
    safetyLeader: "",
    safetyLeaderEmail: "",
    hrContact: "",
    hrContactEmail: "",
    buddyName: "",
    buddyEmail: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("New hire form submitted:", formData);
    onSubmit?.(formData);
  };

  const updateField = (field: keyof NewHireFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle>Add New Hire</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="team-member-name">Team Member Name *</Label>
              <Input
                id="team-member-name"
                required
                value={formData.teamMemberName}
                onChange={(e) => updateField("teamMemberName", e.target.value)}
                data-testid="input-team-member-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="start-date">Start Date *</Label>
              <Input
                id="start-date"
                type="date"
                required
                value={formData.startDate}
                onChange={(e) => updateField("startDate", e.target.value)}
                data-testid="input-start-date"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Hiring Manager</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hiring-manager">Name *</Label>
                <Input
                  id="hiring-manager"
                  required
                  value={formData.hiringManager}
                  onChange={(e) => updateField("hiringManager", e.target.value)}
                  data-testid="input-hiring-manager"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hiring-manager-email">Email *</Label>
                <Input
                  id="hiring-manager-email"
                  type="email"
                  required
                  value={formData.hiringManagerEmail}
                  onChange={(e) => updateField("hiringManagerEmail", e.target.value)}
                  data-testid="input-hiring-manager-email"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Hiring Manager's Manager</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="managers-manager">Name *</Label>
                <Input
                  id="managers-manager"
                  required
                  value={formData.hiringManagersManager}
                  onChange={(e) => updateField("hiringManagersManager", e.target.value)}
                  data-testid="input-managers-manager"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="managers-manager-email">Email *</Label>
                <Input
                  id="managers-manager-email"
                  type="email"
                  required
                  value={formData.hiringManagersManagerEmail}
                  onChange={(e) => updateField("hiringManagersManagerEmail", e.target.value)}
                  data-testid="input-managers-manager-email"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Safety Leader</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="safety-leader">Name *</Label>
                <Input
                  id="safety-leader"
                  required
                  value={formData.safetyLeader}
                  onChange={(e) => updateField("safetyLeader", e.target.value)}
                  data-testid="input-safety-leader"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="safety-leader-email">Email *</Label>
                <Input
                  id="safety-leader-email"
                  type="email"
                  required
                  value={formData.safetyLeaderEmail}
                  onChange={(e) => updateField("safetyLeaderEmail", e.target.value)}
                  data-testid="input-safety-leader-email"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Human Resources Contact</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hr-contact">Name *</Label>
                <Input
                  id="hr-contact"
                  required
                  value={formData.hrContact}
                  onChange={(e) => updateField("hrContact", e.target.value)}
                  data-testid="input-hr-contact"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hr-contact-email">Email *</Label>
                <Input
                  id="hr-contact-email"
                  type="email"
                  required
                  value={formData.hrContactEmail}
                  onChange={(e) => updateField("hrContactEmail", e.target.value)}
                  data-testid="input-hr-contact-email"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Buddy/Mentor</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="buddy-name">Name *</Label>
                <Input
                  id="buddy-name"
                  required
                  value={formData.buddyName}
                  onChange={(e) => updateField("buddyName", e.target.value)}
                  data-testid="input-buddy-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="buddy-email">Email *</Label>
                <Input
                  id="buddy-email"
                  type="email"
                  required
                  value={formData.buddyEmail}
                  onChange={(e) => updateField("buddyEmail", e.target.value)}
                  data-testid="input-buddy-email"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1" data-testid="button-submit-newhire">
              Create New Hire Profile
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} data-testid="button-cancel-newhire">
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
