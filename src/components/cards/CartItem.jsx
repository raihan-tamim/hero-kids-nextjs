"use client";

import { decreaseItemDB, deleteCartItem, increaseItemDB } from "@/action/server/cart";
import Image from "next/image";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import loading from './../../app/loading';
import { useState } from "react";

const CartItem = ({ item, removeItems, updateQuantity }) => {
    const {
        image,
        title,
        quantity,
        price,
        _id,
    } = item;
    const [loading, setLoading] = useState(false)

    const handleIncrease = async () => {
        setLoading(true)
        const result = await increaseItemDB(_id, quantity);
        if (result.success) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Item increased",
                showConfirmButton: false,
                timer: 1500
            });
            updateQuantity(_id, quantity + 1)
        }
        setLoading(false)
    };

    const handleDecrease = async () => {
        setLoading(true)
        const result = await decreaseItemDB(_id, quantity)
        if (result.success) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Item decreased",
                showConfirmButton: false,
                timer: 1500
            });
            updateQuantity(_id, quantity - 1)
        }
        setLoading(false)
    };

    const handleDelete = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, remove it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                const result = await deleteCartItem(_id)
                if (result.success) {
                    removeItems(_id)
                    Swal.fire({
                        title: "Deleted!",
                        text: "Your file has been deleted.",
                        icon: "success"
                    });
                } else {
                    Swal.fire({
                        title: "Oppss",
                        text: "Something is wrong",
                        icon: "error"
                    })
                }
            }
        });
    };

    return (
        <div className="card card-side bg-base-100 shadow-md  p-4">
            {/* Product Image */}
            <figure className="w-28 h-28 relative rounded-lg overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="112px"
                    className="object-cover"
                />
            </figure>

            {/* Product Info */}
            <div className="card-body p-0 pl-5 flex justify-between">
                <div>
                    <h2 className="card-title text-lg">{title}</h2>

                    <p className="text-xl font-bold text-primary mt-2">
                        ৳ {price}
                    </p>
                </div>

                <div className="flex items-center justify-between mt-4">
                    {/* Quantity Controls */}
                    <div className="join">
                        <button
                            onClick={handleDecrease}
                            disabled={quantity === 1 || loading}
                            className="btn btn-sm join-item btn-outline"
                        >
                            <FaMinus />
                        </button>

                        <button className="btn btn-sm join-item cursor-default">
                            {quantity}
                        </button>

                        <button
                            onClick={handleIncrease}
                            disabled={quantity === 10 || loading}
                            className="btn btn-sm join-item btn-outline"
                        >
                            <FaPlus />
                        </button>
                    </div>

                    {/* Delete Button */}
                    <button
                        onClick={handleDelete}
                        className="btn btn-error btn-outline btn-sm"
                    >
                        <FaTrash className="mr-2" />
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartItem;