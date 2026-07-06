import { getCart } from '@/action/server/cart';
import CartItem from '@/components/cards/CartItem';
import ClientCart from '@/components/cards/ClientCart';
import React from 'react';

const CartPage =async () => {
    const cartItems = await getCart()
    const formattedItems = cartItems.map(item=> ({...item,_id: item._id.toString()}))
    return (
        <div>
            {/* title */}
            <div className="">
                <h1 className="text-4xl font-bold py-4 border-l-8 border-primary pl-8">My Cart</h1>
                
            </div>
            {/* carts */}
            <ClientCart formattedItems={formattedItems}></ClientCart>
        </div>
    );
};

export default CartPage;