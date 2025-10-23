import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, Eye, Mail } from "lucide-react";
import { ProgressBar } from "./ProgressBar";

interface NewHireCardProps {
  id: string;
  name: string;
  role: string;
  startDate: string;
  completedTasks: number;
  totalTasks: number;
  status: "on-track" | "needs-attention" | "overdue";
  onViewDetails?: () => void;
  onSendReminder?: () => void;
}

export function NewHireCard({
  id,
  name,
  role,
  startDate,
  completedTasks,
  totalTasks,
  status,
  onViewDetails,
  onSendReminder,
}: NewHireCardProps) {
  const statusConfig = {
    "on-track": { label: "On Track", variant: "default" as const },
    "needs-attention": { label: "Needs Attention", variant: "secondary" as const },
    "overdue": { label: "Overdue", variant: "destructive" as const },
  };

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <Card className="hover-elevate" data-testid={`card-newhire-${id}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg" data-testid={`text-newhire-name-${id}`}>
                {name}
              </h3>
              <p className="text-sm text-muted-foreground" data-testid={`text-newhire-role-${id}`}>
                {role}
              </p>
            </div>
          </div>
          <Badge variant={statusConfig[status].variant} data-testid={`badge-status-${id}`}>
            {statusConfig[status].label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span data-testid={`text-startdate-${id}`}>Started: {startDate}</span>
        </div>
        <ProgressBar completed={completedTasks} total={totalTasks} />
      </CardContent>
      <CardFooter className="flex gap-2 pt-4">
        <Button
          variant="default"
          className="flex-1"
          onClick={onViewDetails}
          data-testid={`button-view-details-${id}`}
        >
          <Eye className="h-4 w-4 mr-2" />
          View Details
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onSendReminder}
          data-testid={`button-send-reminder-${id}`}
        >
          <Mail className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
