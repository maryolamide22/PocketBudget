"use client";

import { useState } from "react";
import supabase from "../supabase";

type TestStatus = "idle" | "checking" | "success" | "error";

const connectionOnlyErrorCodes = new Set(["42P01", "PGRST205"]);

export default function SupabaseTestButton() {
  const [status, setStatus] = useState<TestStatus>("idle");
  const [message, setMessage] = useState("Click the button to test your Supabase connection.");

  async function testConnection() {
    setStatus("checking");
    setMessage("Checking Supabase connection...");

    const { error } = await supabase.from("__connection_test__").select("id").limit(1);

    if (!error || connectionOnlyErrorCodes.has(error.code)) {
      setStatus("success");
      setMessage("Connected to Supabase. Your URL and anon key are responding.");
      return;
    }

    const lowerMessage = error.message.toLowerCase();

    if (lowerMessage.includes("could not find the table") || lowerMessage.includes("does not exist")) {
      setStatus("success");
      setMessage("Connected to Supabase. Your URL and anon key are responding.");
      return;
    }

    setStatus("error");
    setMessage(`Supabase test failed: ${error.message}`);
  }

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3 sm:items-start">
      <button
        type="button"
        onClick={testConnection}
        disabled={status === "checking"}
        className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] disabled:cursor-not-allowed disabled:opacity-70 dark:hover:bg-[#ccc] sm:w-auto"
      >
        {status === "checking" ? "Testing connection..." : "Test Supabase Connection"}
      </button>
      <p
        className={`min-h-8 text-base leading-7 ${
          status === "success"
            ? "text-emerald-700 dark:text-emerald-400"
            : status === "error"
              ? "text-red-700 dark:text-red-400"
              : "text-zinc-600 dark:text-zinc-400"
        }`}
      >
        {message}
      </p>
    </div>
  );
}
