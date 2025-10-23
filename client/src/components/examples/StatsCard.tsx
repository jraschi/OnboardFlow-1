import { StatsCard } from "../StatsCard";
import { Users, CheckCircle2, AlertCircle, Clock } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Active New Hires" value={8} icon={Users} variant="default" />
        <StatsCard title="Tasks Due Today" value={12} icon={Clock} variant="warning" />
        <StatsCard title="Overdue Tasks" value={3} icon={AlertCircle} variant="danger" />
        <StatsCard title="Completed This Week" value={45} icon={CheckCircle2} variant="success" />
      </div>
    </div>
  );
}
