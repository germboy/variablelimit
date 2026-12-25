import ImageItem from "../../components/ImageItem";
import Divider from "../../components/Divider";

import image1 from "../../images/portfolio/noble/image01.png";
import image2 from "../../images/portfolio/noble/image02.png";
import image3 from "../../images/portfolio/noble/image03.png";
import image4 from "../../images/portfolio/noble/image04.png";
import image5 from "../../images/portfolio/noble/image05.png";

import css from "./index.module.scss";

const Preview = (
  <p>
    Self-published Halo Reach stats tracker for HP webOS phones and tablets.
  </p>
);

const View = (
  <>
    <p>
      Noble is a third-party statistics-tracking app for Halo Reach. I
      self-published it on the HP webOS App Catalog for mobile and tablet
      devices.
    </p>
    <Divider size="tall">Role</Divider>
    <p>
      I built the client for browsing players, reviewing match history, and
      reading detailed player and game stats on webOS devices.
    </p>
    <ImageItem imageClassName={css.image} src={image1} title="Splash View" />
    <ImageItem
      imageClassName={css.image}
      src={image2}
      title="Player List View"
    />
    <ImageItem
      imageClassName={css.image}
      src={image3}
      title="Player Overview"
    />
    <ImageItem imageClassName={css.image} src={image4} title="Game Overview" />
    <ImageItem
      imageClassName={css.image}
      src={image5}
      title="Player Stats View"
    />
  </>
);

export default View;
export { Preview, View };
