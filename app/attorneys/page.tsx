import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import AttorneysContent from "./AttorneysContent";

export const metadata = {
  title: "Our Attorneys | Hartwell & Associates",
  description: "Meet Jonathan Hartwell, Sarah Chen, Marcus Williams, and Elena Vasquez.",
};

export default function AttorneysPage() {
  return (
    <>
      <Navigation />
      <main>
        <AttorneysContent />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}
