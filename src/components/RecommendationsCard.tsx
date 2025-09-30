import { Star, Clock, ChevronRight, BookOpen, User, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import articleImage from "figma:asset/bfbf6dfd6282b31d9ad04d4f529d8417ccd15f6c.png";

interface Recommendation {
  type: "article" | "practitioner";
  title: string;
  description: string;
  image?: string;
  rating: number;
  meta: string;
  badgeText: string;
  badgeColor: string;
}

const recommendations: Recommendation[] = [
  {
    type: "article",
    title: "Seasonal Detox for Vata Dosha",
    description: "Learn about gentle cleansing practices perfect for your constitution during autumn...",
    image: articleImage,
    rating: 4.8,
    meta: "5 min read",
    badgeText: "article",
    badgeColor: "bg-blue-100 text-blue-700"
  },
  {
    type: "practitioner",
    title: "Dr. Anita Verma",
    description: "Specialized in women's health and hormonal balance through Ayurvedic treatments.",
    rating: 4.9,
    meta: "Available today",
    badgeText: "practitioner",
    badgeColor: "bg-green-100 text-green-700"
  }
];

export function RecommendationsCard() {
  return (
    <Card className="border-purple-200 bg-gradient-to-br from-purple-50/30 to-pink-50/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-[#1e293b] flex items-center gap-2">
            Recommended for You
          </CardTitle>
          <Sparkles className="h-5 w-5 text-purple-500" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations.map((rec, index) => (
          <Card key={index} className="border-gray-200 hover:border-purple-200 hover:shadow-md transition-all">
            <CardContent className="p-4">
              <div className="flex gap-4">
                {/* Image */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
                    {rec.image ? (
                      <img 
                        src={rec.image} 
                        alt={rec.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        {rec.type === "article" ? (
                          <BookOpen className="h-8 w-8 text-gray-400" />
                        ) : (
                          <User className="h-8 w-8 text-gray-400" />
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <Badge 
                    variant="secondary" 
                    className={`${rec.badgeColor} mb-2 text-xs`}
                  >
                    {rec.type === "article" ? (
                      <BookOpen className="h-3 w-3 mr-1" />
                    ) : (
                      <User className="h-3 w-3 mr-1" />
                    )}
                    {rec.badgeText}
                  </Badge>
                  
                  <h4 className="text-[#1e293b] mb-1 line-clamp-1">{rec.title}</h4>
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {rec.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                        {rec.rating}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {rec.meta}
                      </span>
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-[#16a34a] hover:text-[#15803d] hover:bg-green-50 -mr-2"
                    >
                      View
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}