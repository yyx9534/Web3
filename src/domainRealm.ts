import { useMemo } from "react";
import { useLocation } from "react-router-dom";

export type DomainRealm = "studio" | "advisory" | "tech" | "wedding";

const ADVISORY_SLUGS = [
  "dutch-branch-office-formation",
  "dutch-epr-packaging-weee-compliance",
  "netherlands-personnel-dispatch-kennismigrant",
];

const TECH_SLUGS = ["driveviewer-ios-enterprise-software-amsterdam"];

const WEDDING_SLUGS = [
  "wedding-photography-amsterdam",
  "netherlands-wedding-photography-zh",
];

export const DISCREET_NICHE_SLUGS = [
  "memorial-legacy-video-will-amsterdam",
  "remote-property-inspection-legal-evidence-video",
  "craft-heritage-medical-succession-video-europe",
];

export const isDiscreetNicheSlug = (slug?: string): boolean =>
  Boolean(slug && DISCREET_NICHE_SLUGS.includes(slug));

const STUDIO_SLUGS = [
  "video-production-amsterdam",
  "netherlands-video-production-zh",
  "emergency-video-rescue-amsterdam",
  "europe-usa-video-production",
  "china-film-production-fixer",
  "crowdfunding-b2b-video-europe-china",
  "executive-ip-microdrama-europe-production",
  ...DISCREET_NICHE_SLUGS,
];

export const getHostRealm = (
  hostnameInput?: string,
  searchInput?: string
): DomainRealm => {
  if (typeof window === "undefined") return "studio";

  const search = searchInput ?? window.location.search;
  const params = new URLSearchParams(search);
  const previewParam = params.get("site")?.toLowerCase();
  if (
    previewParam === "advisory" ||
    previewParam === "tech" ||
    previewParam === "wedding" ||
    previewParam === "studio"
  ) {
    return previewParam;
  }

  const host = (hostnameInput ?? window.location.hostname).toLowerCase();
  if (host.startsWith("advisory.")) return "advisory";
  if (host.startsWith("tech.")) return "tech";
  if (host.startsWith("wedding.")) return "wedding";
  return "studio";
};

export const getRouteRealm = (pathname: string): DomainRealm | null => {
  const path = pathname.toLowerCase();

  if (
    path.startsWith("/services/business-consulting") ||
    path.startsWith("/business-consulting") ||
    path.startsWith("/dutch-branch-office") ||
    ADVISORY_SLUGS.some((slug) => path.includes(slug))
  ) {
    return "advisory";
  }

  if (
    path.startsWith("/services/custom-it-services") ||
    path.startsWith("/services/enterprise-it") ||
    path.startsWith("/custom-it-services") ||
    path.startsWith("/enterprise-it") ||
    TECH_SLUGS.some((slug) => path.includes(slug))
  ) {
    return "tech";
  }

  if (
    path.startsWith("/wedding-photography") ||
    path.startsWith("/trouwfotograaf-amsterdam") ||
    path.startsWith("/bruidsfotograaf-amsterdam") ||
    path.startsWith("/helan-hunli") ||
    WEDDING_SLUGS.some((slug) => path.includes(slug))
  ) {
    return "wedding";
  }

  if (
    path.startsWith("/rates") ||
    path.startsWith("/playbooks") ||
    path.startsWith("/services/creative-agency") ||
    path.startsWith("/services/video-production") ||
    path.startsWith("/video-production") ||
    path.startsWith("/videoproductie-amsterdam") ||
    path.startsWith("/crowdfunding-b2b-video") ||
    path.startsWith("/executive-ip-microdrama") ||
    path.startsWith("/uitvaart-livestream-amsterdam") ||
    path.startsWith("/video-will-amsterdam") ||
    path.startsWith("/remote-property-video-amsterdam") ||
    path.startsWith("/legal-evidence-video-netherlands") ||
    path.startsWith("/medical-art-heritage-video") ||
    path.startsWith("/succession-ma-brand-film") ||
    path.startsWith("/creative-agency") ||
    STUDIO_SLUGS.some((slug) => path.includes(slug))
  ) {
    return "studio";
  }

  return null;
};

export const resolveEffectiveRealm = (
  pathname: string,
  hostnameInput?: string,
  searchInput?: string
): DomainRealm => {
  const hostRealm = getHostRealm(hostnameInput, searchInput);
  if (hostRealm !== "studio") {
    return hostRealm;
  }
  return getRouteRealm(pathname) ?? "studio";
};

export const useDomainRealm = () => {
  const location = useLocation();
  return useMemo(() => {
    const hostRealm = getHostRealm(undefined, location.search);
    const routeRealm = getRouteRealm(location.pathname);
    const realm = hostRealm !== "studio" ? hostRealm : routeRealm ?? "studio";
    return {
      realm,
      hostRealm,
      routeRealm,
      isSubdomain: hostRealm !== "studio",
      isIsolated: realm !== "studio",
    };
  }, [location.pathname, location.search]);
};

export const getRealmHomePath = (
  realm: DomainRealm,
  hostRealm: DomainRealm
): string => {
  if (hostRealm === realm) return "/";
  switch (realm) {
    case "advisory":
      return "/services/business-consulting";
    case "tech":
      return "/services/custom-it-services";
    case "wedding":
      return "/guides/wedding-photography-amsterdam";
    case "studio":
    default:
      return "/";
  }
};

export const getGuideSlugsForRealm = (realm: DomainRealm): string[] => {
  switch (realm) {
    case "advisory":
      return ADVISORY_SLUGS;
    case "tech":
      return TECH_SLUGS;
    case "wedding":
      return WEDDING_SLUGS;
    case "studio":
    default:
      return STUDIO_SLUGS;
  }
};

export const getDefaultCalculatorCategoryForRealm = (
  realm: DomainRealm
): "consulting" | "video" | "wedding" | "software" => {
  switch (realm) {
    case "advisory":
      return "consulting";
    case "tech":
      return "software";
    case "wedding":
      return "wedding";
    case "studio":
    default:
      return "video";
  }
};

export const getDefaultPracticeForRealm = (realm: DomainRealm): string => {
  switch (realm) {
    case "advisory":
      return "corporate-consulting";
    case "tech":
      return "software";
    case "wedding":
      return "wedding";
    case "studio":
    default:
      return "video-production";
  }
};
