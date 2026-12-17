//  /Contact/Contact.jsx
import { useEffect, memo, lazy, useState, useRef, Suspense } from "react";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css";
import { Mail, Phone, MapPin, Clock, Send, ShieldCheck } from "lucide-react";
import { images } from "../../assets/images";
import AccesTerminalPage from "../màpping/AccesTerminalPage";
import { colors } from "../../Styles/colors";
import SEO from "../Savoirfaire/Seoglobale";
import { BUSINESS_INFO } from "../../seoConfig";
import { useLanguage } from "../../LanguageContext";

const emailjsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const emailjsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const emailjsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const Headercontact = lazy(() => import("./Headercontact"));
const Footer = lazy(() => import("../Accueil/Footerr"));

const MemoHeader = memo(Headercontact);
const MemoFooter = memo(Footer);

export default function Contact() {
  const { language } = useLanguage();
  const t = (fr, en) => (language === "en" ? en : fr);
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState(null);
  const sendingRef = useRef(false);

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const validateForm = (event) => {
    const form = event.currentTarget;

    const name = (form.elements.namedItem("name").value || "").trim();
    const email = (form.elements.namedItem("email").value || "").trim();
    const message = (form.elements.namedItem("message").value || "").trim();

    const newErrors = {};

    // Nom : lettres + accents + espaces + ' -
    const nameOk = /^[a-zA-ZÀ-ÿ' -]{2,50}$/.test(name);
    if (!nameOk) newErrors.name = "name";

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    if (!emailOk || email.length > 120)
      newErrors.email = "email";

    if (message.length < 10 || message.length > 1200) {
      newErrors.message = "message";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      event.preventDefault();
      return false;
    }

    setErrors({});
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sendingRef.current) return;
    setSendStatus(null);
    if (!validateForm(event)) return;

    if (!emailjsServiceId || !emailjsTemplateId || !emailjsPublicKey) {
      setSendStatus({ type: "error", code: "unavailable" });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    sendingRef.current = true;
    setIsSending(true);
    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: emailjsServiceId,
          template_id: emailjsTemplateId,
          user_id: emailjsPublicKey,
          template_params: {
            name: String(formData.get("name") || "").trim(),
            email: String(formData.get("email") || "").trim(),
            message: String(formData.get("message") || "").trim(),
          },
        }),
      });
      if (!response.ok) {
        const detail = await response.text();
        console.error("[EmailJS] Envoi refusé", {
          status: response.status,
          detail,
        });
        throw new Error("EmailJS request failed");
      }
      form.reset();
      setSendStatus({ type: "success", code: "success" });
    } catch {
      setSendStatus({ type: "error", code: "failed" });
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  };

  return (
    <Page>
      <SEO
        title={t("Contacter un avocat à Conakry | AOD AVOCATS", "Contact a lawyer in Conakry | AOD AVOCATS")}
        description={t("Contactez le cabinet AOD AVOCATS à Conakry : formulaire, téléphone, email et localisation pour vos besoins de conseil et de représentation.", "Contact AOD AVOCATS in Conakry by form, telephone or email, or find our office for legal advice and representation.")}
        keywords={t("contacter un avocat à Conakry, cabinet d’avocats Guinée, AOD AVOCATS", "contact a lawyer in Conakry, law firm Guinea, AOD AVOCATS")}
        lang={language}
      />

      <Suspense fallback={<div />}>
        <MemoHeader />
      </Suspense>

      <Main>
        {/* Section Formulaire */}
        <FormSection id="contact-form">
          <Container>
            <FormSectionHead data-aos="fade-up">
              <FormKicker>
                <ShieldCheck size={16} />
                <span>{t("Confidentialité et écoute attentive", "Confidentiality and attentive listening")}</span>
              </FormKicker>

              <H2>{t("Parlons de votre besoin juridique", "Let us discuss your legal needs")}</H2>
              <Lead>
                {t("Décrivez brièvement votre situation. Nous vous orientons vers la démarche la plus adaptée et revenons vers vous dans les meilleurs délais.", "Briefly describe your circumstances. We will guide you towards the most appropriate course of action and get back to you as soon as possible.")}
              </Lead>
            </FormSectionHead>

            <CardGrid>
              {/* Visuel */}
              <VisualCard data-aos="fade-right" $img={images.keitaseul2}>
                <VisualOverlay />
                <VisualContent>
                  <VisualTitle>{BUSINESS_INFO.name}</VisualTitle>
                  <VisualText>
                    {t("Conseil, contentieux, conformité et accompagnement stratégique. Une approche rigoureuse, orientée résultats.", "Advisory, dispute resolution, compliance and strategic support. A rigorous, results-oriented approach.")}
                  </VisualText>

                  <MiniList>
                    <MiniItem as="a" href="mailto:contact@aod-avocats.com">
                      <Mail size={16} />
                      <span>contact@aod-avocats.com</span>
                    </MiniItem>

                    <MiniItem as="a" href={BUSINESS_INFO.phoneHref}>
                      <Phone size={16} />
                      <span>{BUSINESS_INFO.phone}</span>
                    </MiniItem>

                    <MiniItem
                      as="button"
                      type="button"
                      onClick={() =>
                        document
                          .getElementById("contact-map")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      <MapPin size={16} />
                      <span>{t("Localisation — Conakry", "Location — Conakry")}</span>
                    </MiniItem>

                    <MiniItem as="div">
                      <Clock size={16} />
                      <span>
                        {language === "en"
                          ? BUSINESS_INFO.hoursEn
                          : BUSINESS_INFO.hours}
                      </span>
                    </MiniItem>
                  </MiniList>
                </VisualContent>
              </VisualCard>

              {/* Formulaire */}
              <FormCard data-aos="fade-left" aria-labelledby="contact-form-title">
                <FormTitle id="contact-form-title">{t("Écrivez au cabinet", "Write to the firm")}</FormTitle>
                <FormSubtitle>
                  {t("Remplissez les informations ci-dessous. Nous vous répondrons dès que possible.", "Complete the information below. We will reply as soon as possible.")}
                </FormSubtitle>

                <Form
                  onSubmit={handleSubmit}
                  aria-busy={isSending}
                  noValidate
                  autoComplete="on"
                >
                  <Row2>
                    <Field>
                      <Label htmlFor="name">{t("Nom", "Name")}</Label>
                      <Input
                        id="name"
                        type="text"
                        name="name"
                        placeholder={t("Votre nom", "Your name")}
                        autoComplete="name"
                        maxLength={50}
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                      />
                      {errors.name ? (
                        <Error id="contact-name-error" role="alert">
                          {t("Nom : 2 à 50 caractères (lettres, espaces, apostrophes, tirets).", "Name: 2 to 50 characters (letters, spaces, apostrophes and hyphens).")}
                        </Error>
                      ) : null}
                    </Field>

                    <Field>
                      <Label htmlFor="email">{t("Email", "Email address")}</Label>
                      <Input
                        id="email"
                        type="email"
                        name="email"
                        placeholder={t("Votre email", "Your email address")}
                        autoComplete="email"
                        maxLength={120}
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                      />
                      {errors.email ? (
                        <Error id="contact-email-error" role="alert">
                          {t("Veuillez entrer une adresse email valide (max 120 caractères).", "Please enter a valid email address (maximum 120 characters).")}
                        </Error>
                      ) : null}
                    </Field>
                  </Row2>

                  <Field>
                    <Label htmlFor="message">{t("Message", "Message")}</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows="6"
                      placeholder={t("Expliquez votre besoin (contexte, objectif, urgence éventuelle)…", "Describe your needs (context, objective and any urgency)…")}
                      minLength={10}
                      maxLength={1200}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                    />
                    {errors.message ? (
                      <Error id="contact-message-error" role="alert">
                        {t("Message : entre 10 et 1200 caractères.", "Message: between 10 and 1,200 characters.")}
                      </Error>
                    ) : null}
                  </Field>

                  <Actions>
                    <Primary type="submit" disabled={isSending}>
                      <Send size={18} />
                      {isSending ? t("Envoi en cours…", "Sending…") : t("Envoyer", "Send")}
                    </Primary>

                    <Ghost
                      as="a"
                      href={BUSINESS_INFO.phoneHref}
                      title={t("Appeler le cabinet", "Call the firm")}
                    >
                      <Phone size={18} />
                      {t("Appeler", "Call")} {BUSINESS_INFO.phone}
                    </Ghost>
                    <Ghost
                      as="a"
                      href="mailto:contact@aod-avocats.com"
                      title={t("Envoyer un email", "Send an email")}
                    >
                      <Mail size={18} />
                      Email
                    </Ghost>
                  </Actions>
                  {sendStatus && (
                    <p role={sendStatus.type === "error" ? "alert" : "status"}>
                      {t(
                        {
                          unavailable: "Le formulaire est temporairement indisponible. Veuillez contacter le cabinet par email ou par téléphone.",
                          success: "Votre message a bien été envoyé. Le cabinet vous répondra dès que possible.",
                          failed: "L’envoi n’a pas pu être confirmé. Veuillez réessayer plus tard ou contacter le cabinet par email.",
                        }[sendStatus.code],
                        {
                          unavailable: "The form is temporarily unavailable. Please contact the firm by email or telephone.",
                          success: "Your message has been sent successfully. The firm will reply as soon as possible.",
                          failed: "We could not confirm that your message was sent. Please try again later or contact the firm by email.",
                        }[sendStatus.code]
                      )}
                    </p>
                  )}
                  <FinePrint>
                    {t("Vos informations sont utilisées uniquement pour répondre à votre demande.", "Your information will only be used to respond to your enquiry.")}
                  </FinePrint>
                </Form>
              </FormCard>
            </CardGrid>
          </Container>
        </FormSection>

        {/* Section Map (intégration propre) */}
        <Section id="contact-map">
          <Container>
            <SectionHead data-aos="fade-up">
              <H2>{t("Localisation du cabinet", "Find the firm")}</H2>
              <Lead>
                {t("Consultez la carte et lancez l’itinéraire. Vous pouvez aussi activer “Me localiser” pour démarrer depuis votre position.", "View the map and get directions. You can also select “Locate me” to start from your current location.")}
              </Lead>
            </SectionHead>

            <MapSurface data-aos="fade-up">
              <AccesTerminalPage />
            </MapSurface>
          </Container>
        </Section>
      </Main>

      <FooterWrap>
        <Suspense fallback={<div />}>
          <MemoFooter />
        </Suspense>
      </FooterWrap>
    </Page>
  );
}

