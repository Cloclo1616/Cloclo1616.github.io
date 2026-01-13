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

export default function QuiSuisJe() {
    return <section id="profil" className="section section-profil">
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
}