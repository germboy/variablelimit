//import {PopupBase as Popup} from '@enact/moonstone/Popup';
//import SpotlightRootDecorator from '@enact/spotlight/SpotlightRootDecorator';
//import Image from '@enact/ui/Image';
//import {FloatingLayerDecorator} from '@enact/ui/FloatingLayer';
// import { Cell, Row } from "@enact/ui/Layout";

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
import { items, Portfolio } from "../components/Portfolio";
//import Popup from './components/Popup';

import css from "./App.module.scss";

const headerTitle = [
  {
    content: "Jeremy Thomas",
    link: "/",
  },
];

//const Popup = FloatingLayerDecorator(PopupBase);

const getView = (item?: any) => {
  const titleBase = "Portfolio";
  let View, title;

  if (typeof item === "undefined") {
    title = titleBase;
    View = <Portfolio>{items}</Portfolio>;
  } else {
    title = (
      <span className={css.projectHeading}>
        <span>
          <Link to={headerTitle[0].link}>{titleBase}</Link>
          <Delimiter>&gt;</Delimiter>
          {(items[item].useSubtitle && items[item].subtitle) ||
            items[item].title}
        </span>
        <span className={css.projectYear}>{items[item].year}</span>
      </span>
    );
    View = items[item].view;
  }
  return (
    <>
      <Divider>{title}</Divider>
      {View}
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
            subTitle={["Sr. Software Engineer"]}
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

const Home = getView();

const getPages = () => {
  return (
    <Switch>
      {items.map(({ key, link, subtitle, ...rest }: any, index: number) => {
        const View = getView(index);
        //console.log('key: ', rest, link, Content);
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

const App = //FloatingLayerDecorator(
  //SpotlightRootDecorator(
  AppBase;
//)
//);

export default App;
