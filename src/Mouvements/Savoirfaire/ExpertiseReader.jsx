import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  MessageCircle,
  Pause,
  Play,
} from "lucide-react";
import styled, { css, keyframes } from "styled-components";
import { expertiseAreas, expertiseAreasEnglish } from "./expertiseReaderContent";
import { useLanguage } from "../../LanguageContext";

const AUTO_ADVANCE_STORAGE_KEY = "aod-expertise-auto-advance";

const advance = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

const ReaderLayout = styled.section`
  display: grid;
  position: relative;
  grid-template-columns: minmax(15rem, 0.78fr) minmax(0, 1.7fr);
  gap: clamp(1.25rem, 3vw, 2.5rem);
  align-items: start;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Sidebar = styled.nav`
  position: sticky;
  top: 6rem;
  overflow: hidden;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  box-shadow: 0 0.75rem 2rem rgba(16, 42, 67, 0.07);

  @media (max-width: 800px) {
    position: static;
  }
`;

const SidebarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.1rem;
  border-bottom: 1px solid var(--aod-border);

  span:first-child {
    color: var(--aod-navy);
    font-size: 0.82rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    &::before {
      display: inline-block;
      width: 1.15rem;
      margin-right: 0.5rem;
      border-top: 1px solid var(--aod-accent);
      content: "";
      vertical-align: middle;
    }
  }

  span:last-child {
    color: var(--aod-muted);
    font-size: 0.82rem;
    font-variant-numeric: tabular-nums;
  }
`;

const TopicList = styled.ol`
  max-height: min(65vh, 42rem);
  margin: 0;
  overflow-y: auto;
  padding: 0.35rem 0.75rem;
  scrollbar-color: var(--aod-accent) transparent;
  scrollbar-width: thin;

  @media (max-width: 800px) {
    max-height: 14rem;
  }
`;

const TopicItem = styled.li`
  list-style: none;

  & + & {
    border-top: 1px dotted rgba(16, 42, 67, 0.25);
  }
`;

const TopicButton = styled.button`
  display: grid;
  width: 100%;
  min-height: 3.9rem;
  grid-template-columns: 2.5rem minmax(0, 1fr) 1.25rem;
  align-items: center;
  gap: 0.7rem;
  padding: 0.7rem 0.55rem;
  border: 0;
  border-radius: var(--aod-radius);
  background: ${({ $active }) =>
    $active ? "rgba(52, 146, 208, 0.14)" : "transparent"};
  color: ${({ $active }) =>
    $active ? "var(--aod-navy)" : "var(--aod-muted)"};
  cursor: pointer;
  text-align: left;
  transition: background-color 180ms ease, color 180ms ease;

  &:hover {
    background: rgba(52, 146, 208, 0.11);
    color: var(--aod-navy);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 2px;
  }

  span:nth-child(2) {
    font-size: 0.94rem;
    font-weight: ${({ $active }) => ($active ? 750 : 600)};
    line-height: 1.35;
  }
`;

const TopicIcon = styled.span`
  display: grid;
  width: 2.35rem;
  height: 2.35rem;
  place-items: center;
  border: 1px solid
    ${({ $active }) =>
      $active ? "rgba(16, 42, 67, 0.2)" : "var(--aod-border)"};
  border-radius: 50%;
  background: ${({ $active }) => ($active ? "var(--aod-navy)" : "#fff")};
  color: ${({ $active }) => ($active ? "var(--aod-accent)" : "var(--aod-muted)")};
  transition: background-color 180ms ease, color 180ms ease, transform 180ms ease;

  svg {
    transform: ${({ $active }) => ($active ? "scale(1.08)" : "scale(1)")};
    transition: transform 180ms ease;
  }
`;

const TopicArrow = styled(ChevronRight)`
  color: var(--aod-muted);
  opacity: ${({ $active }) => ($active ? 1 : 0.35)};
  transform: ${({ $active }) => ($active ? "translateX(2px)" : "none")};
  transition: opacity 180ms ease, transform 180ms ease;
`;

const ReaderColumn = styled.div`
  min-width: 0;
`;

