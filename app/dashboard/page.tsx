"use client";

import { useState } from "react";
import GenerateMessageForm from "@/components/DashboardComponents/GenerateMessageForm";
import Topbar from "@/components/DashboardComponents/TopBar";
import MessageOutput from "@/components/DashboardComponents/MessageOutput";

export default function DashboardPage() {
  const [message, setMessage] = useState<string | null>(
    "Hey Sarah — I came across your SaaS while researching founders in the B2B space.\n\nI help teams like yours book more demos through personalized cold outreach without increasing ad spend.\n\nIf improving demo conversion is a priority this quarter, happy to share what’s working."
  );

  // const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen bg-background">
      <div className="flex flex-1 flex-col">
        <Topbar />

        {message ? (
          <main className="wrapper my-8">
            <div className="grid gap-8 md:grid-cols-2 items-stretch">
              <GenerateMessageForm />

              {message && <MessageOutput message={message} />}
            </div>
          </main>
        ) : (
          <main className="wrapper my-8">
            <div className="">
              <GenerateMessageForm />
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
