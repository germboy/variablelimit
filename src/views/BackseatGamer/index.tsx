import ImageItem from "../../components/ImageItem";
import MediaFrame from "../../components/MediaFrame";
import Divider from "../../components/Divider";

import image1 from "../../images/portfolio/backseatGamer/image01.jpg";
import image2 from "../../images/portfolio/backseatGamer/image02.jpg";
import image3 from "../../images/portfolio/backseatGamer/image03.jpg";

import css from "./index.module.scss";

const Preview = (
  <p>
    Self-published Twitch client on the LG TV store, with HLS streaming and a
    10-foot interface built for the remote.
  </p>
);

const View = (
  <>
    <p>
      Backseat Gamer is a self-published third-party client for twitch.tv that I
      created and distributed on the LG webOS TV App Content Store. It delivers
      HLS streaming of popular gaming content in a living-room interface.
    </p>
    <Divider size="tall">Role</Divider>
    <p>
      I designed and built the TV application end to end: browsing top streams
      and games, playing HLS video, and navigating the UI with a remote rather
      than a pointer-first layout.
    </p>
    {/* <div className={css.listHeader}>Stack</div>
    <ul>
      <li>React</li>
      <li>Enact</li>
      <li>LESS</li>
      <li>PHP</li>
      <li>MySQL</li>
    </ul> */}
    <MediaFrame title="Backseat Gamer Walk-through">
      <iframe
        title="backseatGamer"
        src="https://player.vimeo.com/video/459819865"
        width="640"
        height="360"
        frameBorder="0"
        allow="autoplay; fullscreen"
        allowFullScreen
      ></iframe>
    </MediaFrame>
    <ImageItem imageClassName={css.image} src={image1} title="Home View" />
    <ImageItem
      imageClassName={css.image}
      src={image2}
      title="Top Streams View"
    />
    <ImageItem imageClassName={css.image} src={image3} title="Top Games View" />
  </>
);

export default View;
export { Preview, View };
