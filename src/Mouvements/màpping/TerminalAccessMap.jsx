// src/components/maps/TerminalAccessMap.jsx
import { useEffect, useMemo, useState } from "react";
import styled, { keyframes } from "styled-components";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { colors } from "../../Styles/colors";
import PropTypes from "prop-types";
import { BUSINESS_INFO } from "../../seoConfig";
import { useLanguage } from "../../LanguageContext";
// ---------- Helpers palette (fallbacks si une clé n'existe pas) ----------
const c = (key, fallback) => (colors && colors[key] ? colors[key] : fallback);

const glow = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0); opacity: 0.55; }
  50% { transform: translate3d(10px, -12px, 0); opacity: 0.85; }
`;

const shimmer = keyframes`
  0% { background-position: -300px 0; }
  100% { background-position: 300px 0; }
`;

// Distance “vol d’oiseau”
function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export default function TerminalAccessMap({
  // ✅ AOD AVOCATS (par défaut)
  title = BUSINESS_INFO.name,
  subtitle,
  destination = {
    lat: BUSINESS_INFO.coordinates.latitude,
    lng: BUSINESS_INFO.coordinates.longitude,
  },
  address = BUSINESS_INFO.address,
  phone = BUSINESS_INFO.phone,
  hours = BUSINESS_INFO.hours,

  // ✅ Iframe Google Maps (NOUVEAU — uniquement celui-ci)
  embedSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d778.6653665558894!2d-13.660062530509633!3d9.56859049940726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xf1cd78f8870d4b5%3A0x76b48c4973d94356!2sAOD%20AVOCATS!5e1!3m2!1sfr!2s!4v1767099576023!5m2!1sfr!2s",

  defaultTravelMode = "driving", // driving | walking
  showDistance = true,
}) {
  const { language } = useLanguage();
  const en = language === "en";
  const reduceMotion = useReducedMotion();

  const [travelMode, setTravelMode] = useState(defaultTravelMode);
  const [userPos, setUserPos] = useState(null);
  const [geoError, setGeoError] = useState("");
  const [locating, setLocating] = useState(false);

  const [frameLoaded, setFrameLoaded] = useState(false);
  const [toast, setToast] = useState(null); // { type: "ok"|"error"|"info", msg: string }

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const straightDistanceKm = useMemo(() => {
    if (!showDistance || !userPos) return null;
    const km = haversineKm(userPos.lat, userPos.lng, destination.lat, destination.lng);
    return Number.isFinite(km) ? km : null;
  }, [showDistance, userPos, destination.lat, destination.lng]);

  const buildDirectionsUrl = (withOrigin = true) => {
    const base = "https://www.google.com/maps/dir/?api=1";
    const dest = `${destination.lat},${destination.lng}`;
    const origin = userPos ? `${userPos.lat},${userPos.lng}` : "";
    const mode = travelMode === "walking" ? "walking" : "driving";

    return (
      base +
      `&destination=${encodeURIComponent(dest)}` +
      (withOrigin && origin ? `&origin=${encodeURIComponent(origin)}` : "") +
      `&travelmode=${encodeURIComponent(mode)}`
    );
  };

  const openDirections = () => {
    window.open(buildDirectionsUrl(true), "_blank", "noopener,noreferrer");
  };

  const openOnMaps = () => {
    const base = "https://www.google.com/maps/search/?api=1";
    const query = `${destination.lat},${destination.lng}`;
    window.open(`${base}&query=${encodeURIComponent(query)}`, "_blank", "noopener,noreferrer");
  };

  const safeCopy = async (
    text,
    okMsg = en ? "Copied" : "Copié"
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast({ type: "ok", msg: okMsg });
      return true;
    } catch {
      setToast({
        type: "error",
        msg: en
          ? "Copying is not available in this browser."
          : "Copie impossible sur ce navigateur.",
      });
      return false;
    }

  };

  const copyAddress = () =>
    safeCopy(address, en ? "Address copied." : "Adresse copiée.");
  const copyCoords = () =>
    safeCopy(
      `${destination.lat}, ${destination.lng}`,
      en ? "Coordinates copied." : "Coordonnées copiées."
    );
  const copyDirectionsLink = () =>
    safeCopy(
      buildDirectionsUrl(true),
      en ? "Directions link copied." : "Lien d’itinéraire copié."
    );
  const copyEmbedSrc = () =>
    safeCopy(embedSrc, en ? "Map embed link copied." : "Lien iframe copié.");

  const locateMe = () => {
    if (!navigator.geolocation) {
      setGeoError(
        en
          ? "Geolocation is not supported by this browser."
          : "La géolocalisation n’est pas supportée sur ce navigateur."
      );
      setToast({
        type: "error",
        msg: en ? "Geolocation is not supported." : "Géolocalisation non supportée.",
      });
      return;
    }

    setGeoError("");
    setLocating(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
        setToast({
          type: "ok",
          msg: en ? "Location detected." : "Position détectée.",
        });
      },
      () => {
        setGeoError(
          en
            ? "Unable to get your location. Allow location access and try again."
            : "Impossible d’obtenir votre position. Autorisez la localisation puis réessayez."
        );
        setLocating(false);
        setToast({
          type: "error",
          msg: en
            ? "Location access was denied or is unavailable."
            : "Localisation refusée ou indisponible.",
        });
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }
    );
  };

  return (
    <Shell>
      <BgGlow aria-hidden="true" />

      <Header
        as={motion.div}
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={reduceMotion ? false : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <H1>{title}</H1>
        <P>
          {subtitle ||
            (en
              ? "Firm location. Select Directions to start navigation."
              : "Localisation du cabinet. Cliquez sur Itinéraire pour lancer la navigation.")}
        </P>
      </Header>

      <Grid>
        <MapCard
          as={motion.section}
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          aria-label={en ? "Google Maps" : "Carte Google Maps"}
        >
          <MapTopBar>
            <ModeGroup aria-label={en ? "Travel mode" : "Mode de déplacement"}>
              <ModeBtn
                type="button"
                aria-pressed={travelMode === "driving"}
                onClick={() => setTravelMode("driving")}
              >
                {en ? "Driving" : "Voiture"}
              </ModeBtn>
              <ModeBtn
                type="button"
                aria-pressed={travelMode === "walking"}
                onClick={() => setTravelMode("walking")}
              >
                {en ? "Walking" : "Marche"}
              </ModeBtn>
            </ModeGroup>

            <BarActions>
              <TopBtn type="button" onClick={openDirections} title={en ? "Open directions" : "Ouvrir l’itinéraire"}>
                {en ? "Directions" : "Itinéraire"}
              </TopBtn>
              <TopBtn type="button" onClick={openOnMaps} title={en ? "Open in Google Maps" : "Ouvrir dans Google Maps"}>
                {en ? "Open Maps" : "Ouvrir Maps"}
              </TopBtn>
            </BarActions>
          </MapTopBar>

          <FrameWrap>
            {!frameLoaded && <Skeleton aria-hidden="true" />}
            <GMapFrame
              title={title}
              src={embedSrc}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setFrameLoaded(true)}
            />
            <FrameOverlay>
              <OverlayChip>
                {frameLoaded
                  ? en ? "Map ready" : "Carte prête"
                  : en ? "Loading…" : "Chargement…"}
              </OverlayChip>
              {showDistance && straightDistanceKm != null && (
                <OverlayChip title={en ? "Approximate straight-line distance" : "Distance à vol d’oiseau (approx.)"}>
                  ≈ {straightDistanceKm.toFixed(straightDistanceKm < 10 ? 2 : 1)} km
                </OverlayChip>
              )}
            </FrameOverlay>
          </FrameWrap>

          <MapFooter>
            <FooterLeft>
              <Chip>
                {userPos
                  ? en ? "Location: enabled" : "Position: activée"
                  : en ? "Location: not enabled" : "Position: non activée"}
              </Chip>
              <Chip>
                {en ? "Destination" : "Dest"}: {destination.lat}, {destination.lng}
              </Chip>
            </FooterLeft>

            <FooterRight>
              <SmallAction type="button" onClick={locateMe} disabled={locating}>
                {locating
                  ? en ? "Locating…" : "Localisation…"
                  : en ? "Find my location" : "Me localiser"}
              </SmallAction>
            </FooterRight>
          </MapFooter>
        </MapCard>

        <SideCard
          as={motion.aside}
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          aria-label={en ? "Access information" : "Informations d’accès"}
        >
          <CardTitle>{en ? "Information" : "Informations"}</CardTitle>

          <InfoRow>
            <Label>{en ? "Address" : "Adresse"}</Label>
            <Value>{address}</Value>
          </InfoRow>

          <InfoRow>
            <Label>{en ? "Coordinates" : "Coordonnées"}</Label>
            <Value>
              {destination.lat}, {destination.lng}
            </Value>
          </InfoRow>

          <InfoRow>
            <Label>{en ? "Telephone" : "Téléphone"}</Label>
            <Value>{phone}</Value>
          </InfoRow>

          <InfoRow>
            <Label>{en ? "Opening hours" : "Horaires"}</Label>
            <Value>
              {en && hours === BUSINESS_INFO.hours
                ? BUSINESS_INFO.hoursEn
                : hours}
            </Value>
          </InfoRow>

          {geoError && <Alert role="alert">{geoError}</Alert>}

          <Actions>
            <Btn type="button" onClick={locateMe} disabled={locating}>
              {locating
                ? en ? "Locating…" : "Localisation…"
                : en ? "Find my location" : "Me localiser"}
            </Btn>

            <BtnPrimary type="button" onClick={openDirections}>
              {en ? "Directions" : "Itinéraire"}
            </BtnPrimary>

            <BtnGhost type="button" onClick={openOnMaps}>
              {en ? "Open in Google Maps" : "Ouvrir sur Google Maps"}
            </BtnGhost>

            <BtnGhost type="button" onClick={copyAddress}>
              {en ? "Copy address" : "Copier l’adresse"}
            </BtnGhost>

            <BtnGhost type="button" onClick={copyCoords}>
              {en ? "Copy coordinates" : "Copier les coordonnées"}
            </BtnGhost>

            <BtnGhost type="button" onClick={copyDirectionsLink}>
              {en ? "Copy directions link" : "Copier le lien d’itinéraire"}
            </BtnGhost>

            <BtnGhost type="button" onClick={copyEmbedSrc} title={en ? "Copy the map embed URL (iframe source)" : "Copie l’URL embed (src de l’iframe)"}>
              {en ? "Copy map embed link" : "Copier le lien iframe"}
            </BtnGhost>
          </Actions>

          <Hint>
            {en
              ? "Tip: allow “Find my location” so directions start from your current location."
              : "Conseil : autorise “Me localiser” pour que l’itinéraire s’ouvre depuis ta position."}
          </Hint>
        </SideCard>
      </Grid>

      <AnimatePresence>
        {toast && (
          <ToastWrap
            as={motion.div}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={reduceMotion ? false : { opacity: 1, y: 0 }}
            exit={reduceMotion ? false : { opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
          >
            <ToastBox $type={toast.type}>{toast.msg}</ToastBox>
          </ToastWrap>
        )}
      </AnimatePresence>
    </Shell>
  );
}

TerminalAccessMap.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  destination: PropTypes.shape({
    lat: PropTypes.number.isRequired,
    lng: PropTypes.number.isRequired,
  }),
  address: PropTypes.string,
  phone: PropTypes.string,
  hours: PropTypes.string,
  embedSrc: PropTypes.string,
  defaultTravelMode: PropTypes.string,
  showDistance: PropTypes.bool,
};

// ---------------- styled-components ----------------
const Shell = styled.section`
  position: relative;
  padding: 18px 16px 24px;
  color: ${c("text", "#EAF2FF")};
  background: radial-gradient(1200px 520px at 10% 0%, ${c("bg2", "rgba(28,63,110,0.25)")}, transparent 60%),
    radial-gradient(900px 480px at 90% 20%, ${c("bg1", "rgba(14,45,79,0.25)")}, transparent 55%),
    ${c("bg", "#0B1220")};
  overflow: hidden;
