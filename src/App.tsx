import { useState, useEffect } from "react";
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


export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");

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

      {/* SECTION PROFIL */}
      <section id="profil" className="section section-profil">
        <div className="section-bg-image">
          <ImageWithFallback
            src="https://plus.unsplash.com/premium_photo-1673995611957-9c039a5d4d90?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Background"
            className="bg-img"
          />
          <div className="section-bg-overlay"></div>
        </div>
        <div className="container">
          <div className="section-header-center">
            <Shield className="section-icon-mega" />
            <h2 className="section-title white">
              Qui suis-je ?
            </h2>
            <p className="section-intro white">
              Un profil unique au service de l'excellence
            </p>
          </div>

          <div className="card-grid">
            <div className="info-card red glass zoom">
              <Heart className="card-icon red-glow" />
              <h3>Sapeur-Pompier Volontaire</h3>
              <p>
                Engagé depuis 2 ans dans la protection des
                citoyens et les interventions d'urgence
              </p>
            </div>

            <div className="info-card  blue glass zoom">
              <GraduationCap className="card-icon blue-glow" />
              <h3>NEOMA Business School</h3>
              <p>
                Formation de haut niveau en management et
                business avec une vision stratégique
              </p>
            </div>

            <div className="info-card  blue glass zoom">
              <BookOpen className="card-icon blue-glow" />
              <h3>Immersion EPITECH</h3>
              <p>
                Ouverture au monde de la tech et de
                l'innovation, curiosité technologique
              </p>
            </div>

            <div className="info-card  green glass zoom">
              <Award className="card-icon green-glow" />
              <h3>Bac S obtenu</h3>
              <p>
                Bases solides en sciences et mathématiques,
                raisonnement logique développé
              </p>
            </div>

            <div className="info-card  green glass zoom">
              <Trophy className="card-icon green-glow" />
              <h3>Passionné de Tennis</h3>
              <p>
                Pratique intensive depuis plus de 12 ans, esprit
                de compétition et discipline
              </p>
            </div>

            <div className="info-card  red glass zoom">
              <Heart className="card-icon red-glow" />
              <h3>Formé au secourisme</h3>
              <p>
                PSE1 & PSE2, interventions incendie et secours à
                victimes
              </p>
            </div>
          </div>

          <div className="values-showcase">
            <h3 className="subsection-title white">
              Mes valeurs fondamentales
            </h3>
            <div className="values-bubbles">
              <div className="value-bubble red-bubble">
                <Target className="bubble-icon" />
                <span>Courage</span>
              </div>
              <div className="value-bubble blue-bubble">
                <Shield className="bubble-icon" />
                <span>Rigueur</span>
              </div>
              <div className="value-bubble green-bubble">
                <TrendingUp className="bubble-icon" />
                <span>Dépassement</span>
              </div>
              <div className="value-bubble red-bubble">
                <Users className="bubble-icon" />
                <span>Solidarité</span>
              </div>
              <div className="value-bubble blue-bubble">
                <Zap className="bubble-icon" />
                <span>Ambition</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION PARCOURS ACADÉMIQUE */}
      <section id="parcours" className="section section-blue">
        <div className="container">
          <div className="section-header-center">
            <GraduationCap className="section-icon-mega" />
            <h2 className="section-title">
              Parcours Académique
            </h2>
            <p className="section-intro">
              Curiosité, polyvalence et ouverture d'esprit
            </p>
          </div>

          <div className="card-grid-large">
            <div className="info-card-featured blue-gradient">
              <div className="featured-badge">En cours</div>
              <div className="card-image-top">
                <ImageWithFallback
                  src="https://neoma-bs.fr/sites/default/files/styles/global_header_xxl/public/img/classements.jpg?itok=ulrDUIhz"
                  alt="NEOMA Business School"
                  className="card-img"
                />
              </div>
              <GraduationCap className="card-icon-large" />
              <h3>NEOMA Business School</h3>
              <p>
                Formation de haut niveau en management et
                business. Développement de compétences en
                gestion de projet, leadership et stratégie
                d'entreprise.
              </p>
              <div className="card-stats">
                <div className="stat-item">
                  <Star className="stat-icon" />
                  <span>Top Business School</span>
                </div>
              </div>
            </div>

            <div className="info-card-featured blue-gradient">
              <div className="featured-badge">
                Programme spécial
              </div>
              <div className="card-image-top">
                <ImageWithFallback
                  src="https://www.epitech.eu/wp-content/uploads/Epitech-meilleure-ecole-informatique-ingenieur-2-scaled.webp"
                  alt="EPITECH"
                  className="card-img"
                />
              </div>
              <BookOpen className="card-icon-large" />
              <h3>Immersion EPITECH</h3>
              <p>
                Ouverture au monde de la tech et de
                l'innovation. Compréhension des enjeux
                numériques et développement d'une vision
                technologique du business.
              </p>
              <div className="card-stats">
                <div className="stat-item">
                  <Rocket className="stat-icon" />
                  <span>Innovation & Tech</span>
                </div>
              </div>
            </div>

            <div className="info-card-featured green-gradient">
              <div className="featured-badge success">
                Obtenu avec mention
              </div>
              <div className="card-image-top">
                <ImageWithFallback
                  src="https://www.ac-montpellier.fr/sites/ac_montpellier/files/styles/banner_1340x730/public/2023-04/toire-geographie-5-jpg-30800.jpg?itok=bVkmyBCJ"
                  alt="Success"
                  className="card-img"
                />
              </div>
              <Award className="card-icon-large" />
              <h3>Baccalauréat Scientifique</h3>
              <p>
                Bac S obtenu avec mention. Bases solides en
                sciences, mathématiques et raisonnement logique.
                Préparation rigoureuse et résultats excellents.
              </p>
              <div className="card-stats">
                <div className="stat-item">
                  <CheckCircle className="stat-icon" />
                  <span>Mention obtenue</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION POMPIER */}
      <section id="pompier" className="section section-red">
        <div className="section-bg-image">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1610586618549-a05378824c91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwdHJ1Y2slMjBlbWVyZ2VuY3l8ZW58MXx8fHwxNzY3NzkxNTczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Fire truck"
            className="bg-img"
          />
          <div className="section-bg-overlay red-overlay"></div>
        </div>
        <div className="container">
          <div className="section-header-center">
            <Flame className="section-icon-mega flame-animated" />
            <h2 className="section-title white">
              Sapeur-Pompier Volontaire
            </h2>
            <p className="section-intro white">
              2 ans au service de la population et des urgences
            </p>
          </div>

          <div className="card-grid card-grid-pompier">
            <div className="info-card red glass zoom">
              <Shield className="card-icon pulsing" />
              <h3>Missions d'urgence</h3>
              <p>
                Interventions quotidiennes sur incendies,
                accidents de la route et secours à personnes.
                Réactivité et efficacité dans les situations
                critiques.
              </p>
            </div>

            <div className="info-card red glass zoom">
              <Users className="card-icon pulsing" />
              <h3>Esprit d'équipe</h3>
              <p>
                Travail en équipe soudée où la confiance et la
                coordination sont essentielles. Chacun compte
                sur l'autre pour réussir la mission.
              </p>
            </div>

            <div className="info-card red glass zoom">
              <Activity className="card-icon pulsing" />
              <h3>Gestion du stress</h3>
              <p>
                Capacité à garder son sang-froid face à
                l'urgence et à prendre des décisions rapides
                sous pression tout en restant lucide.
              </p>
            </div>

            <div className="info-card red glass zoom">
              <Heart className="card-icon pulsing" />
              <h3>Sens des responsabilités</h3>
              <p>
                Engagement fort envers la population. Conscience
                que chaque intervention peut sauver une vie et
                faire la différence.
              </p>
            </div>
          </div>

          <div className="certifications glass-dark">
            <h3 className="subsection-title white">
              Formations & Certifications SPV
            </h3>
            <div className="cert-grid">
              <div className="cert-card">
                <CheckCircle className="cert-icon-large" />
                <span>Formation Initiale SPV (FI)</span>
              </div>
              <div className="cert-card">
                <CheckCircle className="cert-icon-large" />
                <span>PSE1 & PSE2</span>
              </div>
              <div className="cert-card">
                <CheckCircle className="cert-icon-large" />
                <span>Équipier Incendie</span>
              </div>
              <div className="cert-card">
                <CheckCircle className="cert-icon-large" />
                <span>Secours à Victimes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION SPORT */}
      <section id="sport" className="section section-green">
        <div className="section-bg-image">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761286753856-2f39b4413c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBhY3Rpb24lMjBwbGF5ZXJ8ZW58MXx8fHwxNzY3NzkxNTc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Tennis"
            className="bg-img"
          />
          <div className="section-bg-overlay green-overlay"></div>
        </div>
        <div className="container">
          <div className="section-header-center">
            <Trophy className="section-icon-mega trophy-animated" />
            <h2 className="section-title white">
              Le sport comme moteur
            </h2>
            <p className="section-intro white">
              Tennis : discipline, compétition et persévérance
            </p>
          </div>

          <div className="stats-mega">
            <div className="stat-mega">
              <Trophy className="stat-mega-icon" />
              <div className="stat-mega-number">12+</div>
              <div className="stat-mega-label">
                Années de pratique
              </div>
            </div>
            <div className="stat-mega">
              <Target className="stat-mega-icon" />
              <div className="stat-mega-number">6x</div>
              <div className="stat-mega-label">
                Entraînements / semaine
              </div>
            </div>
            <div className="stat-mega">
              <Star className="stat-mega-icon" />
              <div className="stat-mega-number">150+</div>
              <div className="stat-mega-label">
                Matchs joués
              </div>
            </div>
          </div>

          <div className="card-grid">
            <div className="info-card green glass zoom">
              <Zap className="card-icon pulsing" />
              <h3>Discipline quotidienne</h3>
              <p>
                Entraînements réguliers 6 fois par semaine,
                rigueur dans la préparation physique et mentale.
                Organisation et gestion du temps optimale.
              </p>
            </div>

            <div className="info-card green glass zoom">
              <Target className="card-icon pulsing" />
              <h3>Esprit de compétition</h3>
              <p>
                Goût du challenge et envie de me dépasser
                constamment. Fixation d'objectifs ambitieux et
                détermination pour les atteindre.
              </p>
            </div>

            <div className="info-card green glass zoom">
              <TrendingUp className="card-icon pulsing" />
              <h3>Persévérance</h3>
              <p>
                Capacité à rebondir après un échec, à apprendre
                de mes erreurs et à progresser constamment.
                Mental d'acier développé au fil des années.
              </p>
            </div>

            <div className="info-card green glass zoom last-card">
              <Activity className="card-icon pulsing" />
              <h3>Gestion du stress</h3>
              <p>
                Maîtrise des émotions sous pression,
                concentration maximale en match et lucidité dans
                les moments décisifs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION COMPÉTENCES */}
      <section
        id="competences"
        className="section section-gradient"
      >
        <div className="container">
          <div className="section-header-center">
            <Award className="section-icon-mega" />
            <h2 className="section-title white">Compétences</h2>
            <p className="section-intro white">
              Un ensemble de compétences complémentaires forgées
              par mes expériences
            </p>
          </div>

          <div className="skills-categories">
            <div className="skill-category-block red-block">
              <div className="category-header">
                <Flame className="category-icon-mega" />
                <h3>Pompiers / Secours</h3>
              </div>
              <div className="skills-list">
                <div className="skill-item">
                  <Heart className="skill-icon" />
                  <div>
                    <strong>Secourisme PSE1/PSE2</strong>
                    <p>
                      Formation complète et interventions
                      régulières
                    </p>
                  </div>
                </div>
                <div className="skill-item">
                  <Flame className="skill-icon" />
                  <div>
                    <strong>Lutte contre l'incendie</strong>
                    <p>Techniques d'extinction et sécurité</p>
                  </div>
                </div>
                <div className="skill-item">
                  <Shield className="skill-icon" />
                  <div>
                    <strong>Gestion de crise</strong>
                    <p>
                      Décisions rapides en situation d'urgence
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="skill-category-block blue-block">
              <div className="category-header">
                <GraduationCap className="category-icon-mega" />
                <h3>Académiques</h3>
              </div>
              <div className="skills-list">
                <div className="skill-item">
                  <Briefcase className="skill-icon" />
                  <div>
                    <strong>Business mindset</strong>
                    <p>
                      Vision stratégique et analyse de marché
                    </p>
                  </div>
                </div>
                <div className="skill-item">
                  <Lightbulb className="skill-icon" />
                  <div>
                    <strong>Curiosité technologique</strong>
                    <p>Ouverture tech grâce à EPITECH</p>
                  </div>
                </div>
                <div className="skill-item">
                  <Brain className="skill-icon" />
                  <div>
                    <strong>Analyse & stratégie</strong>
                    <p>Approche méthodique et structurée</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="skill-category-block green-block">
              <div className="category-header">
                <Heart className="category-icon-mega" />
                <h3>Soft Skills</h3>
              </div>
              <div className="skills-list">
                <div className="skill-item">
                  <Users className="skill-icon" />
                  <div>
                    <strong>Leadership</strong>
                    <p>Direction et mobilisation d'équipes</p>
                  </div>
                </div>
                <div className="skill-item">
                  <Target className="skill-icon" />
                  <div>
                    <strong>Sang-froid</strong>
                    <p>Calme et lucidité sous pression</p>
                  </div>
                </div>
                <div className="skill-item">
                  <Zap className="skill-icon" />
                  <div>
                    <strong>Énergie positive</strong>
                    <p>Dynamisme communicatif et motivant</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION PROJETS */}
      <section id="projets" className="section">
        <div className="container">
          <div className="section-header-center">
            <Briefcase className="section-icon-mega dark" />
            <h2 className="section-title">
              Projets & Réalisations
            </h2>
            <p className="section-intro">
              Illustrations concrètes de mon parcours et de mon
              engagement
            </p>
          </div>

          <div className="projects-grid-modern">
            <div className="project-card-modern">
              <div className="project-image-modern">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1732126975184-1d2990b7718f?q=80&w=728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Interventions"
                  className="project-img-modern"
                />
                <div className="project-overlay">
                  <Flame className="project-overlay-icon" />
                </div>
              </div>
              <div className="project-content-modern">
                <h3>150+ Interventions d'urgence</h3>
                <p>
                  Incendies, accidents de la route, secours à
                  personnes. Expérience terrain forte et variée.
                </p>
                <div className="project-tags-modern">
                  <span className="tag-modern red">
                    Secourisme
                  </span>
                  <span className="tag-modern red">
                    Urgence
                  </span>
                  <span className="tag-modern red">Équipe</span>
                </div>
              </div>
            </div>

            <div className="project-card-modern">
              <div className="project-image-modern">
                <ImageWithFallback
                  src="https://sapeurs-pompiers65.fr/wp-content/uploads/2025/08/0-52-scaled-1.jpg"
                  alt="Equipment"
                  className="project-img-modern"
                />
                <div className="project-overlay">
                  <Shield className="project-overlay-icon" />
                </div>
              </div>
              <div className="project-content-modern">
                <h3>Formations continues SPV</h3>
                <p>
                  Perfectionnement technique et transmission de
                  compétences aux nouveaux pompiers.
                </p>
                <div className="project-tags-modern">
                  <span className="tag-modern red">
                    Formation
                  </span>
                  <span className="tag-modern red">
                    Leadership
                  </span>
                  <span className="tag-modern red">
                    Transmission
                  </span>
                </div>
              </div>
            </div>

            <div className="project-card-modern">
              <div className="project-image-modern">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1761156896754-ef4be8c857f6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Tennis"
                  className="project-img-modern"
                />
                <div className="project-overlay">
                  <Trophy className="project-overlay-icon" />
                </div>
              </div>
              <div className="project-content-modern">
                <h3>Compétitions Tennis</h3>
                <p>
                  Tournois régionaux et nationaux. Performance
                  sous pression et esprit de compétition.
                </p>
                <div className="project-tags-modern">
                  <span className="tag-modern green">
                    Sport
                  </span>
                  <span className="tag-modern green">
                    Performance
                  </span>
                  <span className="tag-modern green">
                    Compétition
                  </span>
                </div>
              </div>
            </div>

            <div className="project-card-modern">
              <div className="project-image-modern">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1586936893354-362ad6ae47ba?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Business"
                  className="project-img-modern"
                />
                <div className="project-overlay">
                  <Briefcase className="project-overlay-icon" />
                </div>
              </div>
              <div className="project-content-modern">
                <h3>Projets Business School</h3>
                <p>
                  Études de cas, gestion de projet et
                  collaboration avec des entreprises
                  partenaires.
                </p>
                <div className="project-tags-modern">
                  <span className="tag-modern blue">
                    Management
                  </span>
                  <span className="tag-modern blue">
                    Stratégie
                  </span>
                  <span className="tag-modern blue">
                    Innovation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION CONTACT */}

      <section id="contact" className="section section-dark">
        <div className="container">
          <div className="section-header-center">
            <Mail className="section-icon-mega" />
            <h2 className="section-title white">
              Contactez-moi
            </h2>
            <p className="section-intro white">
              Intéressé par mon profil ? Discutons ensemble de
              vos projets
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card glow-card">
              <div className="contact-card-icon green-bg">
                <Download />
              </div>
              <h3>Curriculum Vitae</h3>
              <p>Téléchargez mon CV complet au format PDF</p>
              <a
                href="PAULIN Clovis CV.pdf"
              download
               className="btn btn-modern">
                <Download className="btn-icon" />
                Télécharger mon CV
              </a>
            </div>  
            <div className="contact-card glow-card">
              <div className="contact-card-icon red-bg">
                <Mail />
              </div>
              <h3>Email</h3>
              <p>
                Pour toute opportunité de stage, alternance ou
                collaboration
              </p>
              <a
                href="mailto:clovis.paulin@live.fr"
                className="contact-link-modern">
                clovis.paulin@live.fr
              </a>
            </div>
            <div className="contact-card glow-card">
              <div className="contact-card-icon blue-bg">
                <Linkedin />
              </div>
              <h3>LinkedIn</h3>
              <p>
                Découvrez mon réseau et mes recommandations
                professionnelles
              </p>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-modern"
              >
                Voir mon profil
              </a>
            </div>
          </div>

          <div className="final-cta">
            <div className="final-cta-content">
              <h3>Prêt à collaborer ?</h3>
              <p>
                Stage, alternance, projet associatif ou mission
                freelance : je suis ouvert aux opportunités qui
                me permettront de mettre mes compétences au
                service de projets ambitieux.
              </p>
              <div className="final-badges">
                <span className="final-badge">✓ Fiable</span>
                <span className="final-badge">✓ Engagé</span>
                <span className="final-badge">
                  ✓ Polyvalent
                </span>
                <span className="final-badge">✓ Motivé</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <Flame className="footer-icon" />
              <div>
                <p className="footer-name">Clovis Paulin</p>
                <p className="footer-tagline">
                  Étudiant • Pompier • Sportif
                </p>
              </div>
            </div>
            <p className="footer-text">
              © 2026 - Portfolio professionnel - Tous droits
              réservés
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}