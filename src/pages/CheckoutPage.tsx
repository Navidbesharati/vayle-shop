import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/helpers";

const CheckoutPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    province: "",
    city: "",
    address: "",
    postalCode: "",
  });

  const shipping = cartItems.length ? 65000 : 0;
  const finalPrice = useMemo(() => totalPrice + shipping, [totalPrice, shipping]);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validate = () => {
    if (
      !form.fullName.trim() ||
      !form.phone.trim() ||
      !form.province.trim() ||
      !form.city.trim() ||
      !form.address.trim() ||
      !form.postalCode.trim()
    ) {
      alert("لطفاً همه اطلاعات الزامی را وارد کنید.");
      return false;
    }

    if (!/^09\d{9}$/.test(form.phone)) {
      alert("شماره تماس باید با 09 شروع شود و 11 رقم باشد.");
      return false;
    }

    if (!/^\d{10}$/.test(form.postalCode)) {
      alert("کد پستی باید 10 رقم باشد.");
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!cartItems.length) {
      alert("سبد خرید خالی است.");
      navigate("/");
      return;
    }

    if (!validate()) return;

    localStorage.setItem("checkoutInfo", JSON.stringify(form));
    clearCart();
    navigate("/success");
  };

  if (!cartItems.length) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-800">پرداخت</h1>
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
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-8 shadow-sm md:col-span-2"
        >
          <h1 className="mb-6 text-3xl font-extrabold text-gray-800">
            اطلاعات پرداخت و ارسال
          </h1>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              name="fullName"
              value={form.fullName}
              onChange={onChange}
              placeholder="نام و نام خانوادگی"
              className="rounded-xl border p-3 outline-none focus:border-blue-500"
            />
            <input
              name="phone"
              value={form.phone}
              onChange={onChange}
              placeholder="شماره تماس"
              className="rounded-xl border p-3 outline-none focus:border-blue-500"
            />
            <input
              name="province"
              value={form.province}
              onChange={onChange}
              placeholder="استان"
              className="rounded-xl border p-3 outline-none focus:border-blue-500"
            />
            <input
              name="city"
              value={form.city}
              onChange={onChange}
              placeholder="شهر"
              className="rounded-xl border p-3 outline-none focus:border-blue-500"
            />
          </div>

          <textarea
            name="address"
            value={form.address}
            onChange={onChange}
            placeholder="آدرس کامل محل سکونت"
            rows={5}
            className="mt-4 w-full rounded-xl border p-3 outline-none focus:border-blue-500"
          />

          <input
            name="postalCode"
            value={form.postalCode}
            onChange={onChange}
            placeholder="کد پستی"
            className="mt-4 w-full rounded-xl border p-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="mt-6 rounded-xl bg-green-600 px-6 py-3 text-white hover:bg-green-700"
          >
            ثبت نهایی و پرداخت
          </button>
        </form>

        <div className="h-fit rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-gray-800">خلاصه سفارش</h2>

          <div className="mb-3 flex justify-between text-gray-700">
            <span>جمع کالاها</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>

          <div className="mb-3 flex justify-between text-gray-700">
            <span>هزینه ارسال</span>
            <span>{formatCurrency(shipping)}</span>
          </div>

          <div className="border-t pt-4 text-lg font-bold text-gray-900">
            <div className="flex justify-between">
              <span>مبلغ نهایی</span>
              <span>{formatCurrency(finalPrice)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