`;

const BgGlow = styled.div`
  position: absolute;
  inset: -40px;
  pointer-events: none;
  background: radial-gradient(500px 300px at 15% 20%, ${c("semygprimar", "rgba(52, 146, 208,0.18)")}, transparent 60%),
    radial-gradient(520px 320px at 85% 10%, ${c("semygsecondary", "rgba(28,63,110,0.22)")}, transparent 62%);
  filter: blur(10px);
  animation: ${glow} 8s ease-in-out infinite;
`;

const Header = styled.div`
  position: relative;
  max-width: 1180px;
  margin: 0 auto 14px;
`;

const H1 = styled.h2`
  margin: 0 0 6px;
  font-size: 18px;
  letter-spacing: 0.2px;
`;

const P = styled.p`
  margin: 0;
  opacity: 0.85;
  font-size: 13.5px;
`;

const Grid = styled.div`
  position: relative;
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 14px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const MapCard = styled.div`
  border-radius: var(--aod-radius);
  border: 1px solid ${c("border", "rgba(255,255,255,0.12)")};
  background: linear-gradient(
    180deg,
    ${c("bgducàbinet1", "rgba(255,255,255,0.06)")},
    ${c("bg", "rgba(255,255,255,0.03)")}
  );
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);
  overflow: hidden;
`;

