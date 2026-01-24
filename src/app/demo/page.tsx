// localhost:3000/demo

"use client";

import * as Sentry from "@sentry/nextjs";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useAuth } from "@clerk/nextjs";

const DemoPage = () => {
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);

  const { userId } = useAuth();

  const handleBlocking = async () => {
    try {
      setLoading(true);
      await fetch("/api/demo/blocking", {
        method: "POST",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBackground = async () => {
    setLoader(true);

    await fetch("/api/demo/background", { method: "POST" });

    setLoader(false);
  };

  // 1) Client error - throws in the browser
  const handleClientError = () => {
    Sentry.logger.info("User attempting to click on client function", {
      userId,
    });
    throw new Error("Client error: something went wrong in the browser!");
  };

  // 2) API error - triggers server-side error
  const handleApiError = async () => {
    await fetch("/api/demo/error", { method: "POST" });
  };

  // 3) Inngest error - triggers error in background job
  const handleInngestError = async () => {
    await fetch("/api/demo/inngest-error", { method: "POST" });
  };

  return (
    <div className="p-8 space-x-4">
      <Button
        onClick={handleBlocking}
        disabled={loading}
        variant={"destructive"}
      >
        {loading ? "Loading..." : "Blocking"}
      </Button>

      <Button
        onClick={handleBackground}
        disabled={loader}
        variant={"secondary"}
      >
        {loader ? "Loading..." : "Background"}
      </Button>

      <Button
        variant={"ghost"}
        onClick={handleClientError}
      >
        Client error
      </Button>

      <Button
        variant={"ghost"}
        onClick={handleApiError}
      >
        API error
      </Button>

      <Button
        variant={"ghost"}
        onClick={handleInngestError}
      >
        Inngest error
      </Button>
    </div>
  );
};

export default DemoPage;
