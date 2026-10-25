import { Container, Row, Col } from "react-bootstrap"
import { useEffect, useState } from "react";
import { useScrollEffect } from "../hooks/useScrollEfect";
import { useTranslation } from "react-i18next";

const WHATSAPP_NUMBER = "5491128661758"
const EMAIL = "redolfofederico@gmail.com"
const LINKEDIN = "https://www.linkedin.com/in/federico-nahuel-redolfo/"

const Contacto = () => {
    const { t } = useTranslation()
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("contact.whatsappMessage"))}`

    const formInitialDetails = {
        firstName: "",
        lastName: "",
        email: "",
        message: "",
    };

    const [formDetails, setFormDetails] = useState(formInitialDetails);
    const [buttonText, setButtonText] = useState("")
    const [status, setStatus] = useState({})
    const [visible] = useScrollEffect("scrollEffectContact")

    useEffect(() => {
        setButtonText(t("contact.send"));
    }, [t]);


    const onFormUpdate = (category, value) => {
        setFormDetails({
            ...formDetails,
            [category]: value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formDetails.message === "" || formDetails.email === "" ||
            formDetails.firstName === "" || formDetails.lastName === "") {
            return setStatus({
                success: false,
                message: t("contact.incomplete")
            })
        }
        setButtonText(t('contact.sending'))
        try {
            const response = await fetch(
                "https://backend-portafolio-liard.vercel.app/contact",
                {
                    method: 'POST',
                    headers: {
                        "Content-type": "application/json;charset=utf-8",
                    },
                    body: JSON.stringify(formDetails),
                }
            );
            const result = await response.json();
            if (result.code === 200) {
                setFormDetails(formInitialDetails)
                setStatus({
                    success: true,
                    message: t("contact.success")
                })
            } else {
                setStatus({
                    success: false,
                    message: t("contact.error"),
                });
            }
        } catch {
            setStatus({
                success: false,
                message: t("contact.error"),
            });
        } finally {
            setButtonText(t("contact.send"))
        }
    }

    return (
        <div
            className={`scrollEffectContact ${visible && "visible"}`}
            id="contact"
        >
            <span className="section-eyebrow">// 05</span>
            <h1>{t("contact.title")}</h1>

            <div className="contact-direct">
                <a className="contact-direct-item contact-whatsapp" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                    <span>WhatsApp</span>
                </a>
                <a className="contact-direct-item" href={`mailto:${EMAIL}`}>
                    <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                    <span>{t("contact.emailDirect")}</span>
                </a>
                <a className="contact-direct-item" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i>
                    <span>LinkedIn</span>
                </a>
            </div>

            <p className="contact-or">{t("contact.orForm")}</p>

            <Container className="d-flex">
                <form onSubmit={handleSubmit}>
                    <Row className="form-contact">
                        <Col size={12} sm={6} className="px-1">
                            <input
                                type="text"
                                value={formDetails.firstName}
                                placeholder={t("contact.firstName")}
                                onChange={(e) => onFormUpdate("firstName", e.target.value)}
                            />
                        </Col>
                        <Col size={12} sm={6} className="px-1">
                            <input
                                type="text"
                                value={formDetails.lastName}
                                placeholder={t("contact.lastName")}
                                onChange={(e) => onFormUpdate("lastName", e.target.value)}
                            />
                        </Col>
                        <Col size={12} sm={12} className="px-1">
                            <input
                                type="email"
                                value={formDetails.email}
                                placeholder={t("contact.email")}
                                onChange={(e) => onFormUpdate("email", e.target.value)}
                            />
                        </Col>
                        <Col size={12} sm={12} className="px-1">
                            <textarea
                                rows="6"
                                value={formDetails.message}
                                placeholder={t("contact.message")}
                                onChange={(e) => onFormUpdate("message", e.target.value)}
                            />
                            <Col sm={1} className="d-flex send">
                                <button type="submit">
                                    <span>{buttonText}</span>
                                </button>
                            </Col>
                        </Col>
                        {status.message && (
                            <Col>
                                <p className={status.success === false ? "danger" : "success"}>
                                    {status.message}
                                </p>
                            </Col>
                        )}
                    </Row>
                </form>
            </Container>
        </div>
    )
}

export default Contacto;