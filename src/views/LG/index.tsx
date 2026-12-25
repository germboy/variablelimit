import { Link } from "react-router-dom";

import Divider from "../../components/Divider";
import ImageItem from "../../components/ImageItem";

import css from "./index.module.scss";

const Preview = (
  <p>
    Senior engineer on Enact, LG's React-based application framework for webOS. Owned 
    Spotlight, the five-way focus management and remote-navigation library.
  </p>
);

const View = (
  <>
    <p>
      At LG, I was a Senior Software Engineer on the team responsible for Enact
      and the webOS TV application platform. I contributed to framework
      architecture and optimization, delivered platform UI, and owned the
      Spotlight focus-management library used across webOS applications.
    </p>
    <Divider size="tall">Enact JS</Divider>
    <ImageItem
      imageClassName={css.imageEnact}
      noFitWidth
      src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI3MDAiIGhlaWdodD0iNzAwIiB2aWV3Qm94PSIwIDAgNzAwIDcwMCI+PGRlZnM+PHN0eWxlPi5hLC5ie2ZpbGw6I2ZmZjt9LmJ7b3BhY2l0eTowLjg7fTwvc3R5bGU+PC9kZWZzPjxwb2x5Z29uIGNsYXNzPSJhIiBwb2ludHM9IjM0OS45IDUyNy44IDE5OS45IDQyOS44IDE5OS45IDM3NC40IDM1MC4xIDQ3Mi43IDM0OS45IDM0OC41IDE5OS45IDI2MS4xIDE5OS45IDIwOS4zIDM1MCAyOTMuNiAzNTAgMjkzLjYgMzUwLjIgMjkzLjcgMzQ5LjkgMTY5LjMgMTAyLjcgNDguNSAxMDIuNyA0NzIuNiAzNTAuMSA2NTEuNiAzNDkuOSA1MjcuOCIvPjxwb2x5Z29uIGNsYXNzPSJiIiBwb2ludHM9IjM1MC4xIDY1MS42IDU5Ny4zIDQ3Mi44IDU5Ny4zIDM2Ni4zIDM0OS45IDUyNy44IDM1MC4xIDY1MS42Ii8+PHBvbHlnb24gY2xhc3M9ImIiIHBvaW50cz0iMzUwLjEgNDcyLjcgNTIzLjUgMzU5LjMgNTIzLjUgMjQ3LjQgMzQ5LjkgMzQ4LjUgMzUwLjEgNDcyLjciLz48cG9seWdvbiBjbGFzcz0iYiIgcG9pbnRzPSIzNTAgMjkzLjYgMzUwIDI5My42IDM1MC4yIDI5My43IDU5Ny4zIDE1NC44IDU5Ny4zIDQ4LjQgMzQ5LjkgMTY5LjMgMzUwIDI5My42Ii8+PC9zdmc+"
      title="Enact JS"
    />
    <p>
      I contributed to the architecture, development, and optimization of Enact.
      Built on React, Enact is the open-source JavaScript framework that
      supplies the building blocks for webOS TV applications: internationalization
      (i18n), accessibility (a11y), focus management, linting, testing, and
      building. It is the successor to <Link to="/portfolio/hp">Enyo</Link> and
      the main application framework on LG&apos;s webOS smart TVs.
    </p>
    <div>
      <a href="https://enactjs.com/" target="_blank" rel="noopener noreferrer">
        Enact JS Website
      </a>
    </div>
    <div>
      <a
        href="https://enactjs.com/sampler/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Enact JS Sampler
      </a>
    </div>
    <div>
      <a
        href="https://github.com/enactjs/enact"
        target="_blank"
        rel="noopener noreferrer"
      >
        Enact on Github
      </a>
    </div>
    <Divider size="tall">Spotlight</Divider>
    <p>
      I owned the end-to-end development and delivery of Spotlight, LG&apos;s
      5-way focus management and remote navigation library. Spotlight provides
      pointer and directional selection support so people can navigate
      applications with a keyboard or television remote control.
    </p>
    <Divider size="tall">Platform work</Divider>
    <ul>
      <li>
        Collaborated with design and product teams on critical platform UI
        components and flagship TV applications.
      </li>
      <li>
        Optimized TV application performance on low- and high-end devices by
        reducing runtime overhead and memory footprint.
      </li>
      <li>
        Planned and delivered software releases and key product initiatives for
        the webOS platform.
      </li>
    </ul>
    {/* <div className={css.listHeader}>Stack</div>
    <ul>
      <li>React</li>
      <li>Enact</li>
      <li>JavaScript</li>
      <li>Spotlight</li>
      <li>LG webOS</li>
    </ul> */}
  </>
);

export default View;
export { Preview, View };
