import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";

import App from "./App";
import { getPageMeta, prerenderRoutes } from "./seo";

const render = async (url: string) => {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

  return {
    html: await new Response(prelude).text(),
    meta: getPageMeta(url),
  };
};

export { prerenderRoutes as routes, render };
