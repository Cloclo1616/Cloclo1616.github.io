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

export default function Parcours() {
    return <section id="parcours" className="section section-blue">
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
}