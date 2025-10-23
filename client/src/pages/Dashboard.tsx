import { useState } from "react";
import { Users, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatsCard } from "@/components/StatsCard";
import { NewHireCard } from "@/components/NewHireCard";

export default function Dashboard() {
  //todo: remove mock functionality
  const [newHires] = useState([
    {
      id: "1",
      name: "John Martinez",
      role: "Warehouse Associate",
      startDate: "Jan 15, 2025",
      completedTasks: 28,
      totalTasks: 40,
      status: "on-track" as const,
    },
    {
      id: "2",
      name: "Sarah Chen",
      role: "Forklift Operator",
      startDate: "Jan 8, 2025",
      completedTasks: 32,
      totalTasks: 40,
      status: "needs-attention" as const,
    },
    {
      id: "3",
      name: "Michael Johnson",
      role: "Shipping Coordinator",
      startDate: "Dec 18, 2024",
      completedTasks: 38,
      totalTasks: 40,
      status: "on-track" as const,
    },
    {
      id: "4",
      name: "Emily Rodriguez",
      role: "Inventory Specialist",
      startDate: "Jan 22, 2025",
      completedTasks: 15,
      totalTasks: 40,
      status: "overdue" as const,
    },
  ]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">
              Onboarding Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Track and manage new hire onboarding progress
            </p>
          </div>
          <Button data-testid="button-add-newhire">
            <Users className="h-4 w-4 mr-2" />
            Add New Hire
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard title="Active New Hires" value={newHires.length} icon={Users} variant="default" />
          <StatsCard title="Tasks Due Today" value={12} icon={Clock} variant="warning" />
          <StatsCard title="Overdue Tasks" value={3} icon={AlertCircle} variant="danger" />
          <StatsCard title="Completed This Week" value={45} icon={CheckCircle2} variant="success" />
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Active New Hires</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newHires.map((hire) => (
              <NewHireCard
                key={hire.id}
                {...hire}
                onViewDetails={() => console.log(`View details for ${hire.name}`)}
                onSendReminder={() => console.log(`Send reminder to ${hire.name}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
