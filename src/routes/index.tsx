import { Route, Routes } from "react-router";
import routes from "./AppRoutes";
import { Suspense, type ComponentType } from "react";

interface AppRoute {
  name: string;
  path: string;
  key?: string;
  index?: boolean;
  requireAuth?: boolean;
  isLazy?: boolean;
  props?: Record<string, unknown>;
  Component: ComponentType<Record<string, unknown>>;
  routes?: AppRoute[];
}

const renderRoute = (route: AppRoute) => {
  const { requireAuth, isLazy, props } = route;

  const renderRoutes = (childRoutes: AppRoute[]) => {
    return childRoutes ? childRoutes.map(renderRoute) : null;
  };

  const Component = route.Component;

  const routeElement = requireAuth ? (
    <p>
      You need to be logged in to access this page. <br />
    </p>
  ) : (
    <Component {...props} />
  );

  const routeComponent = isLazy ? (
    <Suspense fallback={<p>Loading ...</p>}>{routeElement}</Suspense>
  ) : (
    routeElement
  );

  if (route.index) {
    return <Route index key={route.name} element={routeComponent} />;
  }

  return (
    <Route path={route.path} key={route.name} element={routeComponent}>
      {route.routes && renderRoutes(route.routes)}
    </Route>
  );
};

const Page = () => {
  return <Routes>{routes.map(renderRoute)}</Routes>;
};

export default Page;