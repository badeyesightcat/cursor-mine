// localhost:3000/demo

"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

const DemoPage = () => {
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);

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
    </div>
  );
};

export default DemoPage;
