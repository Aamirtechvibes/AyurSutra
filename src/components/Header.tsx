import { useState } from "react";
import { Menu, ChevronDown, User, Calendar, MessageSquare, Building2, LayoutDashboard, Users, Mic } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import logo from "figma:asset/6f3dda0734043b14234baf03ab4eed81553d0e77.png";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate("home")}
          >
            <img src={logo} alt="AyurSutra" className="h-10" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <User className="h-4 w-4" />
                  Profile
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => onNavigate("profile")}>
                  <User className="mr-2 h-4 w-4" />
                  My Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onNavigate("dashboard")}>
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onNavigate("patients")}>
                  <Users className="mr-2 h-4 w-4" />
                  Patients
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              onClick={() => onNavigate("appointments")}
              className="gap-2"
            >
              <Calendar className="h-4 w-4" />
              Appointments & Therapies
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Sutra Chat
                  <Mic className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 p-4">
                <div className="text-sm text-muted-foreground text-center">
                  AI-powered Ayurveda chat assistant coming soon...
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              onClick={() => onNavigate("hospital")}
              className="gap-2"
            >
              <Building2 className="h-4 w-4" />
              Hospital
            </Button>
          </nav>

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col gap-4 mt-8">
                <div className="flex flex-col gap-2">
                  <div className="px-3 py-2 opacity-70">Profile</div>
                  <Button
                    variant="ghost"
                    className="justify-start gap-2"
                    onClick={() => {
                      onNavigate("profile");
                      setMobileMenuOpen(false);
                    }}
                  >
                    <User className="h-4 w-4" />
                    My Profile
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start gap-2"
                    onClick={() => {
                      onNavigate("dashboard");
                      setMobileMenuOpen(false);
                    }}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start gap-2"
                    onClick={() => {
                      onNavigate("patients");
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Users className="h-4 w-4" />
                    Patients
                  </Button>
                </div>

                <Button
                  variant="ghost"
                  className="justify-start gap-2"
                  onClick={() => {
                    onNavigate("appointments");
                    setMobileMenuOpen(false);
                  }}
                >
                  <Calendar className="h-4 w-4" />
                  Appointments & Therapies
                </Button>

                <Button
                  variant="ghost"
                  className="justify-start gap-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  Sutra Chat
                  <Mic className="h-4 w-4 ml-auto" />
                </Button>

                <Button
                  variant="ghost"
                  className="justify-start gap-2"
                  onClick={() => {
                    onNavigate("hospital");
                    setMobileMenuOpen(false);
                  }}
                >
                  <Building2 className="h-4 w-4" />
                  Hospital
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}