"use client";

import { createOrder } from "@/action/server/order";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

import React, { useMemo } from "react";
import Swal from "sweetalert2";

const Checkout = ({ formattedItems = [] }) => {
    const { data, status } = useSession();
    const router = useRouter()

    const totalItems = useMemo(
        () =>
            formattedItems.reduce(
                (sum, item) => sum + item.quantity,
                0
            ),
        [formattedItems]
    );

    const totalPrice = useMemo(
        () =>
            formattedItems.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            ),
        [formattedItems]
    );


    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const contact = e.target.contactNumber.value;
        const address = e.target.deliveryAddress.value;
        const instruction = e.target.specialInstruction.value;
        const payload = { name, email, contact, address, instruction }

        const result = await createOrder(payload)
        console.log(result)
        if (result.success) {
            Swal.fire("Success", "Order placed successfully", "success")
            router.push("/")
        } else {
            Swal.fire("Sorry", "Something is wrong", "error")
            router.push("/cart")
        }
    };

    if (status == "loading") {
        return <h2 className="text-2xl font-bold">Loading......</h2>
    }


    return (
        <div className="flex flex-col md:flex-row gap-8">
            {/* Delivery Information */}
            <div className="flex-3">
                <h2 className="text-3xl font-bold my-6">
                    Delivery Information
                </h2>

                <form
                    onSubmit={handleFormSubmit}
                    className="space-y-5 bg-white p-6 rounded-xl shadow"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="font-medium block mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                defaultValue={data?.user?.name}
                                readOnly
                                placeholder="Enter your name"
                                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary"
                                required
                            />
                        </div>

                        <div>
                            <label className="font-medium block mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                defaultValue={data?.user?.email}
                                readOnly
                                placeholder="Enter your email"
                                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="font-medium block mb-2">
                            Contact Number
                        </label>
                        <input
                            type="tel"
                            name="contactNumber"
                            placeholder="01XXXXXXXXX"
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                    </div>

                    <div>
                        <label className="font-medium block mb-2">
                            Delivery Address
                        </label>
                        <textarea
                            name="deliveryAddress"
                            rows="4"
                            placeholder="Enter your delivery address"
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                    </div>

                    <div>
                        <label className="font-medium block mb-2">
                            Special Instruction
                        </label>
                        <textarea
                            name="specialInstruction"
                            rows="3"
                            placeholder="Any special instructions..."
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
                    >
                        Checkout with cash on delivery
                    </button>
                </form>
            </div>

            {/* Order Summary */}
            <div className="flex-1">
                <div className="bg-white shadow rounded-xl p-6 sticky top-5">
                    <h2 className="text-2xl font-bold mb-5 border-b pb-3">
                        Order Summary
                    </h2>

                    <div className="space-y-4 max-h-90 overflow-y-auto">
                        {formattedItems.map((item) => (
                            <div
                                key={item._id}
                                className="flex justify-between border-b pb-3"
                            >
                                <div>
                                    <h3 className="font-medium">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        Qty: {item.quantity}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        ${item.price} each
                                    </p>
                                </div>

                                <p className="font-semibold">
                                    $
                                    {(item.price * item.quantity).toFixed(2)}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="border-t mt-5 pt-5 space-y-2">
                        <div className="flex justify-between">
                            <span>Total Items</span>
                            <span>{totalItems}</span>
                        </div>

                        <div className="flex justify-between text-lg font-bold">
                            <span>Total Price</span>
                            <span className="text-primary">
                                ${totalPrice.toFixed(2)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;