const MapTopBar = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border-bottom: 1px solid ${c("border", "rgba(255,255,255,0.10)")};
  background: linear-gradient(180deg, ${c("bg1", "rgba(28,63,110,0.22)")}, transparent);
`;

const ModeGroup = styled.div`
  display: inline-flex;
  border: 1px solid ${c("border", "rgba(255,255,255,0.14)")};
  border-radius: var(--aod-radius);
  overflow: hidden;
`;

const ModeBtn = styled.button`
  border: none;
  cursor: pointer;
  padding: 8px 10px;
  font-size: 12.5px;
  color: ${c("text", "#EAF2FF")};
  background: ${c("bg1", "rgba(28,63,110,0.18)")};
  transition: transform 0.12s ease, opacity 0.12s ease, background 0.12s ease;

  &[aria-pressed="true"] {
    background: ${c("semygsecondary", "rgba(28,63,110,0.40)")};
  }

  &:hover { transform: translateY(-1px); }
  &:active { transform: translateY(0px); opacity: 0.95; }
`;

const BarActions = styled.div`
  display: inline-flex;
  gap: 8px;
`;

const TopBtn = styled.button`
  border-radius: var(--aod-radius);
  padding: 8px 10px;
  font-size: 12.5px;
  cursor: pointer;
  border: 1px solid ${c("border", "rgba(255,255,255,0.14)")};
  background: transparent;
  color: ${c("text", "#EAF2FF")};
  transition: transform .12s ease, opacity .12s ease;

  &:hover { transform: translateY(-1px); }
  &:active { transform: translateY(0px); opacity: 0.95; }
