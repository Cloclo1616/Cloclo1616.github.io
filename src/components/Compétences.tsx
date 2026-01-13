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

export default function Compétences() {
    return <section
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
}