/* =========================
   STYLES
========================= */

const Page = styled.div`
  min-height: 100vh;
  background: radial-gradient(
      1200px 520px at 15% 10%,
      rgba(52, 146, 208, 0.08),
      transparent 60%
    ),
    radial-gradient(
      900px 520px at 85% 0%,
      rgba(52, 146, 208, 0.1),
      transparent 60%
    ),
    linear-gradient(
      180deg,
      ${colors.blueMarine} 0%,
      ${colors.bgDark} 65%,
      ${colors.bgDark} 100%
    );
  color: ${colors.white};
`;

const Main = styled.main`
  position: relative;
`;

const Section = styled.section`
  padding: 56px 0;

  @media (max-width: 768px) {
    padding: 42px 0;
  }
`;

const FormSection = styled(Section)`
  position: relative;
  isolation: isolate;
  padding: clamp(3.75rem, 7vw, 6rem) 0;
  background:
    radial-gradient(
      circle at 100% 0,
      rgba(52, 146, 208, 0.1),
      transparent 24rem
    ),
    var(--aod-surface);
  color: var(--aod-ink);

  &::before {
    position: absolute;
    z-index: 0;
    top: 5rem;
    right: -12rem;
    width: 31rem;
    height: 31rem;
    border: 1px solid rgba(52, 146, 208, 0.18);
    border-radius: 50%;
    content: "";
    pointer-events: none;
  }
`;