`;

const FrameWrap = styled.div`
  position: relative;
  width: 100%;
  height: 420px;

  @media (max-width: 980px) {
    height: 360px;
  }
`;

const Skeleton = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    ${c("bg1", "rgba(28,63,110,0.22)")} 0%,
    ${c("bg2", "rgba(28,63,110,0.10)")} 40%,
    ${c("bg1", "rgba(28,63,110,0.22)")} 80%
  );
  background-size: 600px 100%;
  animation: ${shimmer} 1.2s ease-in-out infinite;
`;

const GMapFrame = styled.iframe`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
`;

const FrameOverlay = styled.div`
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  pointer-events: none;
`;

const OverlayChip = styled.span`
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  padding: 6px 8px;
  border-radius: var(--aod-radius);
  border: 1px solid ${c("border", "rgba(255,255,255,0.12)")};
  background: ${c("bg1", "rgba(28,63,110,0.24)")};
  color: ${c("text", "#EAF2FF")};
  backdrop-filter: blur(8px);
  opacity: 0.92;
`;

const MapFooter = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 10px;
  border-top: 1px solid ${c("border", "rgba(255,255,255,0.10)")};
  background: linear-gradient(0deg, ${c("bg1", "rgba(28,63,110,0.18)")}, transparent);
`;

const FooterLeft = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const FooterRight = styled.div`
  display: flex;
  gap: 8px;
