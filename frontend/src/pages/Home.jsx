import { useEffect, useState } from "react";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { getCategories, getProducts } from "../services/api";
import { toast } from "react-hot-toast";

const Home = () => {
  // --- Data States ---
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // --- Pagination States ---
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // --- Filter States ---
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [sortOrder, setSortOrder] = useState("createdAt-desc");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });

  const [tempSearch, setTempSearch] = useState("");

  // 1. Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategories();
        if (res.data && res.data.EC === 0) {
          setCategories(res.data.DT);
        }
      } catch (error) {
        console.error("Lỗi lấy danh mục:", error);
      }
    };
    fetchCategories();
  }, []);

  // 2. Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const params = {
          page: page,
          limit: 8,
          categoryId: selectedCategory,
          name: searchText,
          sort: sortOrder,
          minPrice: priceRange.min,
          maxPrice: priceRange.max,
        };

        const res = await getProducts(params);
        if (res.data && res.data.EC === 0) {
          setProducts(res.data.DT.products);
          setTotalPages(res.data.DT.totalPages);
        }
      } catch (error) {
        console.error("Lỗi lấy sản phẩm:", error);
        toast.error("Không tải được sản phẩm");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [page, selectedCategory, searchText, sortOrder, priceRange]);

  // --- Handlers ---
  const handleCategoryClick = (id) => {
    setSelectedCategory(id);
    setPage(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchText(tempSearch);
    setPage(1);
  };

  const handleApplyPriceFilter = () => {
    setPriceRange({ ...priceRange });
    setPage(1);
  };

  const handleClearFilter = () => {
    setSelectedCategory(null);
    setSearchText("");
    setTempSearch("");
    setSortOrder("createdAt-desc");
    setPriceRange({ min: "", max: "" });
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 pb-20">
      <Header />

      {/* Hero Banner Nhỏ */}
      <div className="bg-indigo-600 py-10 text-center text-white mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Chào mừng đến với Big Boss
        </h1>
        <p className="mt-4 text-lg text-indigo-100 max-w-2xl mx-auto">
          Khám phá những sản phẩm công nghệ và thời trang đỉnh cao nhất.
        </p>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* ================= SIDEBAR ================= */}
          <aside className="w-full flex-shrink-0 lg:w-72 space-y-8">
            {/* 1. Danh mục */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/50">
              <h2 className="mb-6 text-xl font-extrabold text-gray-900 flex items-center gap-2">
                <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
                Danh Mục
              </h2>
              <ul className="space-y-3">
                <li>
                  <button
                    onClick={() => handleCategoryClick(null)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                      selectedCategory === null
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
                    }`}
                  >
                    Tất cả sản phẩm
                    {selectedCategory === null && <span>•</span>}
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => handleCategoryClick(cat.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        selectedCategory === cat.id
                          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
                      }`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Lọc Giá */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/50">
              <h2 className="mb-4 text-lg font-bold text-gray-900">Khoảng Giá</h2>
              <div className="flex flex-col gap-3">
                <input
                  type="number"
                  placeholder="Thấp nhất (VNĐ)"
                  className="w-full rounded-xl border-gray-300 p-3 text-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Cao nhất (VNĐ)"
                  className="w-full rounded-xl border-gray-300 p-3 text-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                />
                <button
                  onClick={handleApplyPriceFilter}
                  className="mt-2 w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-all"
                >
                  Áp dụng
                </button>
              </div>
            </div>

            {/* Nút Xóa bộ lọc */}
            <button
              onClick={handleClearFilter}
              className="w-full rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-red-500 transition-all"
            >
              Xóa tất cả bộ lọc
            </button>
          </aside>

          {/* ================= MAIN CONTENT ================= */}
          <div className="flex-1">
            {/* --- TOP BAR: Search & Sort --- */}
            <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm border border-gray-100 sm:flex-row sm:items-center sm:justify-between">
              {/* Search Box */}
              <form onSubmit={handleSearch} className="relative w-full sm:max-w-md">
                <input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm..."
                  className="w-full rounded-xl border border-gray-300 py-3 pr-12 pl-4 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-all"
                  value={tempSearch}
                  onChange={(e) => setTempSearch(e.target.value)}
                />
                <button
                  type="submit"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 text-gray-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </button>
              </form>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-500 whitespace-nowrap">Sắp xếp theo:</span>
                <select
                  className="rounded-xl border border-gray-300 bg-white py-3 pr-8 pl-3 text-sm font-medium text-gray-700 focus:border-indigo-500 focus:outline-none cursor-pointer hover:border-indigo-400 transition-all"
                  value={sortOrder}
                  onChange={(e) => {
                    setSortOrder(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="createdAt-desc">Mới nhất</option>
                  <option value="createdAt-asc">Cũ nhất</option>
                  <option value="price-asc">Giá: Thấp đến Cao</option>
                  <option value="price-desc">Giá: Cao đến Thấp</option>
                  <option value="name-asc">Tên: A-Z</option>
                </select>
              </div>
            </div>

            {/* --- PRODUCTS GRID --- */}
            {isLoading ? (
              <div className="flex h-64 items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-12 text-center shadow-sm border border-gray-100">
                <div className="mb-4 rounded-full bg-gray-100 p-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <p className="text-lg font-medium text-gray-900">Không tìm thấy sản phẩm nào.</p>
                <p className="text-gray-500">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm nhé.</p>
                <button
                  onClick={handleClearFilter}
                  className="mt-6 text-indigo-600 font-bold hover:underline"
                >
                  Xóa toàn bộ lọc
                </button>
              </div>
            )}

            {/* --- PAGINATION --- */}
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center gap-3">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ← Trước
                </button>
                <span className="flex items-center rounded-lg bg-indigo-50 px-5 py-2.5 text-sm font-bold text-indigo-600">
                  {page} / {totalPages}
                </span>
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Sau →
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;