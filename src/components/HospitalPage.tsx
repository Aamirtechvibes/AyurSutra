import { useState } from "react";
import { Calendar, Clock, Trash2, Plus, TrendingUp, CheckCircle2, CalendarDays } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { toast } from "sonner@2.0.3";

interface HospitalPageProps {
  onNavigate: (page: string) => void;
}

interface SessionSchedule {
  id: string;
  therapyName: string;
  patientName: string;
  date: Date;
  time: string;
  duration: number;
  status: "upcoming" | "completed" | "cancelled";
  sessionNumber: number;
  totalSessions: number;
}

export function HospitalPage({ onNavigate }: HospitalPageProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState<SessionSchedule | null>(null);
  const [sessions, setSessions] = useState<SessionSchedule[]>([
    {
      id: "s1",
      therapyName: "Abhyanga (Oil Massage)",
      patientName: "Rajesh Kumar",
      date: new Date(2025, 9, 1),
      time: "10:00 AM",
      duration: 60,
      status: "completed",
      sessionNumber: 1,
      totalSessions: 6
    },
    {
      id: "s2",
      therapyName: "Shirodhara (Oil Pouring)",
      patientName: "Priya Sharma",
      date: new Date(2025, 9, 1),
      time: "11:00 AM",
      duration: 45,
      status: "completed",
      sessionNumber: 2,
      totalSessions: 10
    },
    {
      id: "s3",
      therapyName: "Panchakarma Package",
      patientName: "Amit Patel",
      date: new Date(2025, 9, 2),
      time: "09:00 AM",
      duration: 60,
      status: "upcoming",
      sessionNumber: 1,
      totalSessions: 7
    },
    {
      id: "s4",
      therapyName: "Abhyanga (Oil Massage)",
      patientName: "Rajesh Kumar",
      date: new Date(2025, 9, 2),
      time: "02:00 PM",
      duration: 60,
      status: "upcoming",
      sessionNumber: 2,
      totalSessions: 6
    },
    {
      id: "s5",
      therapyName: "Shirodhara (Oil Pouring)",
      patientName: "Meera Reddy",
      date: new Date(2025, 9, 3),
      time: "10:00 AM",
      duration: 45,
      status: "upcoming",
      sessionNumber: 5,
      totalSessions: 10
    },
    {
      id: "s6",
      therapyName: "Panchakarma Package",
      patientName: "Sanjay Gupta",
      date: new Date(2025, 9, 3),
      time: "03:00 PM",
      duration: 60,
      status: "upcoming",
      sessionNumber: 3,
      totalSessions: 7
    }
  ]);

  const handleDeleteSession = (session: SessionSchedule) => {
    setSelectedSession(session);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedSession) {
      setSessions(sessions.filter(s => s.id !== selectedSession.id));
      toast.success("Session Deleted", {
        description: `${selectedSession.therapyName} session has been removed from the schedule.`
      });
      setDeleteDialogOpen(false);
      setSelectedSession(null);
    }
  };

  const handleAddTherapy = () => {
    toast.info("Add Therapy", {
      description: "This feature will allow you to add new therapy sessions to the schedule."
    });
  };

  const handleMarkComplete = (sessionId: string) => {
    setSessions(sessions.map(s => 
      s.id === sessionId ? { ...s, status: "completed" as const } : s
    ));
    toast.success("Session Marked Complete", {
      description: "The therapy session has been marked as completed."
    });
  };

  const upcomingSessions = sessions.filter(s => s.status === "upcoming");
  const completedSessions = sessions.filter(s => s.status === "completed");
  const totalBookings = sessions.length;
  const completedCount = completedSessions.length;

  const groupSessionsByDate = (sessionList: SessionSchedule[]) => {
    const grouped: { [key: string]: SessionSchedule[] } = {};
    sessionList.forEach(session => {
      const dateKey = session.date.toLocaleDateString('en-IN', { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric',
        year: 'numeric'
      });
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(session);
    });
    return grouped;
  };

  const upcomingGrouped = groupSessionsByDate(upcomingSessions);
  const completedGrouped = groupSessionsByDate(completedSessions);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 to-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl text-[#1e293b] mb-2">
            Hospital Management
          </h1>
          <p className="text-gray-600">
            Manage therapy sessions and view analytics
          </p>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                Total Bookings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-[#1e293b]">{totalBookings}</div>
              <p className="text-sm text-gray-600 mt-1">All therapy sessions</p>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-sky-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Completed Therapies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-[#1e293b]">{completedCount}</div>
              <p className="text-sm text-gray-600 mt-1">Successfully completed</p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Completion Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-[#1e293b]">
                {totalBookings > 0 ? Math.round((completedCount / totalBookings) * 100) : 0}%
              </div>
              <p className="text-sm text-gray-600 mt-1">Overall performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Add Therapy Button */}
        <div className="mb-6">
          <Button
            onClick={handleAddTherapy}
            className="bg-[#16a34a] hover:bg-[#15803d] text-white"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add New Therapy Session
          </Button>
        </div>

        {/* Schedule Tabs */}
        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="upcoming">
              Upcoming ({upcomingSessions.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({completedCount})
            </TabsTrigger>
          </TabsList>

          {/* Upcoming Sessions */}
          <TabsContent value="upcoming" className="space-y-6">
            {Object.keys(upcomingGrouped).length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No upcoming sessions scheduled</p>
                  <Button
                    className="mt-4 bg-[#16a34a] hover:bg-[#15803d] text-white"
                    onClick={() => onNavigate("appointments")}
                  >
                    Book a Session
                  </Button>
                </CardContent>
              </Card>
            ) : (
              Object.entries(upcomingGrouped).map(([date, daySessions]) => (
                <Card key={date}>
                  <CardHeader>
                    <CardTitle className="text-[#1e293b] flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-green-600" />
                      {date}
                    </CardTitle>
                    <CardDescription>{daySessions.length} sessions scheduled</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {daySessions.map((session) => (
                        <div
                          key={session.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white border border-gray-200 rounded-lg hover:border-green-200 hover:shadow-md transition-all"
                        >
                          <div className="flex-1">
                            <div className="flex items-start gap-3">
                              <div className="flex-1">
                                <h4 className="text-[#1e293b] mb-1">
                                  {session.therapyName}
                                </h4>
                                <p className="text-sm text-gray-600 mb-2">
                                  Patient: {session.patientName}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  <Badge variant="secondary" className="text-xs">
                                    <Clock className="h-3 w-3 mr-1" />
                                    {session.time}
                                  </Badge>
                                  <Badge variant="secondary" className="text-xs">
                                    {session.duration} mins
                                  </Badge>
                                  <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                                    Session {session.sessionNumber}/{session.totalSessions}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleMarkComplete(session.id)}
                              className="border-green-200 text-green-700 hover:bg-green-50"
                            >
                              <CheckCircle2 className="h-4 w-4 mr-1" />
                              Complete
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteSession(session)}
                              className="border-red-200 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Completed Sessions */}
          <TabsContent value="completed" className="space-y-6">
            {Object.keys(completedGrouped).length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <CheckCircle2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No completed sessions yet</p>
                </CardContent>
              </Card>
            ) : (
              Object.entries(completedGrouped).map(([date, daySessions]) => (
                <Card key={date} className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-[#1e293b] flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-green-600" />
                      {date}
                    </CardTitle>
                    <CardDescription>{daySessions.length} sessions completed</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {daySessions.map((session) => (
                        <div
                          key={session.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-green-50/50 border border-green-200 rounded-lg"
                        >
                          <div className="flex-1">
                            <div className="flex items-start gap-3">
                              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                              <div className="flex-1">
                                <h4 className="text-[#1e293b] mb-1">
                                  {session.therapyName}
                                </h4>
                                <p className="text-sm text-gray-600 mb-2">
                                  Patient: {session.patientName}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  <Badge variant="secondary" className="text-xs bg-white">
                                    <Clock className="h-3 w-3 mr-1" />
                                    {session.time}
                                  </Badge>
                                  <Badge variant="secondary" className="text-xs bg-white">
                                    {session.duration} mins
                                  </Badge>
                                  <Badge className="text-xs bg-green-600">
                                    Session {session.sessionNumber}/{session.totalSessions}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteSession(session)}
                            className="border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Therapy Session</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this therapy session? This action cannot be undone.
                {selectedSession && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-md">
                    <p className="text-sm text-gray-700">
                      <strong>Therapy:</strong> {selectedSession.therapyName}
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Patient:</strong> {selectedSession.patientName}
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Date:</strong> {selectedSession.date.toLocaleDateString()} at {selectedSession.time}
                    </p>
                  </div>
                )}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}