import { LogoutButton } from "@/components/auth/LogoutButton";

export default async function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center bg-outline-variant p-4 space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-headline font-bold text-on-background">Dashboard</h1>
        <p className="text-secondary font-body">You have successfully accessed a protected route.</p>
      </div>
      <LogoutButton />
    </main>
  );
}
