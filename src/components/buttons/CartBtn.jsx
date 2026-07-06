"use client"
import { usePathname, useRouter } from 'next/navigation';
import { FaShoppingCart } from 'react-icons/fa';
import { useSession } from 'next-auth/react';
import { handleCart } from '@/action/server/cart';
import Swal from 'sweetalert2';
import { useState } from 'react';

const CartBtn = ({ product }) => {
    const router = useRouter();
    const pathName = usePathname()
    const { data: session, status } = useSession()
    const [isLoading, setIsLoading] = useState(false)

    const addToCart = async () => {
        setIsLoading(true);

        if (session) {

            const result = await handleCart(product._id)
            if (result.success) {
                Swal.fire("Added to cart", product?.title, "success")

            } else {
                Swal.fire("Sorry", "Something is wrong", "error")
            }
            setIsLoading(false)
        } else {
            return router.push(`/login?callbackUrl=${pathName}`)
            setIsLoading(false)
        }
    }
    return (
        <div>
            <button onClick={addToCart} disabled={status === "loading" || isLoading} className="btn btn-primary w-full mt-3">
                <FaShoppingCart />
                {status === "loading" ? "Checking..." : "Add To Cart"}
            </button>
        </div>
    );
};

export default CartBtn;