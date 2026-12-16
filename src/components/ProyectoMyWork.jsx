import './ProyectosMyWork.css';
import { useState } from "react";
import { Carousel, Modal } from "react-bootstrap";
import { useScrollEffect } from "../hooks/useScrollEfect";
import { useTranslation } from "react-i18next";

import projWorkPlataformaDashboard from "../assets/PlataformaMatcheador-Dashboard.png";
import projWorkPlataformaSection from "../assets/PlataformaMatcheador-Iniciativas.png";
import projWorkExtension from "../assets/ExtensionMatcheador.png";

import react from "../assets/react.png";
import nodejs from "../assets/nodejs.png";
import typescript from "../assets/typescript.png";
import javascript from "../assets/js.png";
import supabase from "../assets/supabase.png";
import postgreSQL from "../assets/postgreSQL.png";
import slack from "../assets/slack.png";
import angular from "../assets/angular.png";
import php from "../assets/php.png";
import mysql from "../assets/mysql.png";
import cypress from "../assets/cypress.webp";
import tiendaNube from "../assets/tiendaNube.png"
import mongoDB from '../assets/mongoDB.png'
import postman from "../assets/postman.png"
import nextjs from "../assets/next-js.svg";
import chatgpt from "../assets/chatgpt.png";

const projectImages = import.meta.glob("../assets/projects/*.webp", {
    eager: true,
    import: "default",
});
const img = (name) => projectImages[`../assets/projects/${name}.webp`];

const myWorkProjects = [
    {
        id: "isthar",
        category: "professional",
        images: [img("qa-automation")],
        tech: [
            { name: "Cypress", icon: cypress },
            { name: "TypeScript", icon: typescript },
            { name: "JavaScript", icon: javascript },
            { name: "MongoDB", icon: mongoDB },
            { name: "Postman", icon: postman }
        ],
        demo: null,
        github: null
    },
    {
        id: "aiagent",
        category: "professional",
        images: [img("ai-agent")],
        tech: [
            { name: "OpenAI", icon: chatgpt },
            { name: "TypeScript", icon: typescript },
            { name: "Next.js", icon: nextjs },
            { name: "PostgreSQL", icon: postgreSQL },
            { name: "n8n" },
            { name: "ManyChat" }
        ],
        demo: null,
        github: null
    },
    {
        id: "matcheador",
        category: "professional",
        images: [projWorkPlataformaDashboard, projWorkPlataformaSection],
        tech: [
            { name: "React", icon: react },
            { name: "TypeScript", icon: typescript },
            { name: "Supabase", icon: supabase },
            { name: "PostgreSQL", icon: postgreSQL },
            { name: "Slack", icon: slack }
        ],
        demo: "https://matcheador.grupokelsoft.com/dashboard/matcheador",
        github: null
    },
    {
        id: "extension",
        category: "professional",
        images: [projWorkExtension],
        tech: [
            { name: "Javascript", icon: javascript },
            { name: "TypeScript", icon: typescript },
            { name: "Supabase", icon: supabase },
            { name: "PostgreSQL", icon: postgreSQL },
            { name: "Slack", icon: slack }
        ],
        demo: null,
        github: null
    },
    {
        id: "consultorio",
        category: "freelance",
        images: [
            img("cmt-1-dashboard"),
            img("cmt-2-turnos"),
            img("cmt-4-datos-paciente"),
            img("cmt-7-historia-medica"),
            img("cmt-11-celular-paciente")
        ],
        tech: [
            { name: "React", icon: react },
            { name: "TypeScript", icon: typescript },
            { name: "Node.js", icon: nodejs },
            { name: "Supabase", icon: supabase },
            { name: "PostgreSQL", icon: postgreSQL },
            { name: "Cypress", icon: cypress }
        ],
        demo: "https://consultorio-m-t.vercel.app/",
        github: null
    },
    {
        id: "courtcenter",
        category: "freelance",
        images: [
            img("cc-1-horario"),
            img("cc-2-reservas"),
            img("cc-3-calendario"),
            img("cc-5-clientes"),
            img("cc-8-celular-reservar")
        ],
        tech: [
            { name: "Angular", icon: angular },
            { name: "TypeScript", icon: typescript },
            { name: "PHP", icon: php },
            { name: "MySQL", icon: mysql }
        ],
        demo: "https://tus-canchas-padel.vercel.app/",
        github: "https://github.com/Redolff/canchas-padel"
    },
    {
        id: "inmobiliaria",
        category: "freelance",
        images: [
            img("inm-1-portada"),
            img("inm-3-filtros"),
            img("inm-5-detalle"),
            img("inm-9-admin-listado"),
            img("inm-12-celular-publico")
        ],
        tech: [
            { name: "Angular", icon: angular },
            { name: "TypeScript", icon: typescript },
            { name: "Supabase", icon: supabase }
        ],
        demo: "https://inmobilaria-adan-gonzales.vercel.app/",
        github: "https://github.com/Redolff/inmobilaria-adan-gonzales"
    },
    {
        id: "pola",
        category: "freelance",
        images: [
            img("pola-1-portada"),
            img("pola-2-categorias"),
            img("pola-4-producto"),
            img("pola-7-celular")
        ],
        tech: [
            { name: "JavaScript", icon: javascript },
            { name: "Tienda Nube", icon: tiendaNube }
        ],
        demo: "https://polaoutfits.com/",
        github: null
    },
];

