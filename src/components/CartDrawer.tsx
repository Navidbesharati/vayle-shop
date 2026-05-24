import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/helpers";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
    totalPrice,
    cartCount,
  } = useCart();

  const navigate = useNavigate();

  const handleContinue = () => {
    if (!cartItems.length) return;
    onClose();
    navigate("/invoice");
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b p-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">سبد خرید</h2>
            <p className="mt-1 text-sm text-gray-500">{cartCount} کالا</p>
          </div>

          <button onClick={onClose} className="rounded-lg p-2 hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>

        <div className="h-[calc(100%-190px)] overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-gray-500">
              <ShoppingBag size={42} className="mb-3 text-gray-300" />
              <p className="font-medium">سبد خرید خالی است</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-gray-200 p-3"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-20 w-20 rounded-xl object-cover"
                  />

                  <div className="flex flex-1 flex-col">
                    <h3 className="line-clamp-2 text-sm font-bold text-gray-800">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      قیمت واحد: {formatCurrency(item.price)}
                    </p>

                    <p className="mt-1 text-sm font-bold text-blue-600">
                      جمع: {formatCurrency(item.price * item.quantity)}
                    </p>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        onClick={() => increaseQty(item.id)}
                        className="rounded-lg bg-gray-100 p-1.5 hover:bg-gray-200"
                      >
                        <Plus size={16} />
                      </button>

                      <span className="min-w-6 text-center text-sm font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="rounded-lg bg-gray-100 p-1.5 hover:bg-gray-200"
                      >
                        <Minus size={16} />
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="mr-auto rounded-lg bg-red-50 p-1.5 text-red-500 hover:bg-red-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 w-full border-t bg-white p-4">
          <div className="mb-2 flex items-center justify-between text-sm text-gray-500">
            <span>تعداد اقلام</span>
            <span>{cartCount}</span>
          </div>

          <div className="mb-4 flex items-center justify-between text-lg font-bold text-gray-800">
            <span>جمع کل</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={clearCart}
              className="rounded-xl border border-gray-300 py-3 text-gray-700 hover:bg-gray-50"
            >
              خالی کردن
            </button>

            <button
              onClick={handleContinue}
              disabled={!cartItems.length}
              className="rounded-xl bg-blue-600 py-3 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              ادامه خرید
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default CartDrawer;
