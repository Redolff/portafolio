import './Experiencia.css';
import { useScrollEffect } from "../hooks/useScrollEfect";
import { useTranslation } from "react-i18next";

const entries = ["claro", "freelance", "kelsoft", "education"];

const Experiencia = () => {
    const [visible] = useScrollEffect("scrollEffectExperience");
    const { t } = useTranslation();

    return (
        <section
            className={`section-shell experience-section scrollEffectExperience ${visible ? "visible" : ""}`}
            id="experience"
        >
            <span className="section-eyebrow">// 02</span>
            <h1>{t("experience.title")}</h1>

            <ol className="timeline">
                {entries.map((id) => {
                    const item = t(`experience.items.${id}`, { returnObjects: true });

                    return (
                        <li
                            className={`timeline-item ${id === "education" ? "timeline-item-education" : ""}`}
                            key={id}
                        >
                            <span className="timeline-dot" aria-hidden="true"></span>
                            <span className="timeline-period">{item.period}</span>
                            <h2>{item.role}</h2>
                            <p className="timeline-company">
                                {[item.company, item.place].filter(Boolean).join(" · ")}
                            </p>
                            {item.points.length > 0 && (
                                <ul>
                                    {item.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    );
                })}
            </ol>
        </section>
    );
};

export default Experiencia;
