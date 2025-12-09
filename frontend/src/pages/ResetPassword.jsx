import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { resetPassword as apiResetPassword } from "../services/api";
import { toast } from "react-hot-toast";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [token, setToken] = useState(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // 1. Tự động lấy token từ URL
  useEffect(() => {
    const tokenFromUrl = searchParams.get("token");
    if (tokenFromUrl) {
      setToken(tokenFromUrl);
    } else {
      toast.error("Đường dẫn không hợp lệ. Không tìm thấy token.");
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      toast.error("Vui lòng nhập mật khẩu mới và xác nhận.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Mật khẩu xác nhận không khớp.");
      return;
    }
    if (!token) {
      toast.error("Token không hợp lệ.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiResetPassword(token, password);
      const data = response.data;

      if (data.EC === 0) {
        toast.success(data.EM);
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        toast.error(data.EM);
      }
    } catch (error) {
      console.error("Lỗi reset mật khẩu:", error);
      toast.error("Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  };

  // UI khi không có token (Lỗi)
  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Lỗi Token</h2>
          <p className="text-gray-600 mb-6">Link reset mật khẩu không tồn tại hoặc đã hết hạn.</p>
          <Link to="/forgot-password" className="inline-block px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-bold">
            Yêu cầu lại link mới
          </Link>
        </div>
      </div>
    );
  }

  // UI Chính
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5">
        <div className="bg-indigo-600 p-8 text-center">
          <h2 className="text-2xl font-bold text-white">Đặt Lại Mật Khẩu</h2>
          <p className="mt-2 text-indigo-100">Tạo mật khẩu mới cho tài khoản của bạn.</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label className="mb-1 block text-sm font-semibold text-gray-700">Mật khẩu mới</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border-gray-300 px-4 py-3 text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-gray-700">Xác nhận mật khẩu</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border-gray-300 px-4 py-3 text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="mt-4 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-indigo-700 disabled:opacity-70"
            >
              {isLoading ? "Đang cập nhật..." : "Lưu Mật Khẩu"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;