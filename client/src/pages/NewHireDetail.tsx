import { useState } from "react";
import { ArrowLeft, Calendar, Mail, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProgressBar } from "@/components/ProgressBar";
import { TaskGroup } from "@/components/TaskGroup";
import { ReviewForm } from "@/components/ReviewForm";

export default function NewHireDetail() {
  //todo: remove mock functionality
  const employeeName = "John Martinez";
  const employeeRole = "Warehouse Associate";
  const startDate = new Date(2025, 0, 15);

  interface Task {
    id: string;
    title: string;
    description?: string;
    responsible: string;
    dueDate?: Date;
    completed: boolean;
    completedAt?: Date;
    isOverdue?: boolean;
  }

  interface TaskGroup {
    id: string;
    title: string;
    description?: string;
    tasks: Task[];
  }

  const [taskGroups, setTaskGroups] = useState<TaskGroup[]>([
    {
      id: "pre-start",
      title: "Pre-Start (Before Day 1)",
      description: "Ensure readiness and smooth first day",
      tasks: [
        {
          id: "pre-1",
          title: "Background checks and employment paperwork",
          responsible: "HR",
          completed: true,
          completedAt: new Date(2025, 0, 10, 14, 30),
        },
        {
          id: "pre-2",
          title: "Setup uniforms, ID badges, access cards, and locker assignments",
          responsible: "Hiring Manager",
          completed: true,
          completedAt: new Date(2025, 0, 12, 9, 15),
        },
        {
          id: "pre-3",
          title: "Prepare workstation or desk area (computer, PPE, tools)",
          responsible: "Hiring Manager",
          completed: true,
          completedAt: new Date(2025, 0, 13, 16, 45),
        },
        {
          id: "pre-4",
          title: "Assign a mentor or buddy for the first week",
          responsible: "Hiring Manager",
          completed: true,
          completedAt: new Date(2025, 0, 14, 11, 0),
        },
      ],
    },
    {
      id: "day-1-3",
      title: "Day 1-3 Orientation & Safety",
      description: "Introduce the company, culture, and basic operations",
      tasks: [
        {
          id: "d1-1",
          title: "I9 - Time Sensitive",
          description: "Ensures that the new hire I9 is completed immediately",
          responsible: "Hiring Manager",
          dueDate: new Date(2025, 0, 15),
          completed: true,
          completedAt: new Date(2025, 0, 15, 9, 0),
        },
        {
          id: "d1-2",
          title: "Complete direct deposit, benefits, ADP setup",
          responsible: "HR",
          completed: true,
          completedAt: new Date(2025, 0, 15, 10, 30),
        },
        {
          id: "d1-3",
          title: "Review / Sign policies: attendance, safety, dress code",
          responsible: "Hiring Manager",
          completed: true,
          completedAt: new Date(2025, 0, 15, 11, 15),
        },
        {
          id: "d1-4",
          title: "Welcome & Overview - company history, mission, core values",
          description: "Next Person Theory, Operational Pillars of Safety, Service, Cost, & Culture",
          responsible: "Hiring Manager",
          completed: true,
          completedAt: new Date(2025, 0, 15, 13, 30),
        },
        {
          id: "d1-5",
          title: "Safety Training - Facility tour",
          description: "Tour emphasizing emergency exits, first aid, and PPE. Safety protocols: lifting techniques, equipment use, lockout/tagout",
          responsible: "Safety Leader",
          completed: true,
          completedAt: new Date(2025, 0, 16, 10, 0),
        },
        {
          id: "d1-6",
          title: "Blue Volt training initiation",
          responsible: "Hiring Manager",
          completed: false,
          dueDate: new Date(2025, 0, 17),
        },
      ],
    },
    {
      id: "week-1",
      title: "Week 1 - Role Training & Integration",
      description: "Learn job responsibilities, tools, and workflow",
      tasks: [
        {
          id: "w1-1",
          title: "Role-Specific Training",
          description: "Picking/packing processes, inventory management, shipping procedures. Use of scanners, forklifts, WMS",
          responsible: "Buddy",
          completed: false,
          dueDate: new Date(2025, 0, 19),
        },
        {
          id: "w1-2",
          title: "Shadowing & Practice",
          description: "Work alongside mentor or experienced teammate",
          responsible: "Team Member",
          completed: false,
        },
        {
          id: "w1-3",
          title: "Performance & Expectations Review",
          description: "Review KPIs: accuracy, productivity, safety. Discuss daily/weekly goals",
          responsible: "Hiring Manager",
          completed: false,
        },
      ],
    },
  ]);

  const totalTasks = taskGroups.reduce((sum, group) => sum + group.tasks.length, 0);
  const completedTasks = taskGroups.reduce(
    (sum, group) => sum + group.tasks.filter((t) => t.completed).length,
    0
  );

  const handleTaskToggle = (groupId: string, taskId: string) => {
    setTaskGroups(
      taskGroups.map((group) =>
        group.id === groupId
          ? {
              ...group,
              tasks: group.tasks.map((task) => {
                if (task.id === taskId) {
                  const newCompleted = !task.completed;
                  if (newCompleted) {
                    return { ...task, completed: true, completedAt: new Date() };
                  } else {
                    const { completedAt, ...rest } = task;
                    return { ...rest, completed: false };
                  }
                }
                return task;
              }),
            }
          : group
      )
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <div>
          <Button variant="ghost" className="mb-4" data-testid="button-back-to-dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>

          <Card>
            <CardHeader>
              <div className="flex items-start gap-6 flex-wrap">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-semibold">
                    JM
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <h1 className="text-2xl font-bold" data-testid="text-employee-name">
                      {employeeName}
                    </h1>
                    <Badge variant="default">On Track</Badge>
                  </div>
                  <p className="text-muted-foreground mb-4" data-testid="text-employee-role">
                    {employeeRole}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Started: {startDate.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>john.martinez@uselectrical.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ProgressBar completed={completedTasks} total={totalTasks} />
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="tasks" className="space-y-6">
          <TabsList data-testid="tabs-list">
            <TabsTrigger value="tasks" data-testid="tab-tasks">Tasks</TabsTrigger>
            <TabsTrigger value="team" data-testid="tab-team">Team Info</TabsTrigger>
            <TabsTrigger value="reviews" data-testid="tab-reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="tasks" className="space-y-4">
            {taskGroups.map((group) => (
              <TaskGroup
                key={group.id}
                title={group.title}
                description={group.description}
                tasks={group.tasks}
                defaultOpen={group.id === "day-1-3"}
                onTaskToggle={(taskId) => handleTaskToggle(group.id, taskId)}
              />
            ))}
          </TabsContent>

          <TabsContent value="team">
            <Card>
              <CardHeader>
                <CardTitle>Team Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span className="font-medium">Hiring Manager</span>
                    </div>
                    <p className="font-medium">Robert Thompson</p>
                    <p className="text-sm text-muted-foreground">robert.thompson@uselectrical.com</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span className="font-medium">Hiring Manager's Manager</span>
                    </div>
                    <p className="font-medium">Jennifer Williams</p>
                    <p className="text-sm text-muted-foreground">jennifer.williams@uselectrical.com</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span className="font-medium">Safety Leader</span>
                    </div>
                    <p className="font-medium">David Anderson</p>
                    <p className="text-sm text-muted-foreground">david.anderson@uselectrical.com</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span className="font-medium">HR Contact</span>
                    </div>
                    <p className="font-medium">Maria Garcia</p>
                    <p className="text-sm text-muted-foreground">maria.garcia@uselectrical.com</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span className="font-medium">Buddy/Mentor</span>
                    </div>
                    <p className="font-medium">Carlos Rodriguez</p>
                    <p className="text-sm text-muted-foreground">carlos.rodriguez@uselectrical.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews">
            <div className="space-y-6">
              <Card className="hover-elevate">
                <CardHeader>
                  <CardTitle>30-Day Review</CardTitle>
                  <p className="text-sm text-muted-foreground">Due: February 14, 2025</p>
                </CardHeader>
                <CardContent>
                  <Button data-testid="button-view-30day-review">View Form</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>60-Day Review</CardTitle>
                  <p className="text-sm text-muted-foreground">Due: March 16, 2025</p>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" disabled>Not Available Yet</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>90-Day Review</CardTitle>
                  <p className="text-sm text-muted-foreground">Due: April 15, 2025</p>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" disabled>Not Available Yet</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
