import { useScrollEffect } from '../hooks/useScrollEfect';
import { useTranslation } from 'react-i18next';

const cards = [
    { key: "qa", icon: "fa-solid fa-vial-circle-check" },
    { key: "fullstack", icon: "fa-solid fa-layer-group" },
    { key: "ai", icon: "fa-solid fa-wand-magic-sparkles" },
];

const SobreMi = () => {
    const [visible] = useScrollEffect("scrollEffectAbout")
    const { t } = useTranslation()

    return (
        <section className={`section-shell about-section scrollEffectAbout ${visible && "visible"}`} id='aboutMe'>
            <span className="section-eyebrow">// 01</span>
            <h1>{t("aboutMe.title")}</h1>

            <div className="about-grid">
                <div className="about-text">
                    <p>{t("aboutMe.paragraph1")}</p>
                    <p>{t("aboutMe.paragraph2")}</p>
                    <p>{t("aboutMe.paragraph3")}</p>
                </div>

                <div className="about-cards">
                    {cards.map((card) => (
                        <article className="about-card" key={card.key}>
                            <span className="about-card-icon">
                                <i className={card.icon} aria-hidden="true"></i>
                            </span>
                            <div>
                                <h2>{t(`aboutMe.cards.${card.key}.title`)}</h2>
                                <p>{t(`aboutMe.cards.${card.key}.text`)}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default SobreMi
