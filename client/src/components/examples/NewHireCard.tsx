import { NewHireCard } from "../NewHireCard";

export default function NewHireCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl">
        <NewHireCard
          id="1"
          name="John Martinez"
          role="Warehouse Associate"
          startDate="Jan 15, 2025"
          completedTasks={28}
          totalTasks={40}
          status="on-track"
          onViewDetails={() => console.log("View details clicked")}
          onSendReminder={() => console.log("Send reminder clicked")}
        />
        <NewHireCard
          id="2"
          name="Sarah Chen"
          role="Forklift Operator"
          startDate="Jan 8, 2025"
          completedTasks={32}
          totalTasks={40}
          status="needs-attention"
          onViewDetails={() => console.log("View details clicked")}
          onSendReminder={() => console.log("Send reminder clicked")}
        />
        <NewHireCard
          id="3"
          name="Michael Johnson"
          role="Shipping Coordinator"
          startDate="Dec 18, 2024"
          completedTasks={15}
          totalTasks={40}
          status="overdue"
          onViewDetails={() => console.log("View details clicked")}
          onSendReminder={() => console.log("Send reminder clicked")}
        />
      </div>
    </div>
  );
}
