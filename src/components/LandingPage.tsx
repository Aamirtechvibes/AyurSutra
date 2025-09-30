import { Sparkles, Leaf, Heart, Timer } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import logo from "figma:asset/6f3dda0734043b14234baf03ab4eed81553d0e77.png";

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

const therapies = [
  {
    icon: Sparkles,
    title: "Abhyanga",
    description: "Traditional Ayurvedic oil massage therapy for deep relaxation and detoxification",
    color: "bg-green-50 text-green-600"
  },
  {
    icon: Heart,
    title: "Shirodhara",
    description: "Gentle stream of warm oil on forehead for mental clarity and stress relief",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: Leaf,
    title: "Panchakarma",
    description: "Comprehensive detoxification and rejuvenation program for complete wellness",
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    icon: Timer,
    title: "Customized Plans",
    description: "Personalized therapy sessions tailored to your unique constitution",
    color: "bg-amber-50 text-amber-600"
  }
];

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-green-50 via-white to-white py-16 sm:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#16a34a0a_1px,transparent_1px),linear-gradient(to_bottom,#16a34a0a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <img src={logo} alt="AyurSutra" className="h-20 sm:h-28" />
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6 text-[#1e293b]">
              Experience Authentic
              <span className="block text-[#16a34a] mt-2">Panchakarma Healing</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Transform your well-being with ancient Ayurvedic wisdom. Personalized Panchakarma therapies designed for your unique path to wellness.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => onNavigate("appointments")}
                className="bg-[#16a34a] hover:bg-[#15803d] text-white px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Book Your Session
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onNavigate("hospital")}
                className="border-[#16a34a] text-[#16a34a] hover:bg-green-50 px-8 py-6 rounded-xl"
              >
                View Schedule
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Therapies Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4 text-[#1e293b]">
              Our Panchakarma Therapies
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover the transformative power of traditional Ayurvedic treatments, 
              each carefully designed to restore balance and promote holistic wellness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {therapies.map((therapy, index) => {
              const Icon = therapy.icon;
              return (
                <Card 
                  key={index}
                  className="border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                  onClick={() => onNavigate("appointments")}
                >
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl ${therapy.color} flex items-center justify-center mb-4`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-[#1e293b]">{therapy.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {therapy.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl mb-4 text-white">
              Begin Your Wellness Journey Today
            </h2>
            <p className="text-lg text-green-50 mb-8">
              Take the first step towards holistic health with personalized Panchakarma therapy sessions.
            </p>
            <Button
              size="lg"
              onClick={() => onNavigate("appointments")}
              className="bg-white text-green-600 hover:bg-green-50 px-8 py-6 rounded-xl shadow-lg"
            >
              Book Appointment Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}