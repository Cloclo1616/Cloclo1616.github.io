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

export default function Sport() {
    return <section id="sport" className="section section-green">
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
}