import Home from "../pages/Home";
import Features from "../pages/Features";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Layout from "../components/Layout";

export type AppRoute =
  | {
      path: string;
      Component: React.ComponentType<any>;
      children?: AppRoute[];
      index?: false;
    }
  | {
      index: true;
      Component: React.ComponentType<any>;
      children?: AppRoute[];
      path?: undefined;
    };

const routes: AppRoute[] = [
  {
    Component: Layout,
    path: '',
    children: [
      { path: '/', Component: Home },
      { path: '/features', Component: Features },
      { path: '/about', Component: About },
      { path: '/contact', Component: Contact },
    ]
  },
];

export default routes;