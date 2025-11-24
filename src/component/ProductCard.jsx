import React from 'react';
import { Link } from 'react-router';

const ProductCard = ({product}) => {
    const {image,_id,price_max,price_min,status,title} =product
    return (
       <div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body ">
    <span>{status}</span>
    <h2 className="card-title">{title}</h2>
    <p>$Price {price_min} - {price_max}</p>
    <div className="card-actions">
      <Link to ={`/cardDetails/${_id}`} className="btn btn-primary w-full">Show More Details</Link>
    </div>
  </div>
</div>
    );
};

export default ProductCard;