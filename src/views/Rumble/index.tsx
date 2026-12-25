import Divider from "../../components/Divider";

import css from "./index.module.scss";

const Preview = (
  <p>
    Technical lead for Connected TV streaming apps on LG webOS, Samsung Tizen,
    and Xbox. Cut app launch time by 75% and navigation latency by 50%.
  </p>
);

const View = (
  <>
    <p>
      As Senior Software Engineer and technical lead for Rumble&apos;s Connected
      TV applications, I architected and developed React and TypeScript
      streaming experiences for LG webOS, Samsung Tizen, and Xbox. I owned
      engineering initiatives from technical design through implementation,
      testing, and production deployment.
    </p>
    <Divider size="tall">Role</Divider>
    <ul>
      <li>
        Led Connected TV application architecture across three living-room
        platforms with different APIs, input models, and hardware limits.
      </li>
      <li>
        Built reusable components and platform abstractions so shared product
        features could run on each device without fracturing the experience.
      </li>
      <li>
        Translated Figma designs into accessible 10-foot interfaces with focus
        management, internationalization, and accessibility for a global
        audience.
      </li>
    </ul>
    <Divider size="tall">Challenges</Divider>
    <p>
      Connected TV hardware varies widely in CPU, memory, and video pipeline
      support. Playback, launch, and remote navigation all had to stay
      responsive on both high-end and resource-constrained devices. I diagnosed
      platform, video playback, memory, and performance issues across that
      hardware range and tightened the shared application architecture around
      those constraints.
    </p>
    <Divider size="tall">Results</Divider>
    <ul>
      <li>Reduced app launch time by 75%.</li>
      <li>Reduced navigation latency by 50%.</li>
      <li>
        Shipped and maintained production streaming apps on LG webOS, Samsung
        Tizen, and Xbox.
      </li>
    </ul>
    {/* <div className={css.listHeader}>Stack</div>
    <ul>
      <li>React, Preact, Enact</li>
      <li>TypeScript</li>
      <li>Spotlight (TV remote navigation and focus management)</li>
      <li>LG webOS</li>
      <li>Samsung Tizen</li>
      <li>Xbox (UWP / WebView2)</li>
      <li>hls.js</li>
      <li>Zustand</li>
      <li>Sentry</li>
    </ul> */}
  </>
);

export default View;
export { Preview, View };
