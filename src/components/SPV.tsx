import CardSPV from "./CardSPV";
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

export default function SPV() {
    return <section id="pompier" className="section section-red">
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
            
            <CardSPV titre="Missions d'urgence" contenu="Interventions quotidiennes sur incendies, accidents de la route et secours à personnes. Réactivité et efficacité dans les situations critiques." icon={<Shield className="card-icon pulsing" />} />
            <CardSPV titre="Esprit d'équipe" contenu="Travail en équipe soudée où la confiance et la coordination sont essentielles. Chacun compte sur l'autre pour réussir la mission." icon={<Users className="card-icon pulsing" />} />
            <CardSPV titre="Gestion du stress" contenu="Capacité à garder son sang-froid face à l'urgence et à prendre des décisions rapides sous pression tout en restant lucide." icon={<Activity className="card-icon pulsing" />} />
            <CardSPV titre="Sens des responsabilités" contenu="Engagement fort envers la population. Conscience que chaque intervention peut sauver une vie et faire la différence."icon={<Heart className="card-icon pulsing" />}/>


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
}