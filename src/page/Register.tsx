import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
    const [displayName, setDisplayName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleRegisterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* --- Phần hình ảnh bên trái --- */}
            <div className="hidden lg:block relative w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('./about.jpg')" }}>
                <div className="absolute inset-0 bg-blue-800 bg-opacity-60"></div>
                <div className="relative z-10 flex flex-col justify-center h-full p-12 text-white text-center">
                    <h2 className="text-4xl font-bold leading-tight">
                        Tạo tài khoản
                    </h2>
                    <p className="mt-4 text-lg text-blue-100 max-w-md mx-auto">
                        Sau khi tạo tài khoản chờ quản trị viên phê duyệt và cấp quyền để có thể đăng nhập vào hệ thống.
                    </p>
                </div>
            </div>

            {/* --- Phần form đăng ký bên phải --- */}
            <div className="flex flex-1 flex-col justify-center items-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    {/* Header */}
                    <div>
                        <Link to="/">
                            <img className="h-16 w-auto mx-auto" src="/logo.png" alt="Logo Trường THPT Đức Linh" />
                        </Link>
                        <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-900 text-center">
                            Tạo tài khoản
                        </h2>
                    </div>

                    <div className="mt-8">
                        {/* --- Form Đăng ký --- */}
                        <form onSubmit={handleRegisterSubmit} className="space-y-6">
                            {/* Hiển thị lỗi nếu có */}
                            {error && <p className="text-center text-sm text-red-600 bg-red-100 p-3 rounded-md">{error}</p>}
                            
                            <div>
                                <label htmlFor="displayName" className="block text-sm font-medium text-gray-700">Họ và tên</label>
                                <input id="displayName" name="displayName" type="text" required value={displayName} onChange={(e) => setDisplayName(e.target.value)}
                                    className="mt-1 block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm" />
                            </div>
                            
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Địa chỉ email</label>
                                <input id="email" name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                                    className="mt-1 block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm" />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Mật khẩu</label>
                                <div className="mt-1 relative">
                                    <input id="password" name="password" type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm" />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700">
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                            </div>
                            
                            <div>
                                <button type="submit" disabled={loading}
                                    className="flex w-full justify-center rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed">
                                    {loading ? 'Đang xử lý...' : 'Đăng ký'}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div>
                        <p className="mt-2 text-sm text-gray-600 text-center">
                            Đã có tài khoản?{' '}
                            <Link to="/dang-nhap" className="font-medium text-blue-600 hover:text-blue-500">
                                Đăng nhập tại đây
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;