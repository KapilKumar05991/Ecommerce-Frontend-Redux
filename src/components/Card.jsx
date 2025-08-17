import React from "react";

const Card = ({product}) => {
  return (
    <div
      className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
    >
      <div className="aspect-square relative">
        <img
          src={product.image}
          alt={product.title}
          className="object-cover w-full h-full"
        />
      </div>
      <div className="p-4 ">
        <h3 className="font-semibold h-18 overflow-hidden">{product.title}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="font-semibold">${product.price.toFixed(2)}</span>
          <span className="text-sm">★ {product.rating.rate}</span>
        </div>
      </div>
    </div>
  );
};

export default Card;
