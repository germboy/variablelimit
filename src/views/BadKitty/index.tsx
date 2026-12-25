import ImageItem from "../../components/ImageItem";
import MediaFrame from "../../components/MediaFrame";
import Divider from "../../components/Divider";

import image1 from "../../images/portfolio/badKitty/image01.png";
import image2 from "../../images/portfolio/badKitty/image02.png";
import image3 from "../../images/portfolio/badKitty/image03.png";
import image4 from "../../images/portfolio/badKitty/image04.png";
import image5 from "../../images/portfolio/badKitty/image05.png";

import css from "./index.module.scss";

const Preview = (
  <p>
    Distinctive Twitter client for HP webOS, built at SuperInhuman Industries.
    It became one of the highest downloaded apps in the webOS App Catalog.
  </p>
);

const View = (
  <>
    <p>
      Bad Kitty was the first application I developed for SuperInhuman
      Industries. Working with designer Hal Saville, I implemented the product
      as a mobile web application for the HP webOS platform. It received strong
      recognition and became one of the highest downloaded apps in the HP webOS
      App Catalog.
    </p>
    <Divider size="tall">Role</Divider>
    <p>
      I brought the designed experience to life in the client: account
      management, timelines, and profile views, all tuned for webOS phone
      interaction.
    </p>
    <MediaFrame title="Third-party Bad Kitty Review (precentral.net)">
      <iframe
        title="badKittyReview"
        width="560"
        height="315"
        src="https://www.youtube.com/embed/usgPaArEkTU"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </MediaFrame>
    <ImageItem imageClassName={css.image} src={image1} title="Splash View" />
    <ImageItem
      imageClassName={css.image}
      src={image2}
      title="Accounts Overview"
    />
    <ImageItem
      imageClassName={css.image}
      src={image3}
      title="Account Overview"
    />
    <ImageItem imageClassName={css.image} src={image4} title="Timeline View" />
    <ImageItem
      imageClassName={css.image}
      src={image5}
      title="User Profile View"
    />
  </>
);

export default View;
export { Preview, View };
