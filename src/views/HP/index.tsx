import Divider from "../../components/Divider";
import ImageItem from "../../components/ImageItem";

import image1 from "../../images/portfolio/hp/image01.png";
import image2 from "../../images/portfolio/hp/image02.png";
import image3 from "../../images/portfolio/hp/image03.png";

import image4 from "../../images/portfolio/hp/previewEnyo.png";

import css from "./index.module.scss";

const Preview = (
  <p>
    Developed core UI components and platform services for HP/Palm webOS smartphones 
    and tablets. Contributed to the Enyo application framework and supported SDK 
    development and developer tooling.
  </p>
);

const View = (
  <>
    <p>
      I joined HP as a Developer Relations Engineer, supporting third-party
      applications and SDK tools, then moved to the framework team as a Software
      Engineer. I developed core UI components and platform services for webOS
      smartphones and tablets, and contributed to the foundational application
      framework.
    </p>
    <Divider size="tall">Enyo JS</Divider>
    <ImageItem
      imageClassName={css.image4}
      noFitWidth
      src={image4}
      title="Enyo JS"
    />
    <p>
      I worked on the core webOS framework team, contributing to the JavaScript
      library Enyo that powered the platform. Enyo is an open-source library of
      core components and functionality for single-page web apps. It supported
      browsers and platforms built on web technologies, including webOS
      natively and iOS/Android through Cordova or PhoneGap. It started on webOS
      phones and tablets and later grew to support TVs.
    </p>
    <p>
      In addition to the core Enyo framework, I implemented components in the
      Enyo UI libraries: Onyx for mobile and Moonstone for TV.
    </p>
    <Divider size="tall">Developer support</Divider>
    <ul>
      <li>
        Authored developer documentation, built SDK tooling, and established
        best practices for internal and external application development.
      </li>
      <li>
        Supported internal teams and external partners by diagnosing and
        resolving critical software bugs and performance issues.
      </li>
    </ul>
    <Divider size="tall">Synergy</Divider>
    <p>
      I also added Twitter integration to the webOS Synergy service. This
      allowed posting tweets and images from within the webOS platform itself,
      without requiring a separate Twitter app.
    </p>
    <ImageItem
      imageClassName={css.image1}
      src={image1}
      title="webOS Synergy Twitter Account Setup"
    />
    <ImageItem
      imageClassName={css.image2}
      src={image2}
      title='webOS Synergy "Just Type" View'
    />
    <ImageItem
      imageClassName={css.image3}
      src={image3}
      title="webOS Synergy Photo Upload"
    />
    {/* <div className={css.listHeader}>Stack</div>
    <ul>
      <li>JavaScript</li>
      <li>Enyo</li>
      <li>Onyx, Moonstone</li>
      <li>webOS</li>
    </ul> */}
  </>
);

export default View;
export { Preview, View };
