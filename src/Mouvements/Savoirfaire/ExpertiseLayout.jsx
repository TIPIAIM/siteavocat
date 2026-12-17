import styled from "styled-components";
import { Link } from "react-router-dom";

export const ExpertiseBackground = styled.section`
  position: relative;
  isolation: isolate;
  min-height: 100vh;
  padding-bottom: 4rem;
  background-color: var(--aod-surface);

  &::before {
    position: absolute;
    z-index: 0;
    inset: 0 0 auto;
    height: clamp(31rem, 58vh, 39rem);
    background-image: url(${({ $image }) => $image});
    background-position: center;
    background-size: cover;
    content: "";
  }
`;

export const ExpertiseOverlay = styled.div`
  position: absolute;
  z-index: 1;
  inset: 0 0 auto;
  height: clamp(31rem, 58vh, 39rem);
  background: linear-gradient(
    90deg,
    rgba(16, 42, 67, 0.92) 0%,
    rgba(16, 42, 67, 0.76) 58%,
    rgba(16, 42, 67, 0.42) 100%
  );
  pointer-events: none;
`;

export const ExpertiseContent = styled.article`
  position: relative;
  z-index: 2;
  display: flex;
  width: min(76rem, calc(100% - 2.5rem));
  flex-direction: column;
  align-items: flex-start;
  margin: 0 auto;
  padding: clamp(8.5rem, 15vh, 10.5rem) 0 1rem;
  color: var(--aod-ink);

  @media (max-width: 600px) {
    width: min(100% - 2rem, 76rem);
    padding-top: 8rem;
  }
`;

export const ExpertiseTitle = styled.h1`
  max-width: 22ch;
  margin: 0;
  color: #fff;
  font-family: var(--aod-font-heading, inherit);
  font-size: clamp(2.4rem, 6vw, 4.2rem);
  font-weight: 750;
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-align: left;
  text-wrap: balance;
`;

export const ExpertiseParagraph = styled.p`
  width: min(100%, 74ch);
  margin: 0 0 1rem;
  padding: clamp(1.15rem, 2.7vw, 1.8rem);
  border: 1px solid var(--aod-border);
  border-left: 3px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: #fff;
  box-shadow: 0 0.65rem 1.8rem rgba(16, 42, 67, 0.055);
  color: #344b60;
  font-size: clamp(0.98rem, 1.1vw, 1.06rem);
  line-height: 1.85;
  text-align: left;

  strong {
    color: var(--aod-blue);
  }
`;

export const ExpertiseDivider = styled.div`
  width: 5rem;
  height: 3px;
  margin: 1.35rem 0 2rem;
  background: var(--aod-accent);
`;

export const ExpertiseBackButton = styled(Link)`
  display: inline-flex;
  width: fit-content;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  margin: 0 0 1.65rem;
  padding: 0.55rem 0.85rem;
  border: 1px solid rgba(52, 146, 208, 0.6);
  border-radius: var(--aod-radius);
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 160ms ease, border-color 160ms ease;

  &:hover {
    border-color: var(--aod-accent);
    background: rgba(52, 146, 208, 0.14);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const ExpertiseFallback = styled.div`
  display: grid;
  min-height: 50vh;
  place-items: center;
  padding: 1.5rem;
  background: var(--aod-navy);
  color: #fff;
`;

export const ExpertiseFallbackImage = styled.img`
  width: 5rem;
  height: 5rem;
  object-fit: contain;
`;
