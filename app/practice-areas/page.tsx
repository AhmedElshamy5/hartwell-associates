import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import PracticeAreasContent from "./PracticeAreasContent";

export const metadata = {
  title: "Practice Areas | Hartwell & Associates",
  description:
    "Corporate Law, Criminal Defense, Family Law, Real Estate, and Personal Injury — five practice areas, one standard of excellence.",
};

export default function PracticeAreasPage() {
  return (
    <>
      <Navigation />
      <main>
        <PracticeAreasContent />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}
