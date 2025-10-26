import { Button } from "@/components/ui/button";
import { Video, Users, Shield } from "lucide-react";
import heroBackground from "@assets/generated_images/Hero_gradient_background_01cfedb4.png";

export function HeroSection() {
  const handleGetStarted = () => {
    console.log("Get started clicked");
    document.getElementById("preferences")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLearnMore = () => {
    console.log("Learn more clicked");
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-background" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 py-20 text-center">
        <div className="flex justify-center gap-4 mb-8">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30">
            <Video className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">WebRTC P2P</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30">
            <Shield className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">100% Private</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Study Together,
          <br />
          <span className="text-primary">Never Alone</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
          Connect with 2-3 study partners in a floating video overlay during live online classes. 
          Chat, collaborate, and stay focused—without disturbing the lecture.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={handleGetStarted}
            className="h-12 px-8 text-base"
            data-testid="button-get-started"
          >
            <Users className="w-5 h-5 mr-2" />
            Get Started Free
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={handleLearnMore}
            className="h-12 px-8 text-base bg-background/20 backdrop-blur-sm border-white/30 text-white hover:bg-background/30"
            data-testid="button-learn-more"
          >
            How It Works
          </Button>
        </div>

        <div className="mt-12 flex items-center justify-center gap-8 text-gray-300">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm">Free Forever</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm">No Recording</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm">Zero Setup</span>
          </div>
        </div>
      </div>
    </section>
  );
}