const ProgressHeader = styled.div`
  margin: 0 0 0.85rem;
  color: var(--aod-muted);
  font-size: 0.82rem;
  font-weight: 700;
`;

const ProgressMeta = styled.div`
  display: flex;
  min-height: 2.5rem;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
`;

const ProgressDetails = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.25rem 1rem;
  margin: 0.35rem 0 0.55rem;
  font-size: 0.76rem;
  font-weight: 600;

  .keyboard-hint {
    color: #647789;
  }

  @media (max-width: 500px) {
    .keyboard-hint {
      flex-basis: 100%;
    }
  }
`;

const AutoAdvanceToggle = styled.button`
  display: inline-flex;
  min-height: 2.3rem;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.45rem 0.65rem;
  border: 1px solid
    ${({ $enabled }) => ($enabled ? "rgba(16, 42, 67, 0.28)" : "var(--aod-border)")};
  border-radius: var(--aod-radius);
  background: ${({ $enabled }) =>
    $enabled ? "var(--aod-navy)" : "#fff"};
  color: ${({ $enabled }) => ($enabled ? "#fff" : "var(--aod-navy)")};
  cursor: pointer;
  font: inherit;
  font-size: 0.76rem;
  font-weight: 750;
  white-space: nowrap;

  &:hover {
    border-color: var(--aod-accent);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 2px;
  }

  svg {
    color: var(--aod-accent);
  }
`;

const PreferenceNote = styled.p`
  margin: 0.5rem 0 0;
  color: #7a4b00;
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.5;
`;

const ProgressTrack = styled.div`
  overflow: hidden;
  height: 0.3rem;
  grid-column: 1 / -1;
  border-radius: 999px;
  background: rgba(16, 42, 67, 0.1);
`;

const ProgressValue = styled.div`
  width: ${({ $value }) => `${$value}%`};
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--aod-navy), var(--aod-accent));
  transition: width 300ms ease;
`;

const ReaderPanel = styled(motion.article)`
  position: relative;
  overflow-y: auto;
  height: clamp(34rem, 68vh, 48rem);
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  box-shadow: 0 1rem 2.5rem rgba(16, 42, 67, 0.1);
  overscroll-behavior: contain;
  scroll-behavior: smooth;
  scrollbar-color: var(--aod-accent) transparent;
  scrollbar-width: thin;

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }

  @media (max-width: 800px) {
    height: min(68vh, 42rem);
    min-height: 30rem;
  }

  @media (prefers-reduced-motion: reduce) {
    scroll-behavior: auto;
  }
