import HeadphoneExperience from "@/components/HeadphoneExperience";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-brand-primary selection:bg-brand-blue/30 selection:text-white">
      <Navbar />
      <HeadphoneExperience />
    </main>
  );
}
