import { useState } from "react";
import { Hand, X } from "lucide-react";
import { Link } from "react-router-dom";
import styles from "./FloatingButton.module.css";
import { useLanguage } from "../../LanguageContext";

const FloatingButton = () => {
  const { language } = useLanguage();
  const en = language === "en";
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.floatingContainer}>
      <div className={styles.tooltipContainer}>
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className={`${styles.mainButton} ${
            isOpen ? styles.rotated : ""
          }`}
          aria-label={
            isOpen
              ? en ? "Close assistance" : "Fermer l’aide"
              : en ? "Open assistance" : "Ouvrir l’aide"
          }
          aria-expanded={isOpen}
          aria-controls="floating-assistance"
        >
          <div className={styles.iconWrapper}>
            {isOpen ? <X /> : <Hand />}
          </div>
        </button>

        <div className={styles.tooltip}>
          {isOpen
            ? en ? "Close" : "Fermer "
            : en ? "Click to open" : "Ouvrir en cliquant"}
        </div>
      </div>

      <div
        id="floating-assistance"
        aria-hidden={!isOpen}
        className={`${styles.animatedContent} ${
          isOpen ? styles.slideIn : styles.slideOut
        }`}
      >
        <div className={styles.contentText}>
          <h5>{en ? "Need help?" : "Besoin d’aide ?"}</h5>
          <Link
            to="/assistance"
            className={styles.pulseButton}
            tabIndex={isOpen ? 0 : -1}
          >
            {en ? "Click here" : "Cliquez ici"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FloatingButton;