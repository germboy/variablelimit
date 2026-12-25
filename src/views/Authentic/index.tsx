import ImageItem from "../../components/ImageItem";
import Divider from "../../components/Divider";

import image1 from "../../images/portfolio/authentic/image01.jpg";
import image2 from "../../images/portfolio/authentic/image02.jpg";
import image3 from "../../images/portfolio/authentic/image03.jpg";

import css from "./index.module.scss";

const Preview = (
  <p>
    Software Architect for large-scale websites and mobile JavaScript
    applications. Led enterprise CMS implementation with a focus on performance,
    scalability, and maintainability.
  </p>
);

const View = (
  <>
    <p>
      As Software Architect at Authentic Digital, I led technical strategy and
      implementation for large-scale websites and mobile JavaScript applications
      for global brands. The work focused on performance, scalability,
      maintainability, and enterprise content management.
    </p>
    <Divider size="tall">Role</Divider>
    <ul>
      <li>
        Led technical strategy for client website and mobile application work.
      </li>
      <li>
        Defined front-end architecture for large-scale JavaScript experiences in
        React and Angular.
      </li>
      <li>
        Implemented enterprise content management systems with client
        stakeholders.
      </li>
      <li>
        Kept delivery focused on performance, scalability, and maintainability.
      </li>
    </ul>
    <Divider size="tall">Website and mobile delivery</Divider>
    <p>
      I built responsive websites for brand and marketing experiences, and
      mobile JavaScript applications alongside that web work. Front-end
      architecture had to support content, layout, and ongoing publishing after
      launch.
    </p>
    <Divider size="tall">Enterprise CMS</Divider>
    <p>
      Enterprise clients needed marketing teams to publish and compose pages
      without a code change for every update. I led CMS strategy and
      implementation with client stakeholders, keeping content models, page
      composition, and the front end aligned with the designed experience.
    </p>
    <Divider size="tall">Challenges</Divider>
    <p>
      Global-brand sites had to stay fast and maintainable as content and page
      count grew. The architecture had to serve public website experiences and
      mobile JavaScript applications. Client stakeholders needed a CMS they
      could operate, while engineering still owned performance and structure.
    </p>
    <Divider size="tall">Results</Divider>
    <ul>
      <li>
        Delivered large-scale websites and mobile JavaScript applications for
        global brands.
      </li>
      <li>
        Led enterprise CMS strategy and implementation with client stakeholders.
      </li>
      <li>
        Put maintainable, performance-minded front-end architecture in place for
        ongoing content work.
      </li>
    </ul>
    {/* <Divider size="tall">Representative website work</Divider>
    <p>
      These screens illustrate the kind of responsive brand website work this
      role covered.
    </p>
    <ImageItem
      imageClassName={css.image}
      src={image1}
      title="Representative Desktop Homepage"
    />
    <ImageItem
      imageClassName={css.imageMobile}
      src={image2}
      title="Representative Mobile Layout"
    />
    <ImageItem
      imageClassName={css.image}
      src={image3}
      title="Representative Content Page"
    /> */}
  </>
);

export default View;
export { Preview, View };