`;

const ArticleHero = styled.header`
  position: relative;
  isolation: isolate;
  display: flex;
  min-height: 15rem;
  align-items: flex-end;
  overflow: hidden;
  padding: clamp(1.25rem, 4vw, 2rem);
  background: var(--aod-navy);
  color: #fff;

  img {
    position: absolute;
    z-index: 0;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &::before {
    position: absolute;
    z-index: 2;
    top: -7rem;
    right: -4rem;
    width: 22rem;
    height: 22rem;
    border: 1px solid rgba(52, 146, 208, 0.48);
    border-radius: 50%;
    content: "";
    pointer-events: none;
  }

  &::after {
    position: absolute;
    z-index: 1;
    inset: 0;
    background: linear-gradient(
      90deg,
      rgba(16, 42, 67, 0.9),
      rgba(16, 42, 67, 0.58)
    );
    content: "";
  }

  @media (max-width: 800px) {
    min-height: 12rem;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 3;
  display: grid;
  width: 100%;
  grid-template-columns: 1fr auto;
  gap: 0.5rem 1rem;
  align-items: end;
`;

const Category = styled.span`
  grid-column: 1 / -1;
  color: var(--aod-accent);
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

const ArticleTitle = styled.h2`
  margin: 0;
  color: #fff;
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  line-height: 1.15;
`;

const HeroIcon = styled.span`
  display: grid;
  width: 3.5rem;
  height: 3.5rem;
  place-items: center;
  border: 1px solid rgba(52, 146, 208, 0.6);
  border-radius: 50%;
  background: rgba(16, 42, 67, 0.78);
  color: var(--aod-accent);
  animation: icon-enter 280ms ease-out both;

  @keyframes icon-enter {
    from {
      opacity: 0;
      transform: translateY(6px) scale(0.9);
    }

    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ArticleBody = styled.div`
  padding: clamp(1.25rem, 3vw, 2rem);
  padding-bottom: 6rem;
`;

const Introduction = styled.p`
  margin: 0 0 1.75rem;
  color: var(--aod-navy);
  font-size: 1.08rem;
  font-weight: 600;
  line-height: 1.8;
`;

const Chapter = styled.section`
  padding: 1.3rem 0;
  border-top: 1px solid var(--aod-border);

  h3 {
    margin: 0 0 0.75rem;
    color: var(--aod-navy);
    font-size: 1.15rem;
    line-height: 1.4;
  }

  p,
  li {
    color: #45596d;
    font-size: 0.98rem;
    line-height: 1.75;
  }

  p {
    margin: 0;
  }

  p + p {
    margin-top: 0.75rem;
  }

  ul {
    margin: 0.9rem 0 0;
    padding-left: 1.25rem;
  }

  li + li {
    margin-top: 0.45rem;
  }
`;

const Notice = styled.p`
  margin: 0;
  padding: 1rem 1.1rem;
  border-left: 3px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: rgba(52, 146, 208, 0.12);
  color: #45596d;
  font-size: 0.88rem;
  line-height: 1.65;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
`;

const ActionLink = styled(Link)`
  display: inline-flex;
  min-height: 2.8rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border: 1px solid var(--aod-navy);
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 750;
  text-decoration: none;
  transition: background-color 180ms ease, color 180ms ease;

  &:hover {
    background: var(--aod-accent);
    color: var(--aod-navy);
  }
`;

const NextButton = styled.button`
  display: inline-flex;
  min-height: 2.8rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  color: var(--aod-navy);
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 750;
  transition: border-color 180ms ease, background-color 180ms ease;

  &:hover {
    border-color: var(--aod-accent);
    background: rgba(52, 146, 208, 0.12);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 2px;
  }

  &:disabled {
    background: #f7f8fa;
    color: #8795a3;
    cursor: not-allowed;
    opacity: 0.75;
  }
`;

const PreviousButton = styled(NextButton)``;

const ContactLink = styled(Link)`
  display: inline-flex;
  min-height: 2.8rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border: 1px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: rgba(52, 146, 208, 0.12);
  color: var(--aod-navy);
  font-size: 0.9rem;
  font-weight: 750;
  text-decoration: none;
  transition: background-color 180ms ease;

  &:hover {
    background: rgba(52, 146, 208, 0.28);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 2px;
  }
`;

const AutoAdvanceNotice = styled.div`
  position: absolute;
  z-index: 2;
  right: 1rem;
  bottom: 1rem;
  left: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.8rem 1rem;
  border: 1px solid rgba(52, 146, 208, 0.45);
  border-radius: var(--aod-radius);
  background: rgba(16, 42, 67, 0.96);
  box-shadow: 0 0.5rem 1.5rem rgba(16, 42, 67, 0.2);
  color: #fff;
  font-size: 0.85rem;
  line-height: 1.4;

  &::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 3px;
    background: var(--aod-accent);
    content: "";
    transform-origin: left;
    animation: ${({ $auto }) =>
      $auto ? css`${advance} 3.5s linear both` : "none"};
  }

  button {
    flex-shrink: 0;
    border: 0;
    background: transparent;
    color: var(--aod-accent);
    cursor: pointer;
    font: inherit;
    font-weight: 750;
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }

  @media (max-width: 500px) {
    right: 0.6rem;
    bottom: 0.6rem;
    left: 0.6rem;
    align-items: flex-start;
    font-size: 0.78rem;
  }
`;

const FinishedMessage = styled.p`
  margin: 1rem 0 0;
  color: var(--aod-muted);
  font-size: 0.9rem;
  line-height: 1.6;
`;

export default function ExpertiseReader() {
  const { language } = useLanguage();
  const english = language === "en";
  const areas = english ? expertiseAreasEnglish : expertiseAreas;
  const [searchParams, setSearchParams] = useSearchParams();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(() => {
    const topicId = searchParams.get("expertise");
    const index = areas.findIndex((area) => area.id === topicId);

    return index >= 0 ? index : 0;
  });
  const [topicProgress, setTopicProgress] = useState(0);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [autoAdvancePaused, setAutoAdvancePaused] = useState(false);
  const [autoAdvanceEnabled, setAutoAdvanceEnabled] = useState(true);
  const [preferenceStorageWarning, setPreferenceStorageWarning] =
    useState(false);
  const panelRef = useRef(null);
  const activeArea = areas[activeIndex];
  const nextArea = areas[activeIndex + 1];
  const ActiveIcon = activeArea.Icon;
  const overallProgress = Math.round(
    ((activeIndex + topicProgress / 100) / areas.length) * 100
  );

  const selectArea = useCallback(
    (index, { replace = false } = {}) => {
      const selectedArea = areas[index];

      if (!selectedArea || index === activeIndex) {
        return;
      }

      setActiveIndex(index);
      setSearchParams({ expertise: selectedArea.id }, { replace });
    },
    [activeIndex, areas, setSearchParams]
  );

  useEffect(() => {
    panelRef.current.scrollTop = 0;
    setTopicProgress(0);
    setIsAtEnd(false);
    setAutoAdvancePaused(false);
  }, [activeIndex]);

  useEffect(() => {
    let storedPreference;

    try {
      storedPreference = window.localStorage.getItem(AUTO_ADVANCE_STORAGE_KEY);
    } catch (error) {
      if (error?.name === "SecurityError") {
        setPreferenceStorageWarning(true);
        return;
      }

      throw error;
    }

    if (storedPreference === "true" || storedPreference === "false") {
      setAutoAdvanceEnabled(storedPreference === "true");
    }
  }, []);

  useEffect(() => {
    const topicId = searchParams.get("expertise");

    if (!topicId) {
      return undefined;
    }

    const requestedIndex =     areas.findIndex(
      (area) => area.id === topicId
    );

    if (requestedIndex === -1) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("expertise");
      setSearchParams(nextParams, { replace: true });
      return undefined;
    }

    if (requestedIndex !== activeIndex) {
      setActiveIndex(requestedIndex);
    }

    return undefined;
  }, [activeIndex, areas, searchParams, setSearchParams]);

  useEffect(() => {
    if (!isAtEnd || !autoAdvanceEnabled || autoAdvancePaused || !nextArea) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      selectArea(activeIndex + 1, { replace: true });
    }, 3500);

    return () => window.clearTimeout(timeout);
  }, [
    activeIndex,
    autoAdvanceEnabled,
    autoAdvancePaused,
    isAtEnd,
    nextArea,
    selectArea,
  ]);

  const handlePanelScroll = (event) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
    const scrollableDistance = scrollHeight - clientHeight;
    const progress =
      scrollableDistance > 0
        ? Math.min(100, Math.round((scrollTop / scrollableDistance) * 100))
        : 100;
    const reachedEnd = scrollTop + clientHeight >= scrollHeight - 24;

    setTopicProgress((current) => (current === progress ? current : progress));
    setIsAtEnd((current) => (current === reachedEnd ? current : reachedEnd));
  };

  const handlePanelKeyDown = (event) => {
    if (event.target !== event.currentTarget) {
      return;
    }

    if (event.key === "ArrowRight" && nextArea) {
      event.preventDefault();
      selectArea(activeIndex + 1);
    } else if (event.key === "ArrowLeft" && activeIndex > 0) {
      event.preventDefault();
      selectArea(activeIndex - 1);
    }
  };

  const handleAutoAdvanceToggle = () => {
    const nextPreference = !autoAdvanceEnabled;

    setAutoAdvanceEnabled(nextPreference);
    setAutoAdvancePaused(false);

    try {
      window.localStorage.setItem(
        AUTO_ADVANCE_STORAGE_KEY,
        String(nextPreference)
      );
      setPreferenceStorageWarning(false);
    } catch (error) {
      if (
        error?.name === "SecurityError" ||
        error?.name === "QuotaExceededError"
      ) {
        setPreferenceStorageWarning(true);
        return;
      }

      throw error;
    }
  };

  return (
    <ReaderLayout aria-label={english ? "Expertise area reader" : "Lecteur des domaines d’expertise"}>
    <Sidebar aria-label={english ? "Choose an area of expertise" : "Choisir une expertise"}>
        <SidebarHeader>
          <span>{english ? "Explore the areas" : "Explorer les domaines"}</span>
          <span>{String(areas.length).padStart(2, "0")} {english ? "topics" : "sujets"}</span>
        </SidebarHeader>
        <TopicList>
          {areas.map(({ id, title, Icon }, index) => {
            const isActive = index === activeIndex;

            return (
              <TopicItem key={id}>
                <TopicButton
                  type="button"
                  $active={isActive}
                  aria-current={isActive ? "step" : undefined}
                  aria-controls="expertise-reader-content"
                  onClick={() => selectArea(index)}
                >
                  <TopicIcon $active={isActive}>
                    <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
                  </TopicIcon>
                  <span>{title}</span>
                  <TopicArrow
                    $active={isActive}
                    aria-hidden="true"
                    size={17}
                  />
                </TopicButton>
              </TopicItem>
            );
          })}
        </TopicList>
      </Sidebar>

      <ReaderColumn>
        <ProgressHeader>
          <ProgressMeta>
            <span>
              {english ? "Area" : "Expertise"} {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(areas.length).padStart(2, "0")}
            </span>
            <AutoAdvanceToggle
              type="button"
              $enabled={autoAdvanceEnabled}
              aria-pressed={autoAdvanceEnabled}
              aria-label={`${english ? "Auto-advance" : "Avance automatique"} ${
                autoAdvanceEnabled ? (english ? "on" : "activée") : (english ? "off" : "désactivée")
              }. ${english ? "Click to turn it" : "Cliquer pour"} ${
                autoAdvanceEnabled ? (english ? "off" : "désactiver") : (english ? "on" : "activer")
              }.`}
              onClick={handleAutoAdvanceToggle}
            >
              {autoAdvanceEnabled ? (
                <Pause aria-hidden="true" size={14} />
              ) : (
                <Play aria-hidden="true" size={14} />
              )}
              <span>
                {english ? "Auto-advance" : "Auto"} {autoAdvanceEnabled ? (english ? "on" : "activée") : (english ? "off" : "désactivée")}
              </span>
            </AutoAdvanceToggle>
          </ProgressMeta>
          <ProgressDetails>
            <span>{topicProgress}% {english ? "of this area" : "de cette expertise"}</span>
            <span>{english ? "Overall:" : "Parcours :"} {overallProgress}%</span>
            <span className="keyboard-hint">
              {english ? "Use ← and → to navigate the reader" : "Flèches ← et → pour naviguer dans le lecteur"}
            </span>
          </ProgressDetails>
          <ProgressTrack
            role="progressbar"
            aria-label={english ? "Progress through the expertise areas" : "Progression du parcours des expertises"}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={overallProgress}
            aria-valuetext={`${english ? "Area" : "Expertise"} ${activeIndex + 1} ${english ? "of" : "sur"} ${areas.length}, ${topicProgress}% ${english ? "of this area" : "de cette expertise"}`}
          >
            <ProgressValue $value={overallProgress} />
          </ProgressTrack>
          {preferenceStorageWarning && (
            <PreferenceNote role="status">
              {english ? "Your browser cannot save this setting. It will remain active only for this visit." : "Le navigateur ne permet pas de mémoriser ce réglage. Il restera actif uniquement pendant cette visite."}
            </PreferenceNote>
          )}
        </ProgressHeader>

        <ReaderPanel
          key={activeArea.id}
          id="expertise-reader-content"
          ref={panelRef}
          tabIndex={0}
          role="region"
          aria-label={`${english ? "Reading:" : "Lecture :"} ${activeArea.title}`}
          aria-keyshortcuts="ArrowLeft ArrowRight"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.3,
            ease: "easeOut",
          }}
          onScroll={handlePanelScroll}
          onKeyDown={handlePanelKeyDown}
        >
          <ArticleHero>
            <img src={activeArea.image} alt={activeArea.alt} />
            <HeroContent>
              <Category>{activeArea.category}</Category>
              <ArticleTitle>{activeArea.title}</ArticleTitle>
              <HeroIcon key={activeArea.id}>
                <ActiveIcon aria-hidden="true" size={25} strokeWidth={1.7} />
              </HeroIcon>
            </HeroContent>
          </ArticleHero>

          <ArticleBody>
            <Introduction>{activeArea.introduction}</Introduction>
            {activeArea.chapters.map((chapter) => (
              <Chapter key={chapter.title}>
                <h3>{chapter.title}</h3>
                {chapter.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {chapter.points && (
                  <ul>
                    {chapter.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </Chapter>
            ))}

            <Notice>
              {english ? "These general pointers are not a substitute for an individual assessment based on the facts and applicable law." : <>
              Ces repères sont généraux et ne remplacent pas une analyse
              personnalisée selon les faits et le droit applicable.
              </>}
            </Notice>
            <Actions>
              <PreviousButton
                type="button"
                disabled={activeIndex === 0}
                onClick={() => selectArea(activeIndex - 1)}
              >
                <ArrowLeft aria-hidden="true" size={17} />
                {english ? "Previous" : "Précédent"}
              </PreviousButton>
              <ActionLink to={activeArea.path}>
                {english ? "Explore the full page" : "Découvrir la page complète"}
                <ArrowUpRight aria-hidden="true" size={17} />
              </ActionLink>
              <ContactLink to="/contact">
                {english ? "Speak to the firm" : "Parler au cabinet"}
                <MessageCircle aria-hidden="true" size={17} />
              </ContactLink>
              {nextArea && (
                <NextButton
                  type="button"
                  onClick={() => selectArea(activeIndex + 1)}
                >
                  {english ? "Next:" : "Suivant :"} {nextArea.title}
                  <ArrowRight aria-hidden="true" size={17} />
                </NextButton>
              )}
            </Actions>
            {!nextArea && (
              <FinishedMessage>
                {english ? "You have explored the areas presented. You can select another topic from the list or contact the firm about your situation." : <>Vous avez parcouru les domaines présentés. Vous pouvez
                sélectionner un autre sujet dans la liste ou contacter le
                cabinet pour votre situation.</>}
              </FinishedMessage>
            )}
          </ArticleBody>

          {isAtEnd &&
            autoAdvanceEnabled &&
            !autoAdvancePaused &&
            nextArea && (
            <AutoAdvanceNotice
              $auto
              role="status"
              aria-live="polite"
            >
              <span>
                <BookOpen
                  aria-hidden="true"
                  size={16}
                  style={{ verticalAlign: "text-bottom", marginRight: "0.4rem" }}
                />
                {english ? "End of section — the next area will open automatically." : "Fin de lecture — le domaine suivant s’ouvre automatiquement."}
              </span>
              <button
                type="button"
                onClick={() => setAutoAdvancePaused(true)}
              >
                {english ? "Stay here" : "Rester ici"}
              </button>
            </AutoAdvanceNotice>
          )}
          {isAtEnd &&
            nextArea &&
            (!autoAdvanceEnabled || autoAdvancePaused) && (
            <AutoAdvanceNotice role="status">
              <span>
                {autoAdvancePaused && autoAdvanceEnabled ? (
                  <>
                    <Check
                      aria-hidden="true"
                      size={16}
                      style={{
                        verticalAlign: "text-bottom",
                        marginRight: "0.4rem",
                      }}
                    />
                    {english ? "Auto-advance paused." : "Avance en pause."}
                  </>
                ) : (
                  <>{english ? "Auto-advance is off." : "Avance automatique désactivée."}</>
                )}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (autoAdvancePaused && autoAdvanceEnabled) {
                    setAutoAdvancePaused(false);
                  } else {
                    selectArea(activeIndex + 1);
                  }
                }}
              >
                {autoAdvancePaused && autoAdvanceEnabled
                  ? (english ? "Resume" : "Reprendre")
                  : (english ? "Next topic" : "Sujet suivant")}
                <ChevronRight aria-hidden="true" size={16} />
              </button>
            </AutoAdvanceNotice>
          )}
        </ReaderPanel>
      </ReaderColumn>
    </ReaderLayout>
  );
}
