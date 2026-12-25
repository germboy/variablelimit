import Repeater from "../Repeater";

import Item from "../Item";
import viewBackseatGamer, {
  Preview as previewBackseatGamer,
} from "../../views/BackseatGamer";
import viewNoble, { Preview as previewNoble } from "../../views/Noble";
import viewKanpai, { Preview as previewKanpai } from "../../views/Kanpai";
import viewPorva, { Preview as previewPorva } from "../../views/Porva";
import viewHP, { Preview as previewHP } from "../../views/HP";
import viewLG, { Preview as previewLG } from "../../views/LG";
import viewRumble, { Preview as previewRumble } from "../../views/Rumble";
import viewSuperInhuman, { Preview as previewSuperInhuman } from "../../views/SuperInhuman";
import viewAuthentic, { Preview as previewAuthentic } from "../../views/Authentic";

import css from "./Portfolio.module.scss";

import imageLG from "../../images/portfolio/lg/card-thumb.png";
import imageBackseatGamer from "../../images/portfolio/backseatGamer/card-thumb.png";
import imageNoble from "../../images/portfolio/noble/card-thumb.png";
import imageKanpai from "../../images/portfolio/kanpai/card-thumb.png";
import imageHP from "../../images/portfolio/hp/card-thumb.png";
import imagePorva from "../../images/portfolio/porva/card-thumb.png";
import imageRumble from "../../images/portfolio/rumble/card-thumb.png";
import imageSuperInhuman from "../../images/portfolio/superinhuman/card-thumb.png";
import imageAuthentic from "../../images/portfolio/authentic/card-thumb.png";

type PortfolioItem = {
  badges: string[];
  children: any;
  className: string;
  link: string;
  src: string;
  title: string;
  view: any;
  year: string;
  css?: any;
  key?: string;
  period?: string;
  role?: string;
  sizing?: "fit" | "fill" | "none";
  subtitle?: string;
  useSubtitle?: boolean;
};

const professionalItems: PortfolioItem[] = [
  {
    badges: ["TypeScript", "React", "webOS", "Tizen", "Xbox"],
    children: previewRumble,
    className: css.rumble,
    title: "Rumble",
    src: imageRumble,
    link: "portfolio/rumble",
    view: viewRumble,
    year: "2022 – 2026",
    role: "Senior Software Engineer (CTV)",
    period: "Aug 2022 – Sep 2026 • Senior Software Engineer (CTV)",
    sizing: "fill",
  },
  {
    badges: ["JavaScript", "React", "Angular"],
    children: previewAuthentic,
    className: css.authentic,
    title: "Authentic Digital",
    src: imageAuthentic,
    link: "portfolio/authentic-digital",
    view: viewAuthentic,
    year: "2020 – 2022",
    role: "Software Architect",
    period: "Nov 2020 – Jul 2022 • Software Architect",
    sizing: "fill",
  },
  {
    badges: ["JavaScript", "React", "Enact","webOS"],
    children: previewLG,
    className: css.lg,
    title: "LG Electronics",
    src: imageLG,
    link: "portfolio/lg-webos",
    view: viewLG,
    year: "2013 – 2020",
    role: "Senior Software Engineer",
    period: "Mar 2013 – Sep 2020 • Senior Software Engineer",
    sizing: "fill",
  },
  {
    badges: ["JavaScript", "Enyo", "webOS"],
    children: previewHP,
    className: css.hp,
    title: "HP / Palm",
    // subtitle: "HP / Palm",
    // useSubtitle: true,
    src: imageHP,
    sizing: "fill",
    link: "portfolio/hp",
    view: viewHP,
    year: "2011 – 2013",
    role: "Software Engineer",
    period: "Jan 2011 – Mar 2013 • Software Engineer",
  },
  {
    badges: ["JavaScript", "Enyo", "webOS"],
    children: previewSuperInhuman,
    className: css.hp,
    title: "SuperInhuman Industries",
    // subtitle: "HP / Palm",
    // useSubtitle: true,
    src: imageSuperInhuman,
    sizing: "fill",
    link: "portfolio/superinhuman",
    view: viewSuperInhuman,
    year: "2009 – 2011",
    role: "Lead Software Engineer",
    period: "Jan 2009 – Mar 2011 • Lead Software Engineer",
  },
];

const personalItems: PortfolioItem[] = [
  {
    badges: ["JavaScript", "React", "Enact", "webOS"],
    children: previewBackseatGamer,
    className: css.backseatGamer,
    title: "Backseat Gamer",
    src: imageBackseatGamer,
    sizing: "fill",
    link: "portfolio/backseat-gamer",
    view: viewBackseatGamer,
    year: "2019",
  },
  {
    badges: ["JavaScript", "webOS"],
    children: previewNoble,
    className: css.noble,
    title: "Noble",
    src: imageNoble,
    sizing: "fill",
    link: "portfolio/noble",
    view: viewNoble,
    year: "2011",
  },
  {
    badges: ['iOS', 'Android', "React", "JavaScript", "Cordova"],
    children: previewPorva,
    className: css.porva,
    title: "Porva",
    src: imagePorva,
    sizing: "fill",
    link: "portfolio/porva",
    view: viewPorva,
    year: "2020",
  },
  {
    badges: ["WordPress", "JavaScript"],
    children: previewKanpai,
    className: css.kanpai,
    title: "Kanpai",
    src: imageKanpai,
    sizing: "fill",
    link: "portfolio/kanpai",
    view: viewKanpai,
    year: "2010",
  },
];

const items = [...professionalItems, ...personalItems];

items.forEach((item) => {
  const subtitleFormatted = item.subtitle ? ` ${item.subtitle}` : "";
  item.css = css;
  item.key = `${item.title}${subtitleFormatted}`;
});

const Portfolio = ({ children, ...rest }: any) => {
  return (
    <Repeater
      childComponent={Item}
      className={css.items}
      component="article"
      {...rest}
    >
      {children}
    </Repeater>
  );
};

export default Portfolio;
export {
  items,
  personalItems,
  professionalItems,
  Portfolio,
};
