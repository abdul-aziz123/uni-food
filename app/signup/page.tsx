import { SignupCard } from "@/components/auth/SignupCard";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header />

      <main className="flex-grow flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-xl animate-in fade-in zoom-in duration-500">
          <SignupCard />
        </div>
      </main>

      <Footer />
    </div>
  );
}
