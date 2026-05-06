"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallback() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const isProcessed = useRef(false);

  useEffect(() => {
    // Prevent duplicate execution
    if (isProcessed.current) return;
    isProcessed.current = true;

    const handleCallback = async () => {
      try {
        // Extract tokens from both hash fragment and query string
        const hashParams = new URLSearchParams(
          window.location.hash.substring(1),
        );
        const queryParams = new URLSearchParams(window.location.search);

        const accessToken =
          hashParams.get("access_token") || queryParams.get("access_token");
        const refreshToken =
          hashParams.get("refresh_token") || queryParams.get("refresh_token");

        if (!accessToken || !refreshToken) {
          throw new Error(
            "Missing authentication tokens. Please try logging in again.",
          );
        }

        // Set session using Supabase client
        const { error: sessionError } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });

        if (sessionError) {
          throw sessionError;
        }

        // // Validate domain using trusted backend/session data
        // const {
        //   data: { user },
        //   error: userError,
        // } = await supabase.auth.getUser();

        // if (userError || !user) {
        //   throw new Error("Failed to retrieve user information.");
        // }

        // const email = user.email?.trim().toLowerCase();

        // if (!email || !email.endsWith("@nu.edu.pk")) {
        //   // Deny access and sign out
        //   await supabase.auth.signOut();
        //   throw new Error("Access restricted to NU domain accounts only.");
        // }

        // On successful session set, redirect to homepage
        router.push("/");
      } catch (err: any) {
        console.error("Callback error:", err);
        setError(err.message || "Failed to authenticate");
      }
    };

    handleCallback();
  }, [router]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-outline-variant">
          <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-6 h-6 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <h1 className="font-headline text-2xl font-bold text-on-background mb-3">
            Authentication Failed
          </h1>
          <p className="font-body text-secondary mb-6">{error}</p>
          <button
            onClick={() => router.push("/signup")}
            className="w-full py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-headline font-bold shadow-md transition-transform active:scale-[0.98]"
          >
            Back to Sign Up
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="flex flex-col items-center animate-in fade-in duration-500">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4 shadow-sm"></div>
        <p className="font-body text-secondary font-medium">Logging in...</p>
      </div>
    </div>
  );
}
