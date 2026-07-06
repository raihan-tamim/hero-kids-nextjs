import Image from "next/image";
import Link from "next/link";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { GiArmoredBoomerang } from "react-icons/gi";
import CartBtn from "../buttons/CartBtn";

const ProductCard = ({ product }) => {
    const {
        title,
        image,
        price,
        discount,
        rating = 4.8,
        reviews = 128,
        sold = 245,
        _id
    } = product;

    const discountedPrice = Math.round(price - (price * discount) / 100);

    return (
        <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border border-base-200">
            {/* Image */}
            <figure className="relative h-64 overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                />

                {discount > 0 && (
                    <span className="badge badge-error absolute top-3 left-3 text-white">
                        -{discount}%
                    </span>
                )}
            </figure>

            <div className="card-body">
                {/* Title */}
                <h2 className="card-title line-clamp-2 text-base">{title}</h2>

                {/* Rating */}
                <div className="flex items-center gap-2 text-sm">
                    <div className="flex items-center gap-1 text-warning">
                        <FaStar />
                        <span className="font-semibold text-base-content">
                            {rating}
                        </span>
                    </div>

                    <span className="text-gray-500">
                        ({reviews} Reviews)
                    </span>
                </div>

                {/* Sold */}
                <p className="text-sm text-gray-500">
                    Sold: <span className="font-semibold">{sold}</span>
                </p>

                {/* Price */}
                <div className="flex items-end gap-2">
                    <span className="text-2xl font-bold text-primary">
                        ৳{discountedPrice}
                    </span>

                    {discount > 0 && (
                        <span className="line-through text-gray-400">
                            ৳{price}
                        </span>
                    )}
                </div>

                {/* Button */}
                <CartBtn product={{...product, _id: _id.toString()}}></CartBtn>
                <div className="card-actions mt-4">  
                    <Link href={`/products/${_id}`} className="btn btn-primary w-full">
                        <GiArmoredBoomerang />
                        View details
                    </Link>
                </div>  
            </div>
        </div>
    );
};

export default ProductCard;