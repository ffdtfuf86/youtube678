import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import p2pDiagram from "@assets/generated_images/P2P_connection_diagram_e55cff99.png";

const trustPoints = [
  "Direct peer-to-peer connections (WebRTC)",
  "No video data stored on servers",
  "No chat logs or recordings",
  "Open-source signaling server",
  "Google STUN servers for NAT traversal",
  "End-to-end encrypted connections",
];

export function PrivacySection() {
  return (
    <section className="py-24 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Your Privacy, Our Priority
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We built StudyConnect with privacy at its core. Your conversations stay between you and your study partners.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Card>
              <CardContent className="p-8">
                <img
                  src={p2pDiagram}
                  alt="Peer-to-peer connection diagram"
                  className="w-full h-auto"
                />
              </CardContent>
            </Card>
            <p className="text-sm text-muted-foreground text-center mt-4">
              Direct connections mean your video never passes through our servers
            </p>
          </div>

          <div className="space-y-4">
            {trustPoints.map((point, index) => (
              <div
                key={index}
                className="flex items-start gap-3"
                data-testid={`trust-point-${index}`}
              >
                <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <p className="text-lg">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
