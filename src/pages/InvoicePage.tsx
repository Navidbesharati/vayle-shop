import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/helpers";

const InvoicePage = () => {
  const { cartItems, cartCount, totalPrice } = useCart();
  const navigate = useNavigate();

  const shipping = cartItems.length ? 65000 : 0;
  const finalPrice = totalPrice + shipping;

  if (!cartItems.length) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-800">فاکتور</h1>
          <p className="mt-4 text-gray-600">سبد خرید شما خالی است.</p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-5 py-3 text-white"
          >
            بازگشت به فروشگاه
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-sm">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold text-gray-800">فاکتور سفارش</h1>
          <Link to="/" className="text-sm text-blue-600 hover:underline">
            بازگشت به فروشگاه
          </Link>
        </div>

        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-2xl border border-gray-200 p-4"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-20 w-20 rounded-xl object-cover"
              />

              <div className="flex-1">
                <h2 className="font-bold text-gray-800">{item.title}</h2>
                <p className="mt-1 text-sm text-gray-500">{item.category}</p>
              </div>

              <div className="text-sm text-gray-600">تعداد: {item.quantity}</div>
              <div className="w-36 text-left font-bold text-blue-600">
                {formatCurrency(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-gray-50 p-6">
          <div className="mb-3 flex justify-between text-gray-700">
            <span>تعداد کل کالاها</span>
            <span>{cartCount}</span>
          </div>
          <div className="mb-3 flex justify-between text-gray-700">
            <span>جمع کالاها</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>
          <div className="mb-3 flex justify-between text-gray-700">
            <span>هزینه ارسال</span>
            <span>{formatCurrency(shipping)}</span>
          </div>
          <div className="flex justify-between border-t pt-4 text-lg font-bold text-gray-900">
            <span>مبلغ نهایی</span>
            <span>{formatCurrency(finalPrice)}</span>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={() => navigate("/checkout")}
            className="rounded-xl bg-green-600 px-6 py-3 text-white hover:bg-green-700"
          >
            ادامه به پرداخت
          </button>

          <Link
            to="/"
            className="rounded-xl border border-gray-300 px-6 py-3 text-gray-700 hover:bg-gray-50"
          >
            ادامه خرید
          </Link>
        </div>
      </div>
    </div>
  );
};

export default InvoicePage;
