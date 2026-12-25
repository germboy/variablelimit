import ImageItem from "../../components/ImageItem";
import Divider from "../../components/Divider";

import image1 from "../../images/portfolio/porva/image01.jpg";
import image2 from "../../images/portfolio/porva/image02.jpg";
import image3 from "../../images/portfolio/porva/image03.jpg";
import image4 from "../../images/portfolio/porva/image04.jpg";

import css from "./index.module.scss";

const Preview = (
  <p>
    Developed a cross-platform mobile application for iOS and Android using 
    Cordova and React, with a responsive interface optimized for both phones 
    and tablets.
  </p>
);

const View = (
  <>
    <p>
      Porva is a web app I developed for a local church. It uses Cordova and
      responsive layout so the same product works on phones and tablets across
      iOS and Android.
    </p>
    <Divider size="tall">Role</Divider>
    <p>
      I built the client experience for weekly content, video lists, and home
      navigation, with layouts that adapt from a single-column phone view to a
      wider tablet view.
    </p>
    {/* <div className={css.listHeader}>Stack</div>
    <ul>
      <li>React</li>
      <li>Enact</li>
      <li>SASS</li>
      <li>Cordova</li>
    </ul> */}
    <ImageItem imageClassName={css.image} src={image1} title="Home View (Mobile)" />
    <ImageItem
      imageClassName={css.image}
      src={image2}
      title="Video List View (Mobile)"
    />
    <ImageItem
      imageClassName={css.image}
      src={image3}
      title="Home View (Tablet)"
    />
    <ImageItem
      imageClassName={css.image}
      src={image4}
      title="Video List View (Tablet)"
    />
  </>
);

export default View;
export { Preview, View };
