import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import ContactContent from "./ContactContent";

export const metadata = {
  title: "Contact | Hartwell & Associates",
  description:
    "Schedule your free consultation. Call (312) 555-0187 or submit the form. Chicago attorneys available Mon–Fri 8AM–7PM, Sat 9AM–2PM.",
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main>
        <ContactContent />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}
