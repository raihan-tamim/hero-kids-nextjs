import React from 'react';
import ProductCard from '../cards/ProductCard';
import { getProducts } from '@/action/server/product';

const Products = async() => {
    const products = (await getProducts()) || []
    console.log(products)
    return (
        <div>
            <h1 className="text-5xl text-center font-bold my-12">Our Products</h1>
            <div className='grid md:grid-cols-3 lg:grid-cols-4 gap-5'>
                {
                    products.map(product=> <ProductCard key={product.title} product={product}></ProductCard>)
                }
            </div>
        </div>
    );
}; 

export default Products;