
import { getSingleProduct } from "@/action/server/product";
import CartBtn from "@/components/buttons/CartBtn";
import Image from "next/image";
import { FaStar, FaShoppingCart, FaCheckCircle } from "react-icons/fa";



export async function generateMetadata({ params }) {
    const { id } = await params;

    const product = await getSingleProduct(id);

    if (!product) {
        return {
            title: "Product Not Found",
        };
    }

    return {
        title: product.name,

        description:
            product.description ||
            `Buy ${product.name} at HeroKidz.`,

        alternates: {
            canonical: `/products/${params.id}`,
        },

        openGraph: {
            title: product.name,
            description:
                product.description ||
                `Buy ${product.name} at HeroKidz.`,
            url: `https://hero-kids-blush.vercel.app/products/${params.id}`,
            siteName: "Herokidz",
            type: "website",

            images: [
                {
                    url: product.image,
                    width: 1200,
                    height: 630,
                    alt: product.name,
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            title: product.name,
            description:
                product.description ||
                `Buy ${product.name} at HeroKidz.`,
            images: [product.image],
        },
    };
}


const ProductDetails = async ({ params }) => {
    const { id } = await params;
    const product = await getSingleProduct(id)

    const {
        title,
        bangla,
        image,
        price,
        discount,
        description,
        reviews,
        sold,
        ratings,
        info,
        qna,
        sizes,
        color,
    } = product;

    const discountedPrice = Math.round(price - (price * discount) / 100);

    return (
        <section className="max-w-7xl mx-auto px-4 py-10">
            <div className="grid lg:grid-cols-2 gap-10">

                {/* Product Image */}
                <div className="bg-base-200 rounded-2xl overflow-hidden">
                    <div className="relative h-[500px]">
                        <Image
                            src={image}
                            alt={title}
                            fill
                            priority
                            className="object-contain p-8"
                        />
                    </div>
                </div>

                {/* Product Info */}
                <div className="space-y-6">

                    <div>
                        <h1 className="text-4xl font-bold">{title}</h1>
                        <p className="text-lg text-gray-500 mt-2">{bangla}</p>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-5 flex-wrap">

                        <div className="flex items-center gap-2 text-warning">
                            <FaStar />
                            <span className="font-semibold">
                                {ratings} / 5
                            </span>
                        </div>

                        <span>{reviews} Reviews</span>

                        <span>{sold} Sold</span>

                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-4">

                        <span className="text-4xl font-bold text-primary">
                            ৳{discountedPrice}
                        </span>

                        <span className="text-xl line-through text-gray-400">
                            ৳{price}
                        </span>

                        <div className="badge badge-error text-white">
                            -{discount}%
                        </div>

                    </div>

                    {/* Size */}
                    {sizes?.length > 0 && (
                        <div>
                            <h3 className="font-semibold mb-3">Available Sizes</h3>

                            <div className="flex gap-3 flex-wrap">
                                {sizes.map((size) => (
                                    <button
                                        key={size}
                                        className="btn btn-outline btn-sm"
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Colors */}
                    {color?.length > 0 && (
                        <div>
                            <h3 className="font-semibold mb-3">
                                Available Colors
                            </h3>

                            <div className="flex gap-3 flex-wrap">
                                {color.map((item) => (
                                    <button
                                        key={item}
                                        className="btn btn-outline btn-sm"
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Add To Cart */}
                    <CartBtn product={product}></CartBtn>
                </div>
            </div>

            {/* Description */}
            <div className="mt-16">

                <h2 className="text-3xl font-bold mb-5">
                    Product Description
                </h2>

                <p className="leading-8 whitespace-pre-line text-gray-600">
                    {description}
                </p>

            </div>

            {/* Features */}
            <div className="mt-16">

                <h2 className="text-3xl font-bold mb-5">
                    Key Features
                </h2>

                <div className="space-y-3">

                    {info.map((item, index) => (
                        <div
                            key={index}
                            className="flex gap-3 items-start"
                        >
                            <FaCheckCircle className="text-success mt-1" />

                            <p>{item}</p>
                        </div>
                    ))}

                </div>

            </div>

            {/* FAQ */}
            <div className="mt-16">

                <h2 className="text-3xl font-bold mb-6">
                    Frequently Asked Questions
                </h2>

                <div className="space-y-4">

                    {qna.map((item, index) => (
                        <div
                            key={index}
                            className="collapse collapse-arrow border border-base-300 bg-base-100"
                        >
                            <input type="checkbox" />

                            <div className="collapse-title font-semibold">
                                {item.question}
                            </div>

                            <div className="collapse-content text-gray-600">
                                {item.answer}
                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default ProductDetails;