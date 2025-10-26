import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  const handleGetStarted = () => {
    console.log("CTA Get Started clicked");
    document.getElementById("preferences")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Transform Your Study Sessions?
        </h2>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Join thousands of students who are learning better together. 
          No credit card required, no setup hassle—just instant connections.
        </p>
        <Button
          size="lg"
          className="h-14 px-10 text-lg"
          onClick={handleGetStarted}
          data-testid="button-cta-get-started"
        >
          Start Connecting Now
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
        <p className="text-sm text-muted-foreground mt-6">
          100% free • No installation • Works in any browser
        </p>
      </div>
    </section>
  );
}