const Container = styled.div`
  position: relative;
  z-index: 1;
  width: min(1200px, calc(100% - 32px));
  margin: 0 auto;
`;

const SectionHead = styled.div`
  margin-bottom: 16px;
`;

const FormSectionHead = styled(SectionHead)`
  margin-bottom: clamp(1.5rem, 3vw, 2rem);

  h2 {
    color: var(--aod-navy);
    font-size: clamp(2rem, 3.8vw, 3rem);
  }

  p {
    color: var(--aod-muted);
  }
`;

const Kicker = styled.div`
  width: fit-content;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--aod-radius);
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(16, 18, 36, 0.4);
  backdrop-filter: blur(10px);
  color: rgba(255, 255, 255, 0.9);
  font-size: 13px;

  svg {
    color: var(--aod-accent);
  }
`;

const FormKicker = styled(Kicker)`
  border-color: rgba(146, 116, 29, 0.28);
  background: rgba(52, 146, 208, 0.14);
  color: var(--aod-navy);
  backdrop-filter: none;

  svg {
    color: #3492D0;
  }
`;

const H2 = styled.h2`
  margin: 12px 0 0;
  color: inherit;
  font-family: var(--aod-display);
  font-size: clamp(22px, 3vw, 30px);
  letter-spacing: -0.02em;
  font-weight: 900;

  &::before {
    display: inline-block;
    width: 1.5rem;
    height: 1px;
    margin: 0 0.7rem 0.25rem 0;
    background: var(--aod-accent);
    content: "";
  }

  &::after {
    display: inline-block;
    width: 0.42rem;
    height: 0.42rem;
    margin: 0 0 0.12rem 0.55rem;
    border: 1px solid var(--aod-accent);
    border-radius: 50%;
    content: "";
  }
`;

