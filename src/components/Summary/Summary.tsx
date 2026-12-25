import css from "./Summary.module.scss";

const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    label: "Frameworks",
    items: ["React", "Preact", "Enact", "Zustand", "Redux"],
  },
  {
    label: "Frontend",
    items: [
      "Component Architecture",
      "Cross-Platform UI",
      "HLS / Media Playback",
      "Accessibility",
      "Internationalization",
    ],
  },
  {
    label: "Quality",
    items: ["Performance Optimization", "Testing", "Sentry"],
  },
  {
    label: "Tools",
    items: ["Node.js", "Webpack", "Vite", "Git"],
  },
];

const Summary = () => {
  return (
    <section className={css.summary}>
      <p className={css.lead}>
        Senior Software Engineer with 15+ years of experience specializing in 
        JavaScript and TypeScript. I architect and deliver high-performance 
        applications across web, mobile, and Connected TV, with deep expertise 
        in React, cross-platform UI, and performance optimization on 
        resource-constrained devices.
      </p>
      {/*}
      <div className={css.skills}>
        {skillGroups.map(({ label, items }) => (
          <div key={label} className={css.skillGroup}>
            <div className={css.skillLabel}>{label}</div>
            <ul className={css.badges}>
              {items.map((item) => (
                <li key={item} className={css.badge}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      */}
    </section>
  );
};

export default Summary;
export { Summary };
