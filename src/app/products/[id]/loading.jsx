const ProductDetailsSkeleton = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 py-10">

            <div className="grid lg:grid-cols-2 gap-10">

                {/* Image */}
                <div className="skeleton h-[500px] w-full rounded-2xl"></div>

                {/* Content */}
                <div className="space-y-6">

                    <div className="skeleton h-10 w-3/4"></div>

                    <div className="skeleton h-6 w-1/2"></div>

                    <div className="flex gap-4">
                        <div className="skeleton h-5 w-24"></div>
                        <div className="skeleton h-5 w-24"></div>
                        <div className="skeleton h-5 w-20"></div>
                    </div>

                    <div className="flex gap-3">
                        <div className="skeleton h-10 w-32"></div>
                        <div className="skeleton h-10 w-24"></div>
                        <div className="skeleton h-10 w-16"></div>
                    </div>

                    <div className="skeleton h-14 w-48"></div>

                </div>

            </div>

            {/* Description */}
            <div className="mt-16 space-y-4">
                <div className="skeleton h-8 w-60"></div>

                <div className="skeleton h-5 w-full"></div>
                <div className="skeleton h-5 w-full"></div>
                <div className="skeleton h-5 w-5/6"></div>
                <div className="skeleton h-5 w-4/6"></div>
            </div>

            {/* Features */}
            <div className="mt-16 space-y-4">

                <div className="skeleton h-8 w-52"></div>

                {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="skeleton h-6 w-full"></div>
                ))}

            </div>

            {/* FAQ */}
            <div className="mt-16 space-y-4">

                <div className="skeleton h-8 w-72"></div>

                {[1, 2].map((item) => (
                    <div key={item} className="skeleton h-16 w-full rounded-xl"></div>
                ))}

            </div>

        </section>
    );
};

export default ProductDetailsSkeleton;