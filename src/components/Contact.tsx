import { ImageWithFallback } from "./ImageWithFallback"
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

export default function Contact() {
    return <section id="contact" className="section section-dark">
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
}