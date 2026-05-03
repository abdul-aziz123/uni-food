"use client";

import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Info } from "lucide-react";

export function SignupCard() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        router.replace("/");
      } else {
        setIsLoading(false);
      }
    };
    checkUser();
  }, [router]);

  const handleGoogleSignup = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) console.error("Error logging in:", error.message);
  };

  if (isLoading) {
    return (
      <Card className="border-outline-variant shadow-xl rounded-2xl overflow-hidden bg-white min-h-100 flex items-center justify-center">
        <div className="flex flex-col items-center animate-in fade-in duration-500">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4 shadow-sm"></div>
          <p className="font-body text-secondary font-medium">
            Checking session...
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border-outline-variant shadow-xl rounded-2xl overflow-hidden bg-white">
      <CardHeader className="pt-12 pb-8 px-8 md:px-16 text-center space-y-3">
        <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-on-background tracking-tight">
          Join the Community
        </h2>
        <p className="font-body text-secondary text-base md:text-lg max-w-sm mx-auto">
          Access your campus ecosystem instantly with your student credentials.
        </p>
      </CardHeader>

      <CardContent className="px-8 md:px-16 space-y-6">
        {/* Primary Action */}
        <Button
          onClick={handleGoogleSignup}
          className="w-full py-7 rounded-xl bg-primary hover:bg-primary/90 text-white font-headline font-bold text-lg shadow-lg transition-transform active:scale-[0.98]"
        >
          <svg className="mr-3 h-6 w-6" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M12.48 10.92v3.28h7.84c-.24 1.84-.9 3.22-1.9 4.22-1.18 1.18-3.04 2.46-5.94 2.46-4.74 0-8.52-3.84-8.52-8.58s3.78-8.58 8.52-8.58c2.56 0 4.44.98 5.82 2.3l2.3-2.3C18.4 1.54 15.7 0 12.48 0 6.9 0 2.42 4.48 2.42 10s4.48 10 10.06 10c3.02 0 5.3-1 7.12-2.88 1.84-1.84 2.42-4.42 2.42-6.52 0-.62-.06-1.16-.16-1.68h-9.4z"
            />
          </svg>
          Sign up with Google
        </Button>

        {/* Access Restriction Alert */}
        <div className="flex gap-3 p-4 bg-error-container border border-error-container rounded-xl">
          <Info className="h-5 w-5 text-error shrink-0 mt-0.5" />
          <p className="text-error font-label text-sm md:text-base leading-snug">
            <span className="font-bold">Access Restricted:</span> Enrollment is
            limited to verified @nu.edu.pk domains only.
          </p>
        </div>
      </CardContent>

      <CardFooter className="pb-12 pt-8 px-8 md:px-16 flex flex-col border-t border-surface-container mt-4">
        <p className="text-secondary font-label text-xs md:text-sm text-center leading-relaxed max-w-md mx-auto">
          By joining CampusBites, you agree to our{" "}
          <a href="#" className="text-primary font-semibold hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-primary font-semibold hover:underline">
            Privacy Policy
          </a>
          . We prioritize your data security within the university network.
        </p>
      </CardFooter>
    </Card>
  );
}
