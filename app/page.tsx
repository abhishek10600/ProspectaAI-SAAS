import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/LandingPageComponents/Navbar";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <Navbar />

      {/* Hero */}
      <section className="container mx-auto flex flex-col items-center justify-center py-28 text-center wrapper">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Write cold outreach messages that actually get replies
        </h1>

        <p className="mt-6 max-w-xl text-muted-foreground">
          Generate human-sounding messages for Instagram, LinkedIn, email, and
          more. Crafted to get responses and booked calls in seconds.
        </p>

        <div className="mt-10 flex gap-4">
          <Link href="/auth">
            <Button
              size="lg"
              className="shadow-lg shadow-primary/30 cursor-pointer"
            >
              Generate your first message
            </Button>
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="container mx-auto grid gap-6 pb-24 md:grid-cols-3 wrapper">
        {[
          {
            title: "Set the context",
            desc: "Choose who you are, your target, and your goal for maximum results.",
          },
          {
            title: "Generate instantly",
            desc: "Get a ready-to-send message with follow-ups included in seconds.",
          },
          {
            title: "Copy & send",
            desc: "Paste it into Instagram, LinkedIn, Twitter, or email and watch the replies roll in.",
          },
        ].map((item) => (
          <Card
            key={item.title}
            className="border border-white/10 bg-card/80 backdrop-blur"
          >
            <CardContent className="space-y-2 p-6">
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Pricing */}
      <section className="border-t border-white/10 bg-muted/30 wrapper">
        <div className="container mx-auto py-24">
          <h2 className="mb-4 text-center text-2xl font-semibold">
            Simple pricing
          </h2>

          <p className="mb-12 text-center text-muted-foreground">
            Pay for results, not complexity.
          </p>

          <div className="grid gap-6 md:grid-cols-2 mx-auto max-w-4xl">
            {/* Starter - $5 */}
            <Card className="border border-white/10 bg-card/80">
              <CardContent className="space-y-4 p-6">
                <h3 className="text-lg font-medium">Starter</h3>
                <p className="text-3xl font-semibold">$5 / month</p>
                <p className="text-sm text-muted-foreground">
                  For individuals testing cold outreach.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• 15 messages per day</li>
                  <li>• All personas & platforms</li>
                  <li>• Follow-ups included</li>
                </ul>
                <Link href="/auth">
                  <Button className="w-full cursor-pointer" variant="outline">
                    Get started
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Pro - $19 */}
            <Card className="relative border border-primary bg-card shadow-xl shadow-primary/20">
              <CardContent className="space-y-4 p-6">
                <Badge className="absolute right-4 top-4 bg-primary text-primary-foreground">
                  Most popular
                </Badge>
                <h3 className="text-lg font-medium">Pro</h3>
                <p className="text-3xl font-semibold">$19 / month</p>
                <p className="text-sm text-muted-foreground">
                  Unlimited messages for serious outreach and client
                  acquisition.
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Unlimited message generations</li>
                  <li>• Advanced personalization</li>
                  <li>• Priority quality prompts</li>
                </ul>
                <Link href="/auth">
                  <Button className="w-full cursor-pointer">
                    Upgrade to Pro
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Example */}
      <section className="border-t border-white/10 wrapper">
        <div className="container mx-auto py-24">
          <h2 className="mb-6 text-center text-2xl font-semibold">
            Example output
          </h2>

          <Card className="mx-auto max-w-2xl border border-white/10 bg-card/80">
            <CardContent className="space-y-4 p-6 text-sm text-muted-foreground">
              <p>
                Hey Sarah — I came across your brand while researching DTC
                founders in the fitness space.
              </p>
              <p>
                I help teams improve conversion rates on their landing pages
                without changing traffic or ads.
              </p>
              <p>
                If increasing signups is a priority this quarter, happy to share
                what’s working for similar brands.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto py-24 text-center wrapper">
        <h2 className="text-2xl font-semibold">
          Start generating better outreach today
        </h2>

        <p className="mt-3 text-muted-foreground">
          No setup. No onboarding. Just write and send.
        </p>

        <div className="mt-8">
          <Link href="/auth">
            <Button
              size="lg"
              className="shadow-lg shadow-primary/30 cursor-pointer"
            >
              Get started
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 wrapper">
        <div className="container mx-auto flex h-14 items-center justify-between text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} Outreach AI</span>
          <span>Built for speed</span>
        </div>
      </footer>
    </main>
  );
}
