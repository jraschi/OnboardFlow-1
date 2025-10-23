import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Printer } from "lucide-react";
import logoUrl from "@assets/banner1_1761183033569.png";
import { format } from "date-fns";

interface ReviewFormProps {
  type: "30-day" | "60-day" | "90-day" | "2-week-expectations";
  employeeName: string;
  reviewDate: Date;
  onPrint?: () => void;
}

export function ReviewForm({ type, employeeName, reviewDate, onPrint }: ReviewFormProps) {
  const titles = {
    "30-day": "30-Day Performance Review",
    "60-day": "60-Day Performance Review",
    "90-day": "90-Day Performance Review",
    "2-week-expectations": "Two-Week Expectations Form",
  };

  const handlePrint = () => {
    window.print();
    onPrint?.();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="print:hidden mb-4 flex justify-end">
        <Button onClick={handlePrint} data-testid="button-print-form">
          <Printer className="h-4 w-4 mr-2" />
          Print Form
        </Button>
      </div>

      <Card className="print:shadow-none print:border-0">
        <CardHeader className="space-y-6 print:space-y-8">
          <div className="flex justify-center">
            <img
              src={logoUrl}
              alt="US Electrical Services"
              className="h-16 object-contain"
              data-testid="img-form-logo"
            />
          </div>
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold" data-testid="text-form-title">
              {titles[type]}
            </h1>
            <div className="text-sm text-muted-foreground space-y-1">
              <p data-testid="text-employee-name">Employee: {employeeName}</p>
              <p data-testid="text-review-date">Review Date: {format(reviewDate, "MMMM d, yyyy")}</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 print:space-y-8">
          <div className="space-y-2">
            <Label htmlFor="performance-summary">Performance Summary</Label>
            <Textarea
              id="performance-summary"
              placeholder="Overall assessment of performance and integration..."
              className="min-h-32 print:min-h-40"
              data-testid="textarea-performance-summary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="strengths">Strengths and Achievements</Label>
            <Textarea
              id="strengths"
              placeholder="Key strengths demonstrated and achievements during this period..."
              className="min-h-32 print:min-h-40"
              data-testid="textarea-strengths"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="improvement-areas">Areas for Improvement</Label>
            <Textarea
              id="improvement-areas"
              placeholder="Skills or areas that need development..."
              className="min-h-32 print:min-h-40"
              data-testid="textarea-improvement"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="goals">Goals and Next Steps</Label>
            <Textarea
              id="goals"
              placeholder="Objectives for the next review period..."
              className="min-h-32 print:min-h-40"
              data-testid="textarea-goals"
            />
          </div>

          {type === "2-week-expectations" && (
            <div className="p-4 border-l-4 border-l-warning bg-muted/50 rounded-md">
              <p className="text-sm font-medium">Probationary Period Notice</p>
              <p className="text-sm text-muted-foreground mt-1">
                Clear expectations must be set with a two-week deadline. If expectations are not met, the team member will be released.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t">
            <div className="space-y-4">
              <h3 className="font-semibold">Hiring Manager</h3>
              <div className="space-y-2">
                <Label htmlFor="manager-print-name">Print Name</Label>
                <Input
                  id="manager-print-name"
                  placeholder="Manager's name"
                  data-testid="input-manager-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="manager-signature">Signature</Label>
                <div className="border-b-2 border-foreground/20 h-12 print:h-16" data-testid="signature-manager" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="manager-date">Date</Label>
                <Input
                  id="manager-date"
                  type="date"
                  data-testid="input-manager-date"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Team Member</h3>
              <div className="space-y-2">
                <Label htmlFor="employee-print-name">Print Name</Label>
                <Input
                  id="employee-print-name"
                  placeholder="Employee's name"
                  defaultValue={employeeName}
                  data-testid="input-employee-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="employee-signature">Signature</Label>
                <div className="border-b-2 border-foreground/20 h-12 print:h-16" data-testid="signature-employee" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="employee-date">Date</Label>
                <Input
                  id="employee-date"
                  type="date"
                  data-testid="input-employee-date"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
