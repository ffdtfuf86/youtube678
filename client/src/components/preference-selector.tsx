import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Coffee, Zap, Users, User, UserCheck } from "lucide-react";
import { useLocation } from "wouter";
import type { Preference } from "@shared/schema";

const subjects = ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English"];

export function PreferenceSelector() {
  const [, setLocation] = useLocation();
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [mood, setMood] = useState<"focus" | "chill" | "">("");
  const [partnerType, setPartnerType] = useState<"boy" | "girl" | "both" | "">("");

  const handleStartConnecting = () => {
    if (selectedSubject && mood && partnerType) {
      const preferences: Preference = {
        subject: selectedSubject,
        mood,
        partnerType,
      };
      
      // Navigate to session with preferences
      setLocation(`/session?subject=${selectedSubject}&mood=${mood}&partner=${partnerType}`);
    }
  };

  const isComplete = selectedSubject && mood && partnerType;

  return (
    <section id="preferences" className="py-24 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Find Your Study Squad</h2>
          <p className="text-lg text-muted-foreground">
            Tell us your preferences and we'll match you with the perfect study partners
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Your Preferences</CardTitle>
            <CardDescription>
              Select your study subject, mood, and partner preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div>
              <label className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-3 block">
                Subject
              </label>
              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <Badge
                    key={subject}
                    variant={selectedSubject === subject ? "default" : "outline"}
                    className="cursor-pointer px-4 py-2 text-sm hover-elevate active-elevate-2"
                    onClick={() => setSelectedSubject(subject)}
                    data-testid={`badge-subject-${subject.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <BookOpen className="w-3 h-3 mr-1.5" />
                    {subject}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-3 block">
                Study Mood
              </label>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant={mood === "focus" ? "default" : "outline"}
                  className="h-20 flex-col gap-2"
                  onClick={() => setMood("focus")}
                  data-testid="button-mood-focus"
                >
                  <Zap className="w-6 h-6" />
                  <span className="font-semibold">Focus Mode</span>
                </Button>
                <Button
                  variant={mood === "chill" ? "default" : "outline"}
                  className="h-20 flex-col gap-2"
                  onClick={() => setMood("chill")}
                  data-testid="button-mood-chill"
                >
                  <Coffee className="w-6 h-6" />
                  <span className="font-semibold">Chill Mode</span>
                </Button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-3 block">
                Partner Preference
              </label>
              <div className="grid grid-cols-3 gap-4">
                <Button
                  variant={partnerType === "boy" ? "default" : "outline"}
                  className="h-20 flex-col gap-2"
                  onClick={() => setPartnerType("boy")}
                  data-testid="button-partner-boy"
                >
                  <User className="w-6 h-6" />
                  <span className="font-semibold">Boys</span>
                </Button>
                <Button
                  variant={partnerType === "girl" ? "default" : "outline"}
                  className="h-20 flex-col gap-2"
                  onClick={() => setPartnerType("girl")}
                  data-testid="button-partner-girl"
                >
                  <User className="w-6 h-6" />
                  <span className="font-semibold">Girls</span>
                </Button>
                <Button
                  variant={partnerType === "both" ? "default" : "outline"}
                  className="h-20 flex-col gap-2"
                  onClick={() => setPartnerType("both")}
                  data-testid="button-partner-both"
                >
                  <Users className="w-6 h-6" />
                  <span className="font-semibold">Both</span>
                </Button>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full h-12"
              disabled={!isComplete}
              onClick={handleStartConnecting}
              data-testid="button-start-connecting"
            >
              <UserCheck className="w-5 h-5 mr-2" />
              Start Connecting
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
