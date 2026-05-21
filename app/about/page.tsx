import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import AboutContent from "./AboutContent";

export const metadata = {
  title: "About | Hartwell & Associates",
  description:
    "Founded in 1998 by Jonathan Hartwell, a former Cook County prosecutor. The story behind the firm.",
};

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        <AboutContent />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}