`;

const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  padding: 6px 8px;
  border-radius: var(--aod-radius);
  border: 1px solid ${c("border", "rgba(255,255,255,0.12)")};
  background: ${c("bg1", "rgba(28,63,110,0.18)")};
  color: ${c("text", "#EAF2FF")};
  opacity: 0.9;
`;

const SmallAction = styled.button`
  border-radius: var(--aod-radius);
  padding: 6px 10px;
  font-size: 12px;
  cursor: pointer;
  border: 1px solid ${c("border", "rgba(255,255,255,0.14)")};
  background: linear-gradient(135deg, ${c("semygprimary", "#0E2D4F")}, ${c("semygsecondary", "#1C3F6E")});
  color: ${c("white", "#FFFFFF")};
  transition: transform .12s ease, opacity .12s ease;

  &:hover { transform: translateY(-1px); }
  &:active { transform: translateY(0px); opacity: 0.95; }
  &:disabled { opacity: 0.65; cursor: not-allowed; transform: none; }
`;

const SideCard = styled.div`
  border-radius: var(--aod-radius);
  border: 1px solid ${c("border", "rgba(255,255,255,0.12)")};
  background: linear-gradient(
    180deg,
    ${c("bgducàbinet1", "rgba(255,255,255,0.07)")},
    ${c("bg", "rgba(255,255,255,0.03)")}
  );
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);
  padding: 14px;
`;

const CardTitle = styled.h3`
  margin: 0 0 10px;
  font-size: 14px;
`;

const InfoRow = styled.div`
  margin-bottom: 10px;
`;

const Label = styled.div`
  font-size: 12px;
  opacity: 0.75;
  margin-bottom: 4px;
`;

const Value = styled.div`
  font-size: 13.5px;
  line-height: 1.25rem;
`;

const Actions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 12px;

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

const baseBtn = `
  border-radius: var(--aod-radius);
  padding: 10px 10px;
  font-size: 13px;
  cursor: pointer;
  border: 1px solid ${c("border", "rgba(255,255,255,0.14)")};
  transition: transform .15s ease, box-shadow .15s ease, opacity .15s ease;
  user-select: none;

  &:hover { transform: translateY(-1px); }
  &:active { transform: translateY(0px); opacity: 0.95; }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
`;

const Btn = styled.button`
  ${baseBtn}
  background: ${c("bg1", "rgba(28,63,110,0.25)")};
  color: ${c("text", "#EAF2FF")};
`;

const BtnPrimary = styled.button`
  ${baseBtn}
  background: linear-gradient(135deg, ${c("semygprimary", "#0E2D4F")}, ${c("semygsecondary", "#1C3F6E")});
  color: ${c("white", "#FFFFFF")};
  box-shadow: 0 14px 26px rgba(0, 0, 0, 0.35);
`;

const BtnGhost = styled.button`
  ${baseBtn}
  background: transparent;
  color: ${c("text", "#EAF2FF")};
`;

const Alert = styled.div`
  margin-top: 10px;
  padding: 10px 10px;
  border-radius: var(--aod-radius);
  border: 1px solid rgba(255, 99, 99, 0.55);
  background: ${c("bg1", "rgba(28,63,110,0.22)")};
  font-size: 12.5px;
`;

const Hint = styled.p`
  margin: 12px 0 0;
  font-size: 12px;
  opacity: 0.75;
  line-height: 1.15rem;
`;

const ToastWrap = styled.div`
  position: fixed;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 9999;
  display: flex;
  justify-content: center;
  pointer-events: none;
`;

const ToastBox = styled.div`
  pointer-events: auto;
  max-width: 520px;
  width: fit-content;
  padding: 10px 12px;
  border-radius: var(--aod-radius);
  font-size: 13px;
  border: 1px solid
    ${({ $type }) =>
      $type === "ok"
        ? c("semygprimar", "rgba(52, 146, 208,0.45)")
        : $type === "error"
        ? "rgba(255, 99, 99, 0.55)"
        : c("border", "rgba(255,255,255,0.14)")};
  background: ${c("bg1", "rgba(28,63,110,0.35)")};
  color: ${c("text", "#EAF2FF")};
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);
`;
