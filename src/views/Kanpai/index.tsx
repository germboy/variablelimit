import ImageItem from "../../components/ImageItem";
import Divider from "../../components/Divider";

import image1 from "../../images/portfolio/kanpai/image01.jpg";
import image2 from "../../images/portfolio/kanpai/image02.jpg";
import image3 from "../../images/portfolio/kanpai/image03.jpg";

import css from "./index.module.scss";

const Preview = (
  <p>
    Restaurant website with a custom WordPress CMS for managing menu items
    across locations.
  </p>
);

const View = (
  <>
    <p>
      I helped develop this website for a local Japanese steakhouse. I was
      responsible for a custom WordPress CMS that let staff manage menu items
      for each restaurant location.
    </p>
    <Divider size="tall">Role</Divider>
    <p>
      The public site covered home, menu, and locations. The CMS work focused on
      keeping multi-location menu content editable without changing the
      front-end for every update.
    </p>
    <ImageItem imageClassName={css.image} src={image1} title="Home View" />
    <ImageItem imageClassName={css.image} src={image2} title="Menu View" />
    <ImageItem imageClassName={css.image} src={image3} title="Locations View" />
  </>
);

export default View;
export { Preview, View };
