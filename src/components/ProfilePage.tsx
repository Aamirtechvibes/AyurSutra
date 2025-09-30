import { Mail, Phone, Calendar as CalendarIcon, MapPin, Edit, Save } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { ProfileWellnessCard } from "./ProfileWellnessCard";
import { RecommendationsCard } from "./RecommendationsCard";
import { useState } from "react";

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Priya Sharma",
    email: "priya.sharma@email.com",
    phone: "+91 98765 43211",
    dosha: "Vata-Pitta Dosha",
    address: "Mumbai, Maharashtra",
    joinedDate: "Aug 20, 2025",
    notes: "Prefers morning sessions. Sensitive to strong oils."
  });

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to a backend
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/30 to-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl text-[#1e293b] mb-2">
            My Profile
          </h1>
          <p className="text-gray-600">
            Manage your personal information and wellness journey
          </p>
        </div>

        {/* Profile Wellness Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <ProfileWellnessCard
              name={profile.name}
              dosha={profile.dosha}
              wellnessScore={87}
              goals={{ completed: 8, total: 12 }}
              streak={15}
              progress={73}
            />
          </div>
          
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50/30 to-sky-50/20">
            <CardHeader>
              <CardTitle className="text-[#1e293b]">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Sessions</span>
                <span className="text-[#1e293b]">24</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Active Therapies</span>
                <span className="text-[#1e293b]">2</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Next Appointment</span>
                <span className="text-sm text-[#1e293b]">Oct 1, 10:00 AM</span>
              </div>
              <Button
                className="w-full bg-[#16a34a] hover:bg-[#15803d] text-white mt-4"
                onClick={() => onNavigate("appointments")}
              >
                Book New Session
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Personal Information */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-[#1e293b]">Personal Information</CardTitle>
                    <CardDescription>Your account details and preferences</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    className={isEditing ? "bg-green-50 border-green-200 text-green-700" : ""}
                  >
                    {isEditing ? (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Save
                      </>
                    ) : (
                      <>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          id="name"
                          value={profile.name}
                          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                          disabled={!isEditing}
                          className={!isEditing ? "bg-gray-50" : ""}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dosha">Constitution (Dosha)</Label>
                      <Input
                        id="dosha"
                        value={profile.dosha}
                        onChange={(e) => setProfile({ ...profile, dosha: e.target.value })}
                        disabled={!isEditing}
                        className={!isEditing ? "bg-gray-50" : ""}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                          disabled={!isEditing}
                          className={`pl-10 ${!isEditing ? "bg-gray-50" : ""}`}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          id="phone"
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          disabled={!isEditing}
                          className={`pl-10 ${!isEditing ? "bg-gray-50" : ""}`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="address"
                        value={profile.address}
                        onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                        disabled={!isEditing}
                        className={`pl-10 ${!isEditing ? "bg-gray-50" : ""}`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Medical Notes & Preferences</Label>
                    <Textarea
                      id="notes"
                      value={profile.notes}
                      onChange={(e) => setProfile({ ...profile, notes: e.target.value })}
                      disabled={!isEditing}
                      className={`min-h-[100px] ${!isEditing ? "bg-gray-50" : ""}`}
                      placeholder="Any allergies, preferences, or special considerations..."
                    />
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CalendarIcon className="h-4 w-4" />
                      <span>Member since {profile.joinedDate}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Therapy History */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[#1e293b]">Recent Therapy History</CardTitle>
                <CardDescription>Your completed and ongoing treatments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { therapy: "Abhyanga (Oil Massage)", status: "In Progress", sessions: "3/6", date: "Started Sep 15" },
                    { therapy: "Shirodhara (Oil Pouring)", status: "Completed", sessions: "10/10", date: "Completed Aug 30" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="text-sm text-[#1e293b]">{item.therapy}</h4>
                        <p className="text-xs text-gray-600">{item.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-[#1e293b]">{item.sessions}</p>
                        <p className={`text-xs ${item.status === "Completed" ? "text-green-600" : "text-blue-600"}`}>
                          {item.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 border-green-200 text-green-700 hover:bg-green-50"
                  onClick={() => onNavigate("hospital")}
                >
                  View Full History
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <div>
            <RecommendationsCard />
          </div>
        </div>
      </div>
    </div>
  );
}