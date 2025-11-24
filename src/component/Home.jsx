import React, { Suspense, use } from 'react';
import RecentProducts from './RecentProducts';
const recentProductsPromise = fetch('http://localhost:3000/recent-products').then(res=>res.json())

const Home = () => {
    const recentProducts = use(recentProductsPromise);
    return (
        <div>
           
          <Suspense fallback={<p>lodding....</p>}>
          <RecentProducts recentProducts={recentProducts}></RecentProducts>
          </Suspense>
        </div>
    );
};

export default Home;