const filters = ["all", "professional", "freelance"];

const ProjectLinks = ({ project, t }) => (
    <>
        {project.demo && (
            <a
                className="work-link"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
            >
                {t("projects.buttons.visit")}
                <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>
        )}
        {project.github && (
            <a
                className="work-link"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
            >
                {t("projects.buttons.code")}
                <i className="fa-brands fa-github" aria-hidden="true"></i>
            </a>
        )}
    </>
);

const ProyectosMyWork = () => {
    const [visible] = useScrollEffect("scrollEffectProyects");
    const { t } = useTranslation();
    const [filter, setFilter] = useState("all");
    const [selected, setSelected] = useState(null);

    const shown = myWorkProjects.filter(
        (project) => filter === "all" || project.category === filter
    );
    const selectedProject = myWorkProjects.find((project) => project.id === selected);
    const content = (id) => ({
        title: t(`projects.items.${id}.title`),
        role: t(`projects.items.${id}.role`),
        description: t(`projects.items.${id}.description`),
    });

    return (
        <section
            className={`projects-section scrollEffectProyects ${visible ? "visible" : ""}`}
            id="projects"
        >
            <div className="projects-container">

                <header className="projects-header">
                    <span className="projects-eyebrow">// 03</span>
                    <h1>{t("projects.title")}</h1>

                    <div className="projects-filters" role="group">
                        {filters.map((key) => (
                            <button
                                key={key}
                                type="button"
                                className={filter === key ? "active" : ""}
                                aria-pressed={filter === key}
                                onClick={() => setFilter(key)}
                            >
                                {t(`projects.filters.${key}`)}
                            </button>
                        ))}
                    </div>
                </header>

                <div className="projects-grid">
                    {shown.map((project) => {
                        const { title, role } = content(project.id);

                        return (
                            <article className="work-card" key={project.id}>
                                <button
                                    type="button"
                                    className="work-card-open"
                                    onClick={() => setSelected(project.id)}
                                    aria-label={`${t("projects.buttons.details")}: ${title}`}
                                >
                                    <div className="work-card-media">
                                        <img src={project.images[0]} alt="" loading="lazy" />
                                        <span className="work-card-badge">
                                            {t(`projects.filters.${project.category}`)}
                                        </span>
                                    </div>

                                    <div className="work-card-body">
                                        <div className="work-card-head">
                                            <h2>{title}</h2>
                                            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                                        </div>
                                        <p className="work-card-role">{role}</p>
                                    </div>
                                </button>

                                <div className="work-card-footer">
                                    <div className="work-card-tech">
                                        {project.tech.slice(0, 3).map((technology) => (
                                            <span key={technology.name}>{technology.name}</span>
                                        ))}
                                        {project.tech.length > 3 && (
                                            <span>+{project.tech.length - 3}</span>
                                        )}
                                    </div>
                                    <div className="work-card-links">
                                        <ProjectLinks project={project} t={t} />
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

            </div>

            <Modal
                show={Boolean(selectedProject)}
                onHide={() => setSelected(null)}
                size="xl"
                centered
                className="work-modal-root"
                dialogClassName="work-modal"
            >
                {selectedProject && (
                    <>
                        <Modal.Header closeButton closeLabel={t("projects.buttons.close")}>
                            <div>
                                <span className="work-card-role">
                                    {content(selectedProject.id).role}
                                </span>
                                <Modal.Title as="h2">
                                    {content(selectedProject.id).title}
                                </Modal.Title>
                            </div>
                        </Modal.Header>

                        <Modal.Body>
                            <Carousel
                                className="work-carousel"
                                interval={null}
                                controls={selectedProject.images.length > 1}
                                indicators={selectedProject.images.length > 1}
                            >
                                {selectedProject.images.map((image, imageIndex) => (
                                    <Carousel.Item key={imageIndex}>
                                        <img
                                            src={image}
                                            alt={`${content(selectedProject.id).title} - ${imageIndex + 1}`}
                                        />
                                    </Carousel.Item>
                                ))}
                            </Carousel>

                            <p className="work-modal-description">
                                {content(selectedProject.id).description}
                            </p>

                            <div className="work-modal-tech">
                                {selectedProject.tech.map((technology) => (
                                    <span className="technology" key={technology.name}>
                                        {technology.icon && <img src={technology.icon} alt="" />}
                                        {technology.name}
                                    </span>
                                ))}
                            </div>

                            <div className="work-card-links">
                                <ProjectLinks project={selectedProject} t={t} />
                            </div>
                        </Modal.Body>
                    </>
                )}
            </Modal>
        </section>
    );
};

export default ProyectosMyWork;
