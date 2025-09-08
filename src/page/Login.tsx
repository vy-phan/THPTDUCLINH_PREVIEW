import { useState } from 'react';
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router-dom';


const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLoginWithGoogle = () => {
        console.log("Đăng nhập bằng Google...");
    };


    const handleEmailPasswordLogin = (e: React.FormEvent) => {
        e.preventDefault();
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* --- Phần hình ảnh bên trái --- */}
            <div className="hidden lg:block relative w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('./about.jpg')" }}>
                <div className="absolute inset-0 bg-blue-800 bg-opacity-60"></div>
                <div className="relative z-10 flex flex-col justify-center h-full p-12 text-white text-center">
                    <h2 className="text-4xl font-bold leading-tight">
                        Chào mừng trở lại với Cổng thông tin
                    </h2>
                    <p className="mt-4 text-lg text-blue-100 max-w-md mx-auto">
                        Hệ thống quản trị nội dung dành cho cán bộ, giáo viên và ban truyền thông nhà trường.
                    </p>
                </div>
            </div>

            {/* --- Phần form đăng nhập bên phải --- */}
            <div className="flex flex-1 flex-col justify-center items-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    {/* Header */}
                    <div className="text-center">
                        <img className="h-16 w-auto mx-auto" src="/logo.png" alt="Logo Trường THPT Đức Linh" />
                        <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-900">
                            Đăng nhập hệ thống
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Chào mừng trở lại! Vui lòng đăng nhập để tiếp tục.
                        </p>
                    </div>

                    <div className="mt-8">
                        {/* --- Form Đăng nhập Email/Password --- */}
                        <form onSubmit={handleEmailPasswordLogin} className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Địa chỉ email
                                </label>
                                <div className="mt-1">
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                    Mật khẩu
                                </label>
                                <div className="mt-1 relative">
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="current-password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
                                    >
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="flex w-full justify-center rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                >
                                    Đăng nhập
                                </button>
                            </div>
                        </form>

                        {/* --- Đường kẻ phân cách --- */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-gray-300" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="bg-gray-50 px-2 text-gray-500">Hoặc đăng nhập với Google</span>
                            </div>
                        </div>

                        {/* Nút Đăng nhập Google */}
                        <button
                            onClick={handleLoginWithGoogle}
                            className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-100"
                        >
                            <FcGoogle className="h-6 w-6" />
                            <span>Đăng nhập bằng Google </span>
                        </button>

                        <div>
                            <p className="mt-2 text-sm text-gray-600 text-center">
                                Chưa có tài khoản ?{' '}
                                <Link to="/dang-ky" className="font-medium text-blue-600 hover:text-blue-500">
                                    Hãy đăng kí tài khoản tại đây
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;