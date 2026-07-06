import { getCart } from '@/action/server/cart';
import Checkout from '@/components/cards/Checkout';
import React from 'react';

const CheckoutPage = async () => {
    const cartItems = await getCart()
        const formattedItems = cartItems.map(item=> ({...item,_id: item._id.toString()}))
    return (
        <div>
            <h1 className="text-4xl font-bold py-4 border-l-8 border-primary pl-8">Check out page</h1>
            <Checkout formattedItems={formattedItems}></Checkout>
        </div>
    );
};

export default CheckoutPage;