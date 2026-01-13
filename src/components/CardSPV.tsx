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

export default function CardSPV({titre, contenu, icon}: {titre: string, contenu: string, icon: any}) {
    return  <div className="info-card red glass zoom">
              {/* <Shield className="card-icon pulsing" /> */}
              {icon}
              <h3>{titre}</h3>
              <p>
                {contenu}
              </p>
            </div>
}