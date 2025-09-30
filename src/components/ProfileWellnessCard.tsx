import { Target, Calendar, TrendingUp } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import profileImage from "figma:asset/9ee204461c97dec5040de077eb1eecce475384a0.png";

interface ProfileWellnessCardProps {
  name?: string;
  dosha?: string;
  wellnessScore?: number;
  goals?: { completed: number; total: number };
  streak?: number;
  progress?: number;
}

export function ProfileWellnessCard({
  name = "Priya Sharma",
  dosha = "Vata-Pitta Dosha",
  wellnessScore = 87,
  goals = { completed: 8, total: 12 },
  streak = 15,
  progress = 73
}: ProfileWellnessCardProps) {
  return (
    <Card className="border-green-200 bg-gradient-to-br from-green-50/50 to-emerald-50/30">
      <CardContent className="p-4 sm:p-6">
        {/* Profile Header */}
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
          <div className="relative flex-shrink-0">
            <Avatar className="h-14 w-14 sm:h-16 sm:w-16 border-2 border-green-200">
              <AvatarImage src={profileImage} alt={name} />
              <AvatarFallback className="bg-green-100 text-green-700">
                {name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-[#1e293b] mb-0.5 truncate">{name}</h3>
            <p className="text-xs sm:text-sm text-gray-600 truncate">{dosha}</p>
          </div>
          
          <div className="text-right flex-shrink-0">
            <div className="text-2xl sm:text-3xl text-green-600">{wellnessScore}</div>
            <p className="text-xs text-gray-600 whitespace-nowrap">Wellness Score</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-green-100/50 rounded-lg">
            <div className="w-10 h-10 mx-auto mb-2 bg-green-200/50 rounded-full flex items-center justify-center">
              <Target className="h-5 w-5 text-green-600" />
            </div>
            <p className="text-xs text-gray-600 mb-1">Goals</p>
            <p className="text-[#1e293b]">{goals.completed}/{goals.total}</p>
          </div>

          <div className="text-center p-3 bg-yellow-100/50 rounded-lg">
            <div className="w-10 h-10 mx-auto mb-2 bg-yellow-200/50 rounded-full flex items-center justify-center">
              <Calendar className="h-5 w-5 text-yellow-600" />
            </div>
            <p className="text-xs text-gray-600 mb-1">Streak</p>
            <p className="text-[#1e293b]">{streak} days</p>
          </div>

          <div className="text-center p-3 bg-blue-100/50 rounded-lg">
            <div className="w-10 h-10 mx-auto mb-2 bg-blue-200/50 rounded-full flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
            <p className="text-xs text-gray-600 mb-1">Progress</p>
            <p className="text-[#1e293b]">{progress}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}