import { supabase } from "@/lib/supabase";

export default async function Home() {
  return (
    <main className="flex-1 flex items-center justify-center bg-outline-variant">
      <h1 className="text-4xl font-bold">Hellasdo, World!</h1>
    </main>
  );
}
