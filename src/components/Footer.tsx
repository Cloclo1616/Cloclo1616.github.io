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

export default function Footer() {
    return <footer className="footer">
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
}