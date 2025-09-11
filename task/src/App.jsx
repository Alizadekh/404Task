import { useState } from "react";
import {
  ShoppingCart,
  User,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

// Form Fieldler
const FormField = ({
  label,
  type,
  name,
  value,
  onChange,
  error,
  icon: Icon,
  ...props
}) => {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        )}
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={`
            w-full rounded-lg border-2 transition-all duration-200 focus:outline-none
            ${Icon ? "pl-10" : "pl-4"} pr-4 py-3
            ${
              error
                ? "border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-500"
                : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
            }
            focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500
            dark:text-white placeholder-gray-400
          `}
          {...props}
        />
        {error && (
          <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-red-500" />
        )}
      </div>
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

const CartItem = ({ name, price, quantity, image }) => {
  return (
    <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
        {image || name.charAt(0)}
      </div>
      <div className="flex-1">
        <h4 className="font-medium text-gray-900 dark:text-white">{name}</h4>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Miqdar: {quantity}
        </p>
      </div>
      <div className="text-right">
        <p className="font-bold text-gray-900 dark:text-white">${price}</p>
      </div>
    </div>
  );
};

const SuccessMessage = ({ onReset }) => {
  return (
    <div className="w-screen mx-auto text-center">
      <div className="w-[90%] h-20 mx-auto mb-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
        <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Sifariş Uğurla Tamamlandı!
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Sifarişiniz qəbul edildi və tezliklə emal olunacaq. Təşəkkür edirik!
      </p>
      <button
        onClick={onReset}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
      >
        Yeni Sifariş
      </button>
    </div>
  );
};

const CheckoutForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const cartItems = [
    { id: 1, name: "Asus Zenbook 14", price: 1299, quantity: 1 },
    { id: 2, name: "Simsiz Mouse", price: 49, quantity: 2 },
    { id: 3, name: "USB-C Kabel", price: 25, quantity: 1 },
  ];

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const sanitizeInput = (value, type) => {
    let sanitized = value.trim();

    if (type === "phone") {
      sanitized = sanitized.replace(/[^\d\s+\-()]/g, "");
    } else if (type === "name") {
      sanitized = sanitized.replace(/[^a-zA-ZəıöüçğşƏIÖÜÇĞŞ\s\-']/g, "");
    }

    return sanitized;
  };

  const validateName = (name) => {
    if (!name.trim()) return "Ad boş ola bilməz";
    if (name.trim().length < 2) return "Ad ən azı 2 hərf olmalıdır";
    return "";
  };

  const validatePhone = (phone) => {
    if (!phone.trim()) return "Telefon boş ola bilməz";
    const phoneRegex = /^[\d\s+\-()]{10,}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
      return "Telefon düzgün formatda olmalıdır (minimum 10 rəqəm)";
    }
    return "";
  };

  const validateEmail = (email) => {
    if (!email.trim()) return "Email boş ola bilməz";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Email düzgün formatda olmalıdır";
    }
    return "";
  };

  const validateAddress = (address) => {
    if (!address.trim()) return "Ünvan boş ola bilməz";
    if (address.trim().length < 10) return "Ünvan daha ətraflı olmalıdır";
    return "";
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const sanitizedValue = sanitizeInput(value, name);

    setFormData((prev) => ({
      ...prev,
      [name]: sanitizedValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      name: validateName(formData.name),
      address: validateAddress(formData.address),
      phone: validatePhone(formData.phone),
      email: validateEmail(formData.email),
    };

    setErrors(newErrors);
    return Object.values(newErrors).every((error) => !error);
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("=== CHECKOUT DATA ===");
    console.log("Form Data:", formData);
    console.log("Cart Items:", cartItems);
    console.log("Total Price:", totalPrice);

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setFormData({ name: "", address: "", phone: "", email: "" });
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 p-4 flex items-center justify-center">
        <SuccessMessage onReset={resetForm} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 pt-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Checkout
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Sifarişinizi tamamlamaq üçün məlumatlarınızı daxil edin
          </p>
        </div>

        <div className="grid lg:grid-cols-8 xl:grid-cols-8 gap-8">
          <div className="lg:col-span-5 xl:col-span-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-6">
                <User className="h-6 w-6 text-blue-600" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Çatdırılma Məlumatları
                </h2>
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    label="Ad və Soyad"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    error={errors.name}
                    icon={User}
                    placeholder="Adınız və soyadınız"
                  />

                  <FormField
                    label="Telefon Nömrəsi"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    error={errors.phone}
                    icon={Phone}
                    placeholder="+994 XX XXX XX XX"
                  />
                </div>

                <FormField
                  label="Email Ünvanı"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  error={errors.email}
                  icon={Mail}
                  placeholder="sizin@email.com"
                />

                <FormField
                  label="Çatdırılma Ünvanı"
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  error={errors.address}
                  icon={MapPin}
                  placeholder="Tam ünvanınızı daxil edin"
                />

                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 shadow-lg disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Göndərilir...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5" />
                      Sifarişi Tamamla
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3 xl:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sticky top-4">
              <div className="flex items-center gap-3 mb-6">
                <ShoppingCart className="h-6 w-6 text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Səbət Xülasəsi
                </h3>
              </div>

              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <CartItem key={item.id} {...item} />
                ))}
              </div>

              <div className="border-t dark:border-gray-700 pt-4 space-y-2">
                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Alt cəmi:</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Çatdırılma:</span>
                  <span>Pulsuz</span>
                </div>
                <div className="border-t dark:border-gray-700 pt-2 flex justify-between text-xl font-bold text-gray-900 dark:text-white">
                  <span>Cəmi:</span>
                  <span>${totalPrice}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-300 text-center">
                  Pulsuz çatdırılma 24-48 saat ərzində
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
