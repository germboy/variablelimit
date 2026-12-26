import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

type PageMeta = {
  canonical: string;
  description: string;
  title: string;
};

type RenderResult = {
  html: string;
  meta: PageMeta;
};

type ServerEntry = {
  render: (url: string) => Promise<RenderResult>;
  routes: string[];
};

const distDir = path.resolve("dist");
const templatePath = path.join(distDir, "index.html");
const serverEntryPath = path.resolve("dist-ssr/entry-server.js");

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const PRELOAD_LINK_PATTERN = /<link rel="preload" as="image" href="[^"]*"\/>/g;

const splitResourceHints = (html: string) => {
  const preloads = html.match(PRELOAD_LINK_PATTERN) ?? [];
  return {
    html: html.replace(PRELOAD_LINK_PATTERN, ""),
    preloads: [...new Set(preloads)],
  };
};

const applyMeta = (template: string, meta: PageMeta, preloads: string[]) =>
  template
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(
      /<meta name="description" content=".*?">/,
      `<meta name="description" content="${escapeHtml(meta.description)}">`,
    )
    .replace(
      "</head>",
      [
        `  <link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
        ...preloads.map((preload) => `    ${preload}`),
        "  </head>",
      ].join("\n"),
    );

const outFileForRoute = (route: string) => {
  if (route === "/") {
    return path.join(distDir, "index.html");
  }

  return path.join(distDir, route.replace(/^\//, ""), "index.html");
};

const template = fs.readFileSync(templatePath, "utf-8");
if (!template.includes("<!--ssr-outlet-->")) {
  throw new Error("Client index.html is missing the <!--ssr-outlet--> placeholder.");
}

const serverEntry = (await import(pathToFileURL(serverEntryPath).href)) as ServerEntry;
const sitemapUrls: string[] = [];

for (const route of serverEntry.routes) {
  const { html, meta } = await serverEntry.render(route);
  const { html: appHtml, preloads } = splitResourceHints(html);
  const page = applyMeta(template, meta, preloads).replace(
    "<!--ssr-outlet-->",
    appHtml,
  );
  const outFile = outFileForRoute(route);

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, page);
  sitemapUrls.push(meta.canonical);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
