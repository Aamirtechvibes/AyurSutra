import { Search, UserCircle2, Phone, Mail, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { useState } from "react";

interface PatientsPageProps {
  onNavigate: (page: string) => void;
}

interface Patient {
  id: string;
  name: string;
  phone: string;
  email: string;
  activeTherapies: number;
  nextAppointment: string;
  status: "active" | "inactive";
  joinedDate: string;
}

const patients: Patient[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    email: "rajesh.kumar@email.com",
    activeTherapies: 2,
    nextAppointment: "Oct 2, 2025 - 02:00 PM",
    status: "active",
    joinedDate: "Sep 15, 2025"
  },
  {
    id: "2",
    name: "Priya Sharma",
    phone: "+91 98765 43211",
    email: "priya.sharma@email.com",
    activeTherapies: 1,
    nextAppointment: "Oct 1, 2025 - 11:00 AM",
    status: "active",
    joinedDate: "Aug 20, 2025"
  },
  {
    id: "3",
    name: "Amit Patel",
    phone: "+91 98765 43212",
    email: "amit.patel@email.com",
    activeTherapies: 1,
    nextAppointment: "Oct 2, 2025 - 09:00 AM",
    status: "active",
    joinedDate: "Sep 28, 2025"
  },
  {
    id: "4",
    name: "Meera Reddy",
    phone: "+91 98765 43213",
    email: "meera.reddy@email.com",
    activeTherapies: 1,
    nextAppointment: "Oct 3, 2025 - 10:00 AM",
    status: "active",
    joinedDate: "Sep 10, 2025"
  },
  {
    id: "5",
    name: "Sanjay Gupta",
    phone: "+91 98765 43214",
    email: "sanjay.gupta@email.com",
    activeTherapies: 1,
    nextAppointment: "Oct 3, 2025 - 03:00 PM",
    status: "active",
    joinedDate: "Sep 5, 2025"
  },
  {
    id: "6",
    name: "Anita Desai",
    phone: "+91 98765 43215",
    email: "anita.desai@email.com",
    activeTherapies: 0,
    nextAppointment: "Not scheduled",
    status: "inactive",
    joinedDate: "Aug 1, 2025"
  }
];

export function PatientsPage({ onNavigate }: PatientsPageProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.phone.includes(searchQuery)
  );

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 to-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl text-[#1e293b] mb-2">
            Patients
          </h1>
          <p className="text-gray-600">
            Manage and view all patient information
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search patients by name, email, or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">Total Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-[#1e293b]">{patients.length}</div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-sky-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">Active Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-[#1e293b]">
                {patients.filter(p => p.status === "active").length}
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">Active Therapies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl text-[#1e293b]">
                {patients.reduce((sum, p) => sum + p.activeTherapies, 0)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patients List */}
        <div className="space-y-4">
          {filteredPatients.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <UserCircle2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No patients found</p>
              </CardContent>
            </Card>
          ) : (
            filteredPatients.map((patient) => (
              <Card key={patient.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Patient Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <Avatar className="h-12 w-12 bg-green-100">
                        <AvatarFallback className="text-green-700">
                          {getInitials(patient.name)}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-[#1e293b] mb-1">{patient.name}</h3>
                            <Badge 
                              variant={patient.status === "active" ? "default" : "secondary"}
                              className={patient.status === "active" ? "bg-green-100 text-green-700" : ""}
                            >
                              {patient.status === "active" ? "Active" : "Inactive"}
                            </Badge>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="h-4 w-4" />
                            <span>{patient.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Mail className="h-4 w-4" />
                            <span className="truncate">{patient.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <span>Joined: {patient.joinedDate}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stats & Actions */}
                    <div className="lg:border-l lg:pl-6 space-y-4 lg:min-w-[280px]">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-2xl text-[#1e293b]">
                            {patient.activeTherapies}
                          </div>
                          <p className="text-xs text-gray-600 mt-1">Active Therapies</p>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-sm text-[#1e293b] break-words">
                            {patient.nextAppointment.split(" - ")[0]}
                          </div>
                          <p className="text-xs text-gray-600 mt-1">Next Visit</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 border-green-200 text-green-700 hover:bg-green-50"
                          onClick={() => onNavigate("appointments")}
                        >
                          Book Session
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}