import thumbnailTradeWestAfrica from "../../../assets/thumbnails/tradewestafrica.webp";
import thumbnailAptihealth from "../../../assets/thumbnails/aptihealth.webp";
import thumbnailHyperbond from "../../../assets/thumbnails/hyperbond-studio.webp";
import thumbnailDisabilityLawGroup from "../../../assets/thumbnails/disability-law-group.webp";
import thumbnail1331x from "../../../assets/thumbnails/1331x.webp";

import type { Locale } from "../../../i18n/types";
import type { ProjectPreview } from "../../types";

const featured = [
  {
    title: "TradeWestAfrica",
    slug: "tradewestafrica",
    thumbnail: thumbnailTradeWestAfrica,
    externalUrl: "https://tradewestafrica.biz/",
    description: {
      en: "Market research and trade resources for West Africa",
      de: "Marktforschung und Handelsinformationen für Westafrika",
    },
  },
  {
    title: "aptihealth",
    slug: "aptihealth",
    thumbnail: thumbnailAptihealth,
    externalUrl: "https://www.aptihealth.com/",
    description: {
      en: "Digital platform for behavioral healthcare",
      de: "Digitale Plattform für psychische Gesundheitsversorgung",
    },
  },
  {
    title: "Hyperbond Studio",
    slug: "hyperbond-studio",
    thumbnail: thumbnailHyperbond,
    externalUrl: "https://www.hyperbond.studio/",
    description: {
      en: "AI-powered games and anime studio",
      de: "Studio für KI-gestützte Spiele und Anime",
    },
  },
  {
    title: "Disability Law Group",
    slug: "disability-law-group",
    thumbnail: thumbnailDisabilityLawGroup,
    externalUrl: "https://disabilitylawgroup.com/",
    description: {
      en: "Website for a disability benefits law firm",
      de: "Website einer Kanzlei für Leistungen bei Behinderung",
    },
  },
  {
    title: "1331x",
    slug: "1331x",
    thumbnail: thumbnail1331x,
    externalUrl: "https://1331x.com/",
    description: {
      en: "Torrent search and browsing directory",
      de: "Durchsuchbares Torrent-Verzeichnis",
    },
  },
];

export const getFeaturedPreviews = (locale: Locale): ProjectPreview[] =>
  featured.map(({ description, ...project }) => ({ ...project, description: description[locale] }));