const Lead = styled.p`
  margin: 10px 0 0;
  max-width: 78ch;
  color: rgba(255, 255, 255, 0.84);
  font-size: 14.5px;
  line-height: 1.7;
`;

const CardGrid = styled.div`
  margin-top: 1.5rem;
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: clamp(1rem, 2.5vw, 2rem);

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const VisualCard = styled.div`
  position: relative;
  isolation: isolate;
  border-radius: var(--aod-radius);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background-image: url(${(p) => p.$img});
  background-size: cover;
  background-position: center;
  min-height: 520px;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);

  &::before {
    position: absolute;
    z-index: 1;
    top: -7rem;
    right: -6rem;
    width: 24rem;
    height: 24rem;
    border: 1px solid rgba(52, 146, 208, 0.5);
    border-radius: 50%;
    content: "";
    pointer-events: none;
  }

  &::after {
    position: absolute;
    z-index: 1;
    right: 0;
    bottom: 34%;
    width: 3.5rem;
    border-top: 1px dashed rgba(52, 146, 208, 0.75);
    content: "";
    pointer-events: none;
  }

  @media (max-width: 980px) {
    min-height: 360px;
  }
`;

const VisualOverlay = styled.div`
  position: absolute;
  z-index: 0;
  inset: 0;
  background: radial-gradient(
      900px 420px at 15% 10%,
      rgba(52, 146, 208, 0.08),
      transparent 60%
    ),
    radial-gradient(
      900px 420px at 85% 10%,
      rgba(52, 146, 208, 0.14),
      transparent 60%
    ),
    linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.3) 0%,
      rgba(16, 18, 36, 0.78) 55%,
      rgba(16, 42, 67, 0.92) 100%
    );
`;

const VisualContent = styled.div`
  position: absolute;
  z-index: 2;
  inset: 0;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 12px;
`;

const VisualTitle = styled.div`
  color: #fff;
  font-family: var(--aod-display);
  font-weight: 900;
  font-size: 18px;
  letter-spacing: 0.02em;

  &::before {
    display: inline-block;
    width: 1.5rem;
    height: 1px;
    margin: 0 0.6rem 0.25rem 0;
    background: var(--aod-accent);
    content: "";
  }
`;

const VisualText = styled.div`
  color: rgba(255, 255, 255, 0.85);
  font-size: 13.8px;
  line-height: 1.6;
  max-width: 54ch;
`;

const MiniList = styled.div`
  display: grid;
  gap: 10px;
  margin-top: 6px;
