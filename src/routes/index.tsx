import React from 'react';
import { RouteObject } from 'react-router-dom';
import PageNotFoundView from '@components/common/PageNotFoundView';
import DappTest from '@pages/DappTest';
import Home from '@pages/Home';
import Layout from '@layouts/Layout';
import { lazy } from 'react';
const Routes: RouteObject[] = [];

const mainRoutes = {
  path: '/',
  element: <Layout />,
  children: [
    {
      path: '*',
      element: <PageNotFoundView />,
    },
    {
      path: '/dapp',
      element: <DappTest />,
    },
    {
      path: '/',
      element: <Home />,
    },
    {
      path: '404',
      element: <PageNotFoundView />,
    },
  ],
};
const Test = lazy(() => import('@components/common/Test'));
const DemoRoutes = {
  path: 'yideng',
  element: <Layout />,
  children: [{ path: 'test', element: <Test /> }],
};

Routes.push(mainRoutes, DemoRoutes);
export default Routes;
