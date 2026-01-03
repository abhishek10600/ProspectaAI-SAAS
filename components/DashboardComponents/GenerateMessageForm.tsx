"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";

const GenerateMessageForm = () => {
  return (
    <form>
      <div className="mx-auto max-w-4xl rounded-xl border border-border bg-card p-6">
        <h2 className="text-lg font-medium">Create new message</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Provide the context below to generate a personalized, high-converting
          outreach message.
        </p>

        {/* Primary selects */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {/* Persona */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Your role</label>
            <Select defaultValue="agency">
              <SelectTrigger className="bg-background border-border">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent className="bg-card">
                <SelectItem value="freelancer">Freelancer</SelectItem>
                <SelectItem value="agency">Agency Owner</SelectItem>
                <SelectItem value="sales">Sales Rep</SelectItem>
                <SelectItem value="founder">Founder</SelectItem>
                <SelectItem value="influencer">Influencer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Platform */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Platform</label>
            <Select defaultValue="linkedin">
              <SelectTrigger className="bg-background border-border">
                <SelectValue placeholder="Select platform" />
              </SelectTrigger>
              <SelectContent className="bg-card">
                <SelectItem value="linkedin">LinkedIn</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="x">X (Twitter)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Goal */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Goal</label>
            <Select defaultValue="client">
              <SelectTrigger className="bg-background border-border">
                <SelectValue placeholder="Select goal" />
              </SelectTrigger>
              <SelectContent className="bg-card">
                <SelectItem value="client">Get a client</SelectItem>
                <SelectItem value="meeting">Book a meeting</SelectItem>
                <SelectItem value="collab">Collaboration</SelectItem>
                <SelectItem value="reply">Start conversation</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Target description */}
        <div className="mt-6 space-y-2">
          <label className="text-sm font-medium">
            Who are you reaching out to?
          </label>
          <textarea
            rows={3}
            placeholder="Example: Founder of a B2B SaaS company doing $20k–$50k MRR"
            className="w-full resize-none rounded-md border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-xs text-muted-foreground">
            Describe the person or business you’re messaging.
          </p>
        </div>

        {/* Offer */}
        <div className="mt-6 space-y-2">
          <label className="text-sm font-medium">What are you offering?</label>
          <textarea
            rows={3}
            placeholder="Example: I help SaaS founders book demos using personalized cold outreach."
            className="w-full resize-none rounded-md border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-xs text-muted-foreground">
            Be clear about the value you provide.
          </p>
        </div>

        {/* Tone */}
        <div className="mt-6 space-y-2 max-w-sm">
          <label className="text-sm font-medium">Message tone</label>
          <Select defaultValue="professional">
            <SelectTrigger className="bg-background border-border">
              <SelectValue placeholder="Select tone" />
            </SelectTrigger>
            <SelectContent className="bg-card">
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="friendly">Friendly</SelectItem>
              <SelectItem value="direct">Direct</SelectItem>
              <SelectItem value="casual">Casual</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Additional Context */}
        <div className="mt-6 space-y-2">
          <label className="text-sm font-medium">
            Additional context{" "}
            <span className="text-muted-foreground">(optional)</span>
          </label>
          <textarea
            rows={4}
            placeholder="Anything else that might help? Recent post they made, pain points, tools they use, etc."
            className="w-full resize-none rounded-md border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-xs text-muted-foreground">
            Extra details improve personalization.
          </p>
        </div>

        <Button className="mt-8 w-full cursor-pointer">Generate message</Button>
      </div>
    </form>
  );
};

export default GenerateMessageForm;
