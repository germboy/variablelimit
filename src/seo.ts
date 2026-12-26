import { items } from "./components/Portfolio";

const SITE_URL = "https://variablelimit.com";
const DEFAULT_TITLE = "Jeremy Thomas | Senior Software Engineer";
const DEFAULT_DESCRIPTION =
  "Portfolio of Jeremy Thomas, a senior frontend engineer building React and TypeScript applications for web, mobile, and Connected TV platforms including LG webOS, Samsung Tizen, and Xbox.";

type PageMeta = {
  canonical: string;
  description: string;
  title: string;
};

const normalizePath = (url: string) => {
  const path = url.split("?")[0]?.split("#")[0] ?? "/";
  if (path.length > 1 && path.endsWith("/")) {
    return path.slice(0, -1);
  }
  return path || "/";
};

const prerenderRoutes = ["/", ...items.map((item) => `/${item.link}`)];

const getPageMeta = (url: string): PageMeta => {
  const path = normalizePath(url);

  if (path === "/") {
    return {
      canonical: `${SITE_URL}/`,
      description: DEFAULT_DESCRIPTION,
      title: DEFAULT_TITLE,
    };
  }

  const item = items.find((entry) => `/${entry.link}` === path);
  if (!item) {
    return {
      canonical: `${SITE_URL}${path}`,
      description: DEFAULT_DESCRIPTION,
      title: DEFAULT_TITLE,
    };
  }

  const detail = item.role
    ? `${item.role}${item.period || item.year ? ` (${item.period || item.year})` : ""}.`
    : `${item.year}.`;

  return {
    canonical: `${SITE_URL}${path}`,
    description: `${item.title}: ${detail} Portfolio of Jeremy Thomas, Senior Software Engineer.`,
    title: `${item.title} | Jeremy Thomas`,
  };
};

export { getPageMeta, prerenderRoutes };
export type { PageMeta };