`;

const MiniItem = styled.div`
  min-height: 42px;
  padding: 0 12px;
  border-radius: var(--aod-radius);
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(16, 18, 36, 0.4);
  backdrop-filter: blur(10px);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  transition: transform 0.12s ease, background 0.12s ease;

  svg {
    flex: 0 0 auto;
    color: var(--aod-accent);
  }

  &:is(a, button) {
    cursor: pointer;
  }

  &:is(a, button):hover {
    transform: translateY(-1px);
    background: rgba(255, 255, 255, 0.07);
  }
`;

const FormCard = styled.div`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(1.25rem, 3vw, 2rem);
  border: 1px solid var(--aod-border);
  border-top: 3px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: #fff;
  box-shadow: 0 1.25rem 3rem rgba(16, 42, 67, 0.08);

  &::before {
    position: absolute;
    z-index: 0;
    top: -8rem;
    right: -7rem;
    width: 22rem;
    height: 22rem;
    border: 1px solid rgba(52, 146, 208, 0.23);
    border-radius: 50%;
    content: "";
    pointer-events: none;
  }

  > * {
    position: relative;
    z-index: 1;
  }
`;

const FormTitle = styled.h3`
  margin: 0;
  color: var(--aod-navy);
  font-family: var(--aod-display);
  font-size: clamp(1.4rem, 2.4vw, 1.8rem);
  font-weight: 650;
`;

const FormSubtitle = styled.p`
  margin: 0.5rem 0 0;
  color: var(--aod-muted);
  font-size: 0.9rem;
  line-height: 1.7;
`;

const Form = styled.form`
  margin-top: 14px;
  display: grid;
  gap: 14px;
`;

const Row2 = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: grid;
  gap: 6px;
`;

const Label = styled.label`
  color: var(--aod-navy);
  font-size: 0.84rem;
  font-weight: 700;
`;

const baseInput = `
  width: 100%;
  min-height: 48px;
  border-radius: var(--aod-radius);
  border: 1px solid var(--aod-border);
  background: #fff;
  color: var(--aod-ink);
  padding: 0.75rem 0.85rem;
  outline: none;
  transition: box-shadow 160ms ease, border-color 160ms ease;

  &::placeholder {
    color: #718294;
  }

  &:focus {
    border-color: #3492D0;
    box-shadow: 0 0 0 3px rgba(52, 146, 208, 0.24);
  }

  &[aria-invalid="true"] {
    border-color: #b42318;
  }
`;

const Input = styled.input`
  ${baseInput}
`;

const Textarea = styled.textarea`
  ${baseInput}
  resize: vertical;
  min-height: 10rem;
`;

const Error = styled.div`
  padding: 0.6rem 0.7rem;
  border: 1px solid rgba(180, 35, 24, 0.22);
  border-radius: var(--aod-radius);
  background: rgba(180, 35, 24, 0.06);
  color: #8f1d14;
  font-size: 0.8rem;
`;

const Actions = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 4px;
`;

const Primary = styled.button`
  min-height: 46px;
  padding: 0.65rem 1rem;
  border: 1px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: var(--aod-accent);
  color: var(--aod-navy);
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  transition:
    transform 160ms ease,
    background-color 160ms ease,
    border-color 160ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: var(--aod-navy);
    background: var(--aod-navy);
    color: #fff;
  }

  &:focus-visible {
    outline: 3px solid var(--aod-navy);
    outline-offset: 3px;
  }
`;

const Ghost = styled.a`
  min-height: 46px;
  padding: 0.65rem 0.9rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  color: var(--aod-navy);
  font-weight: 700;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  transition:
    transform 160ms ease,
    background-color 160ms ease,
    border-color 160ms ease;

  &:hover {
    transform: translateY(-1px);
    border-color: rgba(146, 116, 29, 0.5);
    background: var(--aod-surface);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }
`;

const FinePrint = styled.div`
  margin-top: 0.25rem;
  color: var(--aod-muted);
  font-size: 0.78rem;
  line-height: 1.6;
`;

const MapSurface = styled.div`
  margin-top: 14px;
  border-radius: var(--aod-radius);
  overflow: hidden;
  border: 1px solid rgba(52, 146, 208, 0.3);
  box-shadow: 0 1.25rem 3rem rgba(0, 0, 0, 0.28);
`;

const FooterWrap = styled.div`
  margin-top: 32px;
`;
