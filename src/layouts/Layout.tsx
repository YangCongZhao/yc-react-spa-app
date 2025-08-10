import React from 'react';
import Header from '@components/common/Header';
import { memo, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Loading from '@components/common/Loading';

const MainLayout = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Header />
      <main className="mx-auto px-4">
        <Outlet />
      </main>
    </Suspense>
  );
};
// MainLayout.whyDidYouRender = true;
export default memo(MainLayout);
