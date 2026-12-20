import css from "./MediaFrame.module.scss";

const MediaFrame = ({ title, children }: any) => {
  return (
    <div className={css.mediaItem}>
      <div className={css.media}>{children}</div>
      {title ? <div className={css.title}>{title}</div> : null}
    </div>
  );
};

export default MediaFrame;
export { MediaFrame };
