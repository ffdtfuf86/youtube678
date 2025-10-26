import { Card, CardContent } from "@/components/ui/card";
import overlayIllustration from "@assets/generated_images/Overlay_feature_illustration_2ebea7c4.png";
import matchmakingIllustration from "@assets/generated_images/Matchmaking_feature_illustration_4f29931a.png";
import privacyIllustration from "@assets/generated_images/Privacy_feature_illustration_2b2b8c0b.png";
import { Maximize2, Zap, Lock } from "lucide-react";

const features = [
  {
    icon: Maximize2,
    title: "Floating Overlay",
    description: "A draggable, resizable window that sits on top of your class. Minimize it when you need to focus, maximize it when you want to connect.",
    image: overlayIllustration,
  },
  {
    icon: Zap,
    title: "Smart Matchmaking",
    description: "Get paired with 2-3 students who share your subject, study mood, and preferences. Find your perfect study partners instantly.",
    image: matchmakingIllustration,
  },
  {
    icon: Lock,
    title: "Private & Secure",
    description: "Peer-to-peer connections mean your video never touches our servers. No recordings, no logs, just pure privacy.",
    image: privacyIllustration,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to Study Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Built for students, by students. Simple, fast, and completely free.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="hover-elevate transition-all duration-300"
              data-testid={`card-feature-${index}`}
            >
              <CardContent className="p-8">
                <div className="mb-6 flex justify-center">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-64 h-64 object-contain"
                  />
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-md bg-primary/10">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
