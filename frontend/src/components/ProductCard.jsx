const ProductCard = ({ product }) => {
  // Format tiền tệ Việt Nam
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1">
      {/* Ảnh sản phẩm với hiệu ứng zoom */}
      <div className="aspect-square w-full overflow-hidden bg-gray-100 relative">
        <img
          src={product.image || "https://via.placeholder.com/300"}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />
        {/* Badge category (Optional) */}
        {product.category && (
          <div className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-gray-900 backdrop-blur-sm shadow-sm">
            {product.category.name}
          </div>
        )}
      </div>

      {/* Thông tin */}
      <div className="flex flex-1 flex-col p-5">
        <h3
          className="mb-2 line-clamp-2 text-base font-bold text-gray-800 transition-colors group-hover:text-indigo-600"
          title={product.name}
        >
          {product.name}
        </h3>

        <div className="mt-auto pt-4 flex items-end justify-between border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">Giá bán</span>
            <span className="text-lg font-extrabold text-indigo-600">
              {formatCurrency(product.price)}
            </span>
          </div>

          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition-all hover:bg-indigo-600 hover:text-white hover:scale-110 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;