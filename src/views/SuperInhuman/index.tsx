import ImageItem from "../../components/ImageItem";
import MediaFrame from "../../components/MediaFrame";
import Divider from "../../components/Divider";

import badKittyImage1 from "../../images/portfolio/badKitty/image01.png";
import badKittyImage2 from "../../images/portfolio/badKitty/image02.png";
import badKittyImage3 from "../../images/portfolio/badKitty/image03.png";
import badKittyImage4 from "../../images/portfolio/badKitty/image04.png";
import badKittyImage5 from "../../images/portfolio/badKitty/image05.png";

import radiusImage1 from "../../images/portfolio/radius/image01.png";
import radiusImage2 from "../../images/portfolio/radius/image02.png";
import radiusImage3 from "../../images/portfolio/radius/image03.png";
import radiusImage4 from "../../images/portfolio/radius/image04.png";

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
      As Lead Software Engineer at SuperInhuman Industries, I architected and
      developed applications for the HP/Palm webOS mobile platform. I
      independently managed the full technical implementation of two products:
      Bad Kitty, a uniquely designed Twitter client, and Radius, a stylish
      number-conversion utility. Bad Kitty gained significant popularity among
      webOS users.
    </p>
    <Divider size="tall">Bad Kitty</Divider>
    <p>
      Bad Kitty was the first application I developed for SuperInhuman
      Industries. I implemented the product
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
    <ImageItem
      imageClassName={css.image}
      src={badKittyImage1}
      title="Splash View"
    />
    <ImageItem
      imageClassName={css.image}
      src={badKittyImage2}
      title="Accounts Overview"
    />
    <ImageItem
      imageClassName={css.image}
      src={badKittyImage3}
      title="Account Overview"
    />
    <ImageItem
      imageClassName={css.image}
      src={badKittyImage4}
      title="Timeline View"
    />
    <ImageItem
      imageClassName={css.image}
      src={badKittyImage5}
      title="User Profile View"
    />
    <Divider size="tall">Radius</Divider>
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
    <ImageItem
      imageClassName={css.image}
      src={radiusImage1}
      title="Splash View"
    />
    <ImageItem
      imageClassName={css.image}
      src={radiusImage2}
      title="Conversion Selection View"
    />
    <ImageItem imageClassName={css.image} src={radiusImage3} title="Input View" />
    <ImageItem
      imageClassName={css.image}
      src={radiusImage4}
      title="Unit Selection View"
    />
  </>
);

export default View;
export { Preview, View };
