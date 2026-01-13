import { useState } from "react";
import { Flame, Shield, Trophy, Briefcase } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";
import type { ReactNode } from "react";


type Project = {
  title: string;
  description: string;
  image: string;
  icon: ReactNode;
  tags: string[];
  color: string;
};

export default function Projets() {
  const [currentProject, setCurrentProject] = useState(0);


  const projects: Project[] = [
    {
      title: "150+ Interventions d'urgence",
      description:
        "Incendies, accidents de la route, secours à personnes. Expérience terrain forte et variée.",
      image:
        "https://images.unsplash.com/photo-1732126975184-1d2990b7718f?q=80&w=728&auto=format&fit=crop",
      icon: <Flame className="project-overlay-icon" />,
      tags: ["Secourisme", "Urgence", "Équipe"],
      color: "red",
    },
    {
      title: "Formations continues SPV",
      description:
        "Perfectionnement technique et transmission de compétences aux nouveaux pompiers.",
      image:
        "https://sapeurs-pompiers65.fr/wp-content/uploads/2025/08/0-52-scaled-1.jpg",
      icon: <Shield className="project-overlay-icon" />,
      tags: ["Formation", "Leadership", "Transmission"],
      color: "red",
    },
    {
      title: "Compétitions Tennis",
      description:
        "Tournois régionaux et nationaux. Performance sous pression et esprit de compétition.",
      image:
        "https://images.unsplash.com/photo-1761156896754-ef4be8c857f6?q=80&w=687&auto=format&fit=crop",
      icon: <Trophy className="project-overlay-icon" />,
      tags: ["Sport", "Performance", "Compétition"],
      color: "green",
    },
    {
      title: "Projets Business School",
      description:
        "Études de cas, gestion de projet et collaboration avec des entreprises partenaires.",
      image:
        "https://images.unsplash.com/photo-1586936893354-362ad6ae47ba?q=80&w=1170&auto=format&fit=crop",
      icon: <Briefcase className="project-overlay-icon" />,
      tags: ["Management", "Stratégie", "Innovation"],
      color: "blue",
    },
  ];

  const prev = () =>
    setCurrentProject(
      currentProject === 0 ? projects.length - 1 : currentProject - 1
    );

  const next = () =>
    setCurrentProject(
      currentProject === projects.length - 1 ? 0 : currentProject + 1
    );

  return (
    <section id="projets" className="section">
      <div className="container">
        <div className="section-header-center">
          <Briefcase className="section-icon-mega dark" />
          <h2 className="section-title">Projets & Réalisations</h2>
          <p className="section-intro">
            Illustrations concrètes de mon parcours et de mon engagement
          </p>
        </div>

        <div className="carousel">
          <button className="carousel-btn" onClick={prev}>‹</button>

          <div className="carousel-track">
            {[-1, 0, 1].map((offset) => {
              const index =
                (currentProject + offset + projects.length) %
                projects.length;

              const project = projects[index]!;

              return (
                <div
                  key={index}
                  className={`project-card-modern ${
                    offset === 0 ? "active" : offset === -1 ? "prev" : "next"
                  }`}
                >
                  <div className="project-image-modern">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="project-img-modern"
                    />
                    <div className="project-overlay">{project.icon}</div>
                  </div>

                  <div className="project-content-modern">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="project-tags-modern">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className={`tag-modern ${project.color}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button className="carousel-btn" onClick={next}>›</button>
        </div>
      </div>
    </section>
  );
}
