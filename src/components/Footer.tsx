import {
    Camera,
    Send,
    MapPin,
    Phone,
    Mail,
    ChevronLeft,
} from "lucide-react";


import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="mt-16 bg-linear-to-b from-gray-900 to-black text-white">
            <div className="mx-auto max-w-7xl px-6 py-12">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <h2 className="text-2xl font-extrabold text-blue-400">وایله</h2>
                        <p className="mt-4 leading-7 text-gray-300">
                            وایله یک فروشگاه اینترنتی تخصصی در زمینه محصولات طبیعی و اصیل مانند روغن زیتون، انواع زیتون، رب انار، چای و دمنوش است. ما تلاش می‌کنیم محصولاتی سالم، باکیفیت و خوش‌طعم را با تجربه خریدی ساده و مطمئن در اختیار مشتریان قرار دهیم.
                        </p>

                        <div className="mt-6 flex items-center gap-3">
                            <a
                                href="#"
                                className="rounded-full bg-white/10 p-2 transition hover:bg-pink-500"
                            >
                                <Camera size={18} />
                            </a>
                            <a
                                href="#"
                                className="rounded-full bg-white/10 p-2 transition hover:bg-sky-500"
                            >
                                <Send size={18} />
                            </a>
                            <a
                                href="#"
                                className="rounded-full bg-white/10 p-2 transition hover:bg-cyan-500"
                            >
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold">دسترسی سریع</h3>
                        <ul className="mt-4 space-y-3 text-gray-300">
                            <li>
                                <Link to="/" className="flex items-center gap-2 hover:text-blue-400">
                                    <ChevronLeft size={16} />
                                    خانه
                                </Link>
                            </li>
                            <li>
                                <Link to="/products" className="flex items-center gap-2 hover:text-blue-400">
                                    <ChevronLeft size={16} />
                                    محصولات
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="flex items-center gap-2 hover:text-blue-400">
                                    <ChevronLeft size={16} />
                                    درباره ما
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="flex items-center gap-2 hover:text-blue-400">
                                    <ChevronLeft size={16} />
                                    تماس با ما
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold">خدمات مشتریان</h3>
                        <ul className="mt-4 space-y-3 text-gray-300">
                            <li className="hover:text-blue-400">پیگیری سفارش</li>
                            <li className="hover:text-blue-400">شیوه‌های ارسال</li>
                            <li className="hover:text-blue-400">سوالات متداول</li>
                            <li className="hover:text-blue-400">شرایط بازگشت کالا</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold">ارتباط با ما</h3>

                        <div className="mt-4 space-y-4 text-gray-300">
                            <div className="flex items-start gap-3">
                                <MapPin size={18} className="mt-1 text-blue-400" />
                                <span>استان گیلان،شهرستان رودبار،خلیل آباد, روبروی بانک ملی</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Phone size={18} className="text-blue-400" />
                                <span>021-12345678</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Mail size={18} className="text-blue-400" />
                                <span>info@vayleh.ir</span>
                            </div>
                        </div>

                        <div className="mt-6 rounded-2xl bg-white/5 p-4 backdrop-blur-sm">
                            <p className="text-sm text-gray-300">
                                برای دریافت تخفیف‌ها و خبرهای جدید عضو خبرنامه شو.
                            </p>

                            <div className="mt-4 flex gap-2">
                                <input
                                    type="email"
                                    placeholder="ایمیل شما"
                                    className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-gray-400 outline-none focus:border-blue-500"
                                />
                                <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium transition hover:bg-blue-700">
                                    ثبت
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-gray-400">
                    ©1405 وایله - تمامی حقوق محفوظ است.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
