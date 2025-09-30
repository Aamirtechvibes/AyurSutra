import { useState } from "react";
import { Calendar, Clock, IndianRupee, Check, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { toast } from "sonner@2.0.3";

interface AppointmentsPageProps {
  onNavigate: (page: string) => void;
}

interface Therapy {
  id: string;
  name: string;
  duration: number;
  sessions: number;
  price: number;
  description: string;
  benefits: string[];
}

interface Booking {
  id: string;
  therapyId: string;
  therapyName: string;
  date: Date;
  time: string;
  completed: boolean;
  totalSessions: number;
  completedSessions: number;
}

const therapies: Therapy[] = [
  {
    id: "1",
    name: "Abhyanga (Oil Massage)",
    duration: 60,
    sessions: 6,
    price: 4000,
    description: "Traditional full-body oil massage for deep relaxation and detoxification",
    benefits: ["Improves circulation", "Reduces stress", "Detoxifies body", "Nourishes skin"]
  },
  {
    id: "2",
    name: "Shirodhara (Oil Pouring)",
    duration: 45,
    sessions: 10,
    price: 8000,
    description: "Gentle stream of warm oil on forehead for mental clarity",
    benefits: ["Calms nervous system", "Improves sleep", "Reduces anxiety", "Mental clarity"]
  },
  {
    id: "3",
    name: "Panchakarma Package",
    duration: 60,
    sessions: 7,
    price: 5000,
    description: "Comprehensive detoxification and rejuvenation program",
    benefits: ["Full body detox", "Immune boost", "Energy restoration", "Balance doshas"]
  }
];

const availableTimeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

export function AppointmentsPage({ onNavigate }: AppointmentsPageProps) {
  const [selectedTherapy, setSelectedTherapy] = useState<Therapy | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [showCalendar, setShowCalendar] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "b1",
      therapyId: "1",
      therapyName: "Abhyanga (Oil Massage)",
      date: new Date(2025, 9, 5),
      time: "10:00 AM",
      completed: true,
      totalSessions: 6,
      completedSessions: 3
    }
  ]);

  const handleTherapySelect = (therapy: Therapy) => {
    setSelectedTherapy(therapy);
    setShowCalendar(true);
    setSelectedDate(undefined);
    setSelectedTime("");
  };

  const handleBooking = () => {
    if (selectedTherapy && selectedDate && selectedTime) {
      const newBooking: Booking = {
        id: `b${Date.now()}`,
        therapyId: selectedTherapy.id,
        therapyName: selectedTherapy.name,
        date: selectedDate,
        time: selectedTime,
        completed: false,
        totalSessions: selectedTherapy.sessions,
        completedSessions: 0
      };
      
      setBookings([...bookings, newBooking]);
      setShowCalendar(false);
      setShowConfirmation(true);
      
      toast.success("Booking Confirmed!", {
        description: `Your ${selectedTherapy.name} session is booked for ${selectedDate.toLocaleDateString()} at ${selectedTime}`
      });

      // Reset selections
      setTimeout(() => {
        setShowConfirmation(false);
        setSelectedTherapy(null);
        setSelectedDate(undefined);
        setSelectedTime("");
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl text-[#1e293b] mb-2">
            Appointments & Therapies
          </h1>
          <p className="text-gray-600">
            Select a therapy and book your wellness session
          </p>
        </div>

        {/* Wellness Dashboard */}
        {bookings.length > 0 && (
          <Card className="mb-8 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
            <CardHeader>
              <CardTitle className="text-[#1e293b]">Your Wellness Journey</CardTitle>
              <CardDescription>Track your therapy progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bookings.map((booking) => {
                  const progress = (booking.completedSessions / booking.totalSessions) * 100;
                  return (
                    <div key={booking.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-[#1e293b]">{booking.therapyName}</p>
                          <p className="text-sm text-gray-600">
                            {booking.completedSessions} of {booking.totalSessions} sessions completed
                          </p>
                        </div>
                        <Badge variant={booking.completed ? "default" : "secondary"} className="bg-green-100 text-green-700">
                          {progress.toFixed(0)}%
                        </Badge>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Therapy Selection */}
        <div className="mb-8">
          <h2 className="text-2xl text-[#1e293b] mb-6">Select a Therapy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {therapies.map((therapy) => (
              <Card
                key={therapy.id}
                className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 hover:border-green-200"
                onClick={() => handleTherapySelect(therapy)}
              >
                <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-t-lg">
                  <CardTitle className="text-[#1e293b]">{therapy.name}</CardTitle>
                  <CardDescription>{therapy.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Clock className="h-4 w-4 text-green-600" />
                      <span className="text-sm">{therapy.duration} mins</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar className="h-4 w-4 text-green-600" />
                      <span className="text-sm">{therapy.sessions} sessions</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#1e293b]">
                      <IndianRupee className="h-5 w-5 text-green-600" />
                      <span className="text-lg">{therapy.price.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm text-gray-600 mb-2">Benefits:</p>
                    <div className="flex flex-wrap gap-2">
                      {therapy.benefits.slice(0, 3).map((benefit, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs bg-green-50 text-green-700">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full mt-4 bg-[#16a34a] hover:bg-[#15803d] text-white"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTherapySelect(therapy);
                    }}
                  >
                    Book Now
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Calendar Dialog */}
        <Dialog open={showCalendar} onOpenChange={setShowCalendar}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="text-[#1e293b]">
                Book {selectedTherapy?.name}
              </DialogTitle>
              <DialogDescription>
                Select your preferred date and time slot
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
              {/* Calendar */}
              <div className="w-full max-w-full overflow-hidden">
                <h3 className="mb-3 text-[#1e293b]">Select Date</h3>
                <div className="flex justify-center">
                  <CalendarComponent
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-md border border-green-200"
                  />
                </div>
              </div>
              
              {/* Time Slots */}
              <div>
                <h3 className="mb-3 text-[#1e293b]">Select Time</h3>
                <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto">
                  {availableTimeSlots.map((time) => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? "default" : "outline"}
                      className={selectedTime === time ? "bg-[#16a34a] hover:bg-[#15803d]" : "hover:border-green-200"}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Summary */}
            {selectedDate && selectedTime && (
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="mb-2 text-[#1e293b]">Booking Summary</h3>
                <div className="space-y-1 text-sm text-gray-700">
                  <p><strong>Therapy:</strong> {selectedTherapy?.name}</p>
                  <p><strong>Date:</strong> {selectedDate.toLocaleDateString('en-IN', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</p>
                  <p><strong>Time:</strong> {selectedTime}</p>
                  <p><strong>Duration:</strong> {selectedTherapy?.duration} minutes</p>
                  <p><strong>Total Sessions:</strong> {selectedTherapy?.sessions}</p>
                  <p><strong>Total Amount:</strong> ₹{selectedTherapy?.price.toLocaleString()}</p>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowCalendar(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-[#16a34a] hover:bg-[#15803d] text-white"
                onClick={handleBooking}
                disabled={!selectedDate || !selectedTime}
              >
                Confirm Booking
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Confirmation Dialog */}
        <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
          <DialogContent className="max-w-md">
            <div className="text-center py-6">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <DialogTitle className="text-2xl text-[#1e293b] mb-2">
                Booking Confirmed!
              </DialogTitle>
              <DialogDescription className="text-base">
                Your therapy session has been successfully booked. You will receive a confirmation message shortly.
              </DialogDescription>
              <Button
                className="mt-6 bg-[#16a34a] hover:bg-[#15803d] text-white"
                onClick={() => onNavigate("hospital")}
              >
                View My Schedule
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}