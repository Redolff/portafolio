import { useTranslation } from "react-i18next";
import imgPortrait from '../assets/profile-portrait.webp'
import myResume from '../resume/Federico-Redolfo-CV.pdf';
import myResumeEn from '../resume/Federico-Redolfo-CV-EN.pdf';

import react from "../assets/react.png";
import angular from "../assets/angular.png";
import typescript from "../assets/typescript.png";
import nodejs from "../assets/nodejs.png";
import cypress from "../assets/cypress.webp";
import mongoDB from "../assets/mongoDB.png";

const chips = [
  { name: "React", icon: react, className: "chip-1" },
  { name: "Angular", icon: angular, className: "chip-2" },
  { name: "Automation", fa: "fa-solid fa-gears", translate: "automation", className: "chip-3" },
  { name: "Cypress", icon: cypress, className: "chip-4" },
  { name: "TypeScript", icon: typescript, className: "chip-5" },
  { name: "Node.js", icon: nodejs, className: "chip-6" },
  { name: "MongoDB", icon: mongoDB, className: "chip-7" },
  { name: "AI", fa: "fa-solid fa-wand-magic-sparkles", translate: "ai", className: "chip-8" },
];

const ContainerInfo = () => {
  const { t, i18n } = useTranslation()
  const isEnglish = i18n.language === "en"

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true"></div>

      <div className="hero-inner">
        <div className="hero-content">
          <span className="hero-eyebrow">{t("containerInfo.eyebrow")}</span>
          <h1>{t("containerInfo.title")}</h1>
          <h2>{t("containerInfo.subtitle")}</h2>
          <p>{t("containerInfo.description")}</p>

          <div className="hero-actions">
            <a className="btn-tech" href="#projects">
              {t("containerInfo.viewProjects")}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a className="btn-outline" href={isEnglish ? myResumeEn : myResume} download={isEnglish ? "Federico-Redolfo-CV-EN.pdf" : "Federico-Redolfo-CV.pdf"}>
              {t("aboutMe.button")}
              <i className="fa-solid fa-download" aria-hidden="true"></i>
            </a>
            <a className="btn-link" href="#contact">
              {t("containerInfo.button")}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-portrait">
            <img src={imgPortrait} alt="Federico Redolfo" />
          </div>
          {chips.map((chip) => (
            <span className={`hero-chip ${chip.className}`} key={chip.name}>
              {chip.icon
                ? <img src={chip.icon} alt="" />
                : <i className={chip.fa} aria-hidden="true"></i>}
              {chip.translate ? t(`containerInfo.chips.${chip.translate}`) : chip.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContainerInfo;
