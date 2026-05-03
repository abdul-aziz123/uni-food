"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Info } from "lucide-react";

export function SignupCard() {
  const handleGoogleSignup = () => {
    // Logic for Google OAuth would go here
    console.log("Initiating Google Auth...");
  };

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
        <div className="flex gap-3 p-4 bg-[#ffdad6]/40 border border-[#ba1a1a]/10 rounded-xl">
          <Info className="h-5 w-5 text-[#93000a] shrink-0 mt-0.5" />
          <p className="text-[#93000a] font-label text-sm md:text-base leading-snug">
            <span className="font-bold">Access Restricted:</span> Enrollment is
            limited to verified @university.edu domains only.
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
