import ImageItem from "../../components/ImageItem";
import MediaFrame from "../../components/MediaFrame";
import Divider from "../../components/Divider";

import image1 from "../../images/portfolio/radius/image01.png";
import image2 from "../../images/portfolio/radius/image02.png";
import image3 from "../../images/portfolio/radius/image03.png";
import image4 from "../../images/portfolio/radius/image04.png";

import css from "./index.module.scss";

const Preview = (
  <p>
    Architected and developed applications for the HP/Palm webOS mobile 
    platform: Radius, a stylish number-conversion utility, and Bad Kitty, a 
    uniquely designed Twitter client. I independently managed the full technical 
    implementation of both, with Bad Kitty gaining significant popularity among webOS users.
  </p>
);

const View = (
  <>
    <p>
      Radius is a number-conversion application I developed for SuperInhuman
      Industries and distributed on the HP webOS platform for mobile phones. The
      product focused on a distinctive visual design and a fast conversion flow
      on a small touch screen.
    </p>
    <Divider size="tall">Role</Divider>
    <p>
      I implemented the application as a webOS mobile web app, covering
      conversion selection, input, and unit selection in a compact interface
      built for the phone form factor.
    </p>
    <MediaFrame title="Third-party Radius Walk-through">
      <iframe
        title="radiusReview"
        width="560"
        height="315"
        src="https://www.youtube.com/embed/K3y2nnvA2mc?mute=1"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </MediaFrame>
    <ImageItem imageClassName={css.image} src={image1} title="Splash View" />
    <ImageItem
      imageClassName={css.image}
      src={image2}
      title="Conversion Selection View"
    />
    <ImageItem imageClassName={css.image} src={image3} title="Input View" />
    <ImageItem
      imageClassName={css.image}
      src={image4}
      title="Unit Selection View"
    />
  </>
);

export default View;
export { Preview, View };
