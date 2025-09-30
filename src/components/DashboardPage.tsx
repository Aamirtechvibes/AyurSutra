import { Calendar, Users, Activity, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { ProfileWellnessCard } from "./ProfileWellnessCard";
import { RecommendationsCard } from "./RecommendationsCard";

interface DashboardPageProps {
  onNavigate: (page: string) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const stats = [
    {
      title: "Total Patients",
      value: "24",
      change: "+12% from last month",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Active Therapies",
      value: "8",
      change: "Currently ongoing",
      icon: Activity,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      title: "Appointments Today",
      value: "6",
      change: "3 completed, 3 upcoming",
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      title: "Completion Rate",
      value: "94%",
      change: "+5% improvement",
      icon: TrendingUp,
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    }
  ];

  const recentActivities = [
    {
      patient: "Rajesh Kumar",
      therapy: "Abhyanga",
      action: "Completed session 3/6",
      time: "2 hours ago"
    },
    {
      patient: "Priya Sharma",
      therapy: "Shirodhara",
      action: "Booked new therapy package",
      time: "5 hours ago"
    },
    {
      patient: "Amit Patel",
      therapy: "Panchakarma",
      action: "Started therapy program",
      time: "1 day ago"
    }
  ];

  const upcomingTherapies = [
    {
      patient: "Meera Reddy",
      therapy: "Shirodhara (Oil Pouring)",
      time: "10:00 AM",
      session: "5/10",
      progress: 50
    },
    {
      patient: "Sanjay Gupta",
      therapy: "Panchakarma Package",
      time: "03:00 PM",
      session: "3/7",
      progress: 43
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/30 to-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl text-[#1e293b] mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600">
            Welcome back! Here's your wellness center overview
          </p>
        </div>

        {/* Profile & Recommendations Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ProfileWellnessCard />
          <RecommendationsCard />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm text-gray-600">
                      {stat.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <Icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl text-[#1e293b] mb-1">
                    {stat.value}
                  </div>
                  <p className="text-sm text-gray-600">{stat.change}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="text-[#1e293b]">Today's Schedule</CardTitle>
              <CardDescription>Upcoming therapy sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingTherapies.map((therapy, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-[#1e293b]">{therapy.patient}</h4>
                        <p className="text-sm text-gray-600">{therapy.therapy}</p>
                      </div>
                      <span className="text-sm bg-white px-3 py-1 rounded-full border border-green-200">
                        {therapy.time}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Progress</span>
                        <span className="text-[#1e293b]">Session {therapy.session}</span>
                      </div>
                      <Progress value={therapy.progress} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
              <Button
                className="w-full mt-4 bg-[#16a34a] hover:bg-[#15803d] text-white"
                onClick={() => onNavigate("hospital")}
              >
                View Full Schedule
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-[#1e293b]">Recent Activity</CardTitle>
              <CardDescription>Latest updates from your center</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm text-[#1e293b]">
                        <strong>{activity.patient}</strong> - {activity.therapy}
                      </p>
                      <p className="text-sm text-gray-600">{activity.action}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full mt-4 border-green-200 text-green-700 hover:bg-green-50"
                onClick={() => onNavigate("patients")}
              >
                View All Patients
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white border-none">
          <CardContent className="py-8">
            <div className="text-center">
              <h3 className="text-2xl mb-2">Ready to Book a New Session?</h3>
              <p className="text-green-50 mb-6">
                Schedule therapy appointments for your patients
              </p>
              <Button
                size="lg"
                onClick={() => onNavigate("appointments")}
                className="bg-white text-green-600 hover:bg-green-50"
              >
                Book Appointment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}