import { Link } from "react-router-dom";

const SuccessPage = () => {
  const info = localStorage.getItem("checkoutInfo");
  const user = info ? JSON.parse(info) : null;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-3xl font-extrabold text-green-600">
          سفارش با موفقیت ثبت شد
        </h1>

        <p className="mt-4 text-gray-600">
          سفارش شما ثبت شد و به‌زودی بررسی می‌شود.
        </p>

        {user && (
          <div className="mt-8 rounded-2xl bg-gray-50 p-6 text-right">
            <h2 className="mb-4 text-xl font-bold text-gray-800">
              اطلاعات گیرنده
            </h2>
            <p className="mb-2">نام: {user.fullName}</p>
            <p className="mb-2">تماس: {user.phone}</p>
            <p className="mb-2">
              آدرس: {user.province}، {user.city}، {user.address}
            </p>
            <p>کد پستی: {user.postalCode}</p>
          </div>
        )}

        <Link
          to="/"
          className="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          بازگشت به خانه
        </Link>
      </div>
    </div>
  );
};

export default SuccessPage;
