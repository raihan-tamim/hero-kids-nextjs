"use client"
import React, { useMemo, useState } from 'react';
import CartItem from './CartItem';
import Link from 'next/link';

const ClientCart = ({ formattedItems = [] }) => {
    const [items, setItems] = useState(formattedItems);
    const totalItems = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0),
        [items])

    const totalPrice = useMemo(() => items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        [items])

    const removeItems = (id) => {
        setItems((prevItems) => prevItems.filter(item => item._id != id))
    }
    const updateQuantity = (id, quantity) => {
        setItems((prevItems) => prevItems.map(item => item._id == id ? { ...item, quantity: quantity } : item))
    }
    return (
        <div>
            <p className='font-bold py-4'>
                <span className='text-primary'>{items.length}</span> items found in the cart
            </p>
            <div className='flex flex-col md:flex-row gap-4'>
                <div className="flex-3 space-y-4 ">
                    {
                        items.map(item => <CartItem key={item._id}
                            item={item}
                            removeItems={removeItems}
                            updateQuantity={updateQuantity}
                        ></CartItem>)
                    }
                </div>
                {/* order summary */}
                <div className="flex-1">
                    <div className="bg-white  rounded-xl shadow-md p-6 sticky top-5">
                        <h2 className="text-xl font-bold mb-4 border-b pb-3">
                            Order Summary
                        </h2>

                        <div className="space-y-3 max-h-72 overflow-y-auto">
                            {items.map((item) => (
                                <div
                                    key={item._id}
                                    className="flex justify-between items-start border-b pb-3"
                                >
                                    <div>
                                        <h3 className="font-medium text-sm">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-500 text-sm">
                                            Qty: {item.quantity}
                                        </p>
                                    </div>

                                    <p className="font-semibold">
                                        ৳{(item.price * item.quantity).toFixed(2)}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-5 space-y-2 border-t pt-4">
                            <div className="flex justify-between">
                                <span>Total Products</span>
                                <span>{totalItems}</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>৳{totalPrice.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between text-lg font-bold border-t pt-3">
                                <span>Total</span>
                                <span className="text-primary">
                                    ৳{totalPrice.toFixed(2)}
                                </span>
                            </div>
                        </div>

                        <Link href={"/checkout"}
                            disabled={!items.length}
                            className="w-full btn mt-6 bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-semibold transition"
                        >
                            Confirm Order
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientCart;