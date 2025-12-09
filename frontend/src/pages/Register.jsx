import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerUser } from "../services/api.js";
import { toast } from "react-hot-toast";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await registerUser(data.name, data.email, data.password);
      const apiData = response.data;

      if (apiData.EC === 0) {
        toast.success("Đăng ký tài khoản thành công!");
      } else if (apiData.EC === 1) {
        toast.error(apiData.EM);
      } else if (apiData.EC === -1) {
        toast.error("Lỗi hệ thống, vui lòng thử lại sau.");
      }
    } catch (error) {
      console.error("Lỗi khi gọi API đăng ký:", error);
      toast.error("Không thể kết nối đến máy chủ.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-white">
      {/* Cột trái: Branding */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center bg-gradient-to-br from-purple-700 to-pink-600 p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-6">Tham gia Big Boss</h1>
          <p className="text-xl text-purple-100 font-light">Kiến tạo tương lai của bạn với nền tảng hàng đầu.</p>
        </div>
      </div>

      {/* Cột phải: Form */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Tạo Tài Khoản</h2>
            <p className="mt-2 text-sm text-gray-600">Hoàn toàn miễn phí và nhanh chóng.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            {/* Trường Họ và Tên */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Họ và Tên</label>
              <input
                type="text"
                id="name"
                {...register("name", { required: true })}
                className="w-full rounded-xl border-gray-300 px-4 py-3 text-gray-900 shadow-sm focus:border-purple-500 focus:ring-purple-500 transition-all"
                placeholder="Nguyễn Văn A"
              />
              {errors.name && <span className="text-xs text-red-600 mt-1">Vui lòng nhập Họ và Tên.</span>}
            </div>

            {/* Trường Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                id="email"
                {...register("email", {
                  required: "Vui lòng nhập Email.",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: "Email không hợp lệ.",
                  },
                })}
                className="w-full rounded-xl border-gray-300 px-4 py-3 text-gray-900 shadow-sm focus:border-purple-500 focus:ring-purple-500 transition-all"
                placeholder="email@example.com"
              />
              {errors.email && <span className="text-xs text-red-600 mt-1">{errors.email.message}</span>}
            </div>

            {/* Trường Mật khẩu */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
              <input
                type="password"
                id="password"
                {...register("password", {
                  required: "Vui lòng nhập Mật khẩu.",
                  minLength: {
                    value: 8,
                    message: "Mật khẩu phải có ít nhất 8 ký tự.",
                  },
                  pattern: {
                    value: /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*[a-z]).{8,}$/,
                    message: "Phải có: 1 hoa, 1 thường, 1 ký tự đặc biệt.",
                  },
                })}
                className="w-full rounded-xl border-gray-300 px-4 py-3 text-gray-900 shadow-sm focus:border-purple-500 focus:ring-purple-500 transition-all"
                placeholder="••••••••"
              />
              {errors.password && <span className="text-xs text-red-600 mt-1">{errors.password.message}</span>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-purple-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-500/30 transition-all hover:bg-purple-700 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? "Đang xử lý..." : "Đăng Ký"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Đã có tài khoản?{" "}
            <Link to="/login" className="font-bold text-purple-600 hover:text-purple-500">
              Đăng nhập ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;