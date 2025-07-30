import { BrowserRouter, Routes, Route } from 'react-router-dom';
import routes, { type AppRoute } from './routes';
import { ToastContainer } from 'react-toastify';


export default function AppRouter() {
  const renderRoutes = (routes: AppRoute[]) =>
    routes.map(({ path, Component, children, index }, idx) =>
      index ? (
        <Route key={path || `index-${idx}`} index element={<Component />} />
      ) : (
        <Route key={path || `route-${idx}`} path={path} element={<Component />}>
          {children && renderRoutes(children)}
        </Route>
      )
    );

  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>{renderRoutes(routes)}</Routes>
    </BrowserRouter>
  );
}
