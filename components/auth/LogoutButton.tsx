"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { LogOut, Loader2 } from "lucide-react";

export function LogoutButton() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      
      // 1. Call Supabase auth signOut() to invalidate on the backend
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        throw error;
      }
      
      // 2. Clear all session cookies manually to enforce immediate server-side invalidation
      document.cookie = "sb-access-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax; secure";
      document.cookie = "sb-refresh-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax; secure";
      
      // 3. Prevent stale access by completely breaking the Next.js router cache 
      // Using window.location.href ensures a hard navigation. 
      // The browser will be forced to re-check session from the server upon future visits.
      window.location.href = "/signup";
      
    } catch (error) {
      console.error("Error logging out:", error);
      setIsLoggingOut(false);
      alert("Failed to log out safely. Please try again or clear your cookies.");
    }
  };

  return (
    <Button 
      variant="destructive" 
      onClick={handleLogout} 
      disabled={isLoggingOut}
      className="gap-2 font-headline font-semibold shadow-md transition-transform active:scale-[0.98]"
    >
      {isLoggingOut ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <LogOut className="h-4 w-4" />
      )}
      {isLoggingOut ? "Logging out..." : "Log Out"}
    </Button>
  );
}
