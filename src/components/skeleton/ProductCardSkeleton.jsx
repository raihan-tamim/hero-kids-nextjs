const ProductCardSkeleton = () => {
    return (
        <div className="card bg-base-100 shadow border border-base-200">
            <div className="skeleton h-64 w-full rounded-t-xl"></div>

            <div className="card-body space-y-4">
                <div className="skeleton h-5 w-3/4"></div>

                <div className="flex gap-2">
                    <div className="skeleton h-4 w-16"></div>
                    <div className="skeleton h-4 w-20"></div>
                </div>

                <div className="skeleton h-4 w-24"></div>

                <div className="flex gap-3">
                    <div className="skeleton h-7 w-24"></div>
                    <div className="skeleton h-5 w-16"></div>
                </div>

                <div className="skeleton h-12 w-full rounded-lg"></div>
            </div>
        </div>
    );
};

export default ProductCardSkeleton;