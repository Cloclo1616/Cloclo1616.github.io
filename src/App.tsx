import { useState, useEffect  } from "react";
import {
  Flame,
  Shield,
  Award,
  GraduationCap,
  Trophy,
  Heart,
  Target,
  Zap,
  Users,
  Mail,
  Linkedin,
  Download,
  Menu,
  X,
  ChevronRight,
  BookOpen,
  Briefcase,
  Activity,
  Clock,
  CheckCircle,
  TrendingUp,
  Brain,
  Lightbulb,
  Star,
  Rocket,
} from "lucide-react"; 
import "./portfolio-flat.css";
import {ImageWithFallback} from "./components/ImageWithFallback";
import QuiSuisJe from "./components/QuiSuisJe";
import Parcours from "./components/Parcours";
import SPV from "./components/SPV";
import Sport from "./components/Sport";
import Compétences from "./components/Compétences";
import Projets from "./components/Projets";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ContactForm from "./components/ContactForm";
import CommentForm from "./components/CommentForm";


export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");
  const [currentProject, setCurrentProject] = useState(0);
  const projects = [
  {
    title: "Portfolio",
    description: "Création de mon portfolio personnel",
  },
  {
    title: "Projet Tennis",
    description: "Analyse et gestion de la performance sportive",
  },
  {
    title: "Sapeur-Pompier Volontaire",
    description: "Engagement, gestion du stress et travail d'équipe",
  },
  {
    title: "Autre projet",
    description: "Présentation d'un projet personnel",
  },
];
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "accueil",
        "profil",
        "parcours",
        "pompier",
        "sport",
        "competences",
        "projets",
        "contact",
      ];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <div className="portfolio-container">
      {/* NAVIGATION */}
      <nav className="nav-bar">
        <div className="nav-content">
          <div className="nav-logo">
            <Flame className="logo-icon" />
            <span className="logo-text">Clovis Paulin</span>
          </div>

          {/* Desktop Menu */}
          <ul className="nav-menu desktop-menu">
            {[
              "Accueil",
              "Profil",
              "Parcours",
              "Pompier",
              "Sport",
              "Compétences",
              "Projets",
              "Contact",
            ].map((item) => (
              <li key={item}>
                <button
                  onClick={() =>
                    scrollToSection(item.toLowerCase())
                  }
                  className={
                    activeSection === item.toLowerCase()
                      ? "active"
                      : ""
                  }
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu">
            {[
              "Accueil",
              "Profil",
              "Parcours",
              "Pompier",
              "Sport",
              "Compétences",
              "Projets",
              "Contact",
            ].map((item) => (
              <button
                key={item}
                onClick={() =>
                  scrollToSection(item.toLowerCase())
                }
                className={
                  activeSection === item.toLowerCase()
                    ? "active"
                    : ""
                }
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="accueil" className="hero-section">
        <div className="hero-overlay-gradient"></div>
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badges">
              <span className="badge badge-red animated">
                <Flame className="badge-icon" />
                Sapeur-Pompier
              </span>
              <span className="badge badge-blue animated">
                <GraduationCap className="badge-icon" />
                Étudiant
              </span>
              <span className="badge badge-green animated">
                <Trophy className="badge-icon" />
                Sportif
              </span>
            </div>

            <h1 className="hero-title">
              Clovis PAULIN
              Étudiant, Sapeur-Pompier Volontaire
              <br />
              <span className="gradient-text">et Sportif </span>
            </h1>

            <p className="hero-subtitle">
              Je mets mon engagement et ma rigueur au service de
              la performance et des autres.
            </p>

            <div className="hero-cta">
              <button
                className="btn btn-primary pulse"
                onClick={() => scrollToSection("parcours")}
              >
                Voir mon parcours
                <ChevronRight className="btn-icon" />
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => scrollToSection("contact")}
              >
                Me contacter
              </button>
            </div>
          </div>

          <div className="hero-image">
            <div className="hero-image-wrapper glow">
              <ImageWithFallback
                src="https://images.pexels.com/photos/15113048/pexels-photo-15113048.jpeg"
                alt="Portrait professionnel"
                className="hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      <QuiSuisJe />

      {/* SECTION PARCOURS ACADÉMIQUE */}
      
      <Parcours />

      {/* SECTION POMPIER */}
      <SPV />

      {/* SECTION SPORT */}
      <Sport />

      {/* SECTION COMPÉTENCES */}
      <Compétences />

      {/* SECTION PROJETS */}
      <Projets />

      {/* SECTION CONTACT */}

      <Contact />

      {/* SECTION MAILING LIST */}
      <ContactForm />

      {/* SECTION COMMENTAIRES */}
      <CommentForm />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}