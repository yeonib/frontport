import ContactHero from "./ContactHero";
import ContactContent from "./ContactContent";

export default function Contact() {
  return (
    <main
      className="
        min-h-screen
        overflow-x-hidden
        bg-white
      "
    >
      <ContactHero />
      <ContactContent />
    </main>
  );
}