import { Footer, Header } from "../../components/studio/Shell";
import Reveal from "../../components/studio/Reveal";
import "./studio.css";
import "./interiors.css";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="studio-site">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Reveal />
      <Footer />
    </div>
  );
}
