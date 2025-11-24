import React from 'react';
import ProductCard from './ProductCard';

const RecentProducts = ({recentProducts}) => {
    console.log(recentProducts);
    return (
        <div>
            <h4>Recent <span>Products</span> </h4>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    recentProducts.map(product=><ProductCard
                         key={product._id} 
                         product={product}
                    ></ProductCard>)
                }
            </div>
        </div>
    );
};

export default RecentProducts;