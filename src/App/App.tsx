import classNames from "classnames";
import React from "react";
import {
  BrowserRouter as Router,
  Link,
  Switch,
  Route,
  withRouter,
  useLocation,
} from "react-router-dom";

import { Cell, Row } from "../components/Layout/Layout";
import Delimiter from "../components/Delimiter";
import Divider from "../components/Divider";
import Header from "../components/Header";
import Light from "../components/Light";
import {
  items,
  personalItems,
  professionalItems,
  Portfolio,
} from "../components/Portfolio";
import Summary from "../components/Summary";

import css from "./App.module.scss";

const headerTitle = [
  {
    content: "Jeremy Thomas",
    link: "/",
  },
];

const getView = (item: number) => {
  const titleBase = "Portfolio";
  const title = (
    <span className={css.projectHeading}>
      <span className={css.projectCrumbs}>
        <Link to={headerTitle[0].link}>{titleBase}</Link>
        <Delimiter>&gt;</Delimiter>
        {(items[item].useSubtitle && items[item].subtitle) || items[item].title}
      </span>
      <span className={css.projectYear}>
        {items[item].period || items[item].year}
      </span>
    </span>
  );

  return (
    <>
      <Divider>{title}</Divider>
      <div className={css.pageBody}>{items[item].view}</div>
    </>
  );
};

const Page = ({ children, className, ...rest }: any) => {
  const classes = classNames(className, css.app);
  return (
    <Row className={classes} {...rest}>
      <Light />
      <Cell className={css.sideBar} />
      <Cell className={css.contentWrapper} data-light-column="">
        <div className={css.content}>
          <Header
            subTitle={["Senior Software Engineer"]}
            title={headerTitle}
            titleBelow={["Web", "Mobile", "Connected TV"]}
          />
          {children}
        </div>
      </Cell>
      <Cell className={css.sideBar} />
    </Row>
  );
};

const Home = () => {
  return (
    <>
      <Summary />
      <Divider size="tall">Professional Experience</Divider>
      <Portfolio>{professionalItems}</Portfolio>
      <Divider size="tall">Personal Projects</Divider>
      <Portfolio>{personalItems}</Portfolio>
    </>
  );
};

const getPages = () => {
  return (
    <Switch>
      {items.map(({ key, link }: any, index: number) => {
        const View = getView(index);
        return (
          <Route key={key} path={`/${link}`}>
            {View}
          </Route>
        );
      })}
      <Route path="/">{Home}</Route>
    </Switch>
  );
};

const RouteFade = ({ children }: any) => {
  const location = useLocation();
  return (
    <div key={location.pathname} className={css.pageFade}>
      {children}
    </div>
  );
};

class ScrollToTopBase extends React.Component {
  componentDidUpdate(prevProps: any) {
    // @ts-ignore
    if (this.props.location !== prevProps.location) {
      window.scrollTo(0, 0);
    }
  }

  render() {
    // @ts-ignore
    return this.props.children;
  }
}
// @ts-ignore
const ScrollToTop = withRouter(ScrollToTopBase);

const AppBase = () => {
  return (
    <Router>
      <ScrollToTop>
        <Page>
          <RouteFade>{getPages()}</RouteFade>
        </Page>
      </ScrollToTop>
    </Router>
  );
};

const App = AppBase;

export default App;
