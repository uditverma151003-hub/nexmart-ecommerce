"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/lib/store/useCartStore";
import { Check, CreditCard, MapPin, Truck, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const steps = [
  { id: 1, title: "Address", icon: MapPin },
  { id: 2, title: "Shipping", icon: Truck },
  { id: 3, title: "Payment", icon: CreditCard },
];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const { items, getCartTotal, clearCart } = useCartStore();
  const router = useRouter();

  // Simulated forms state
  const [address, setAddress] = useState({ firstName: "", lastName: "", street: "", city: "", zip: "" });
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardInfo, setCardInfo] = useState({ number: "", expiry: "", cvc: "", name: "" });

  const total = getCartTotal();
  const shippingCost = shippingMethod === "express" ? 15 : shippingMethod === "next-day" ? 25 : 0;
  const grandTotal = total + shippingCost;

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Complete Order
      clearCart();
      router.push("/order-confirmation");
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (items.length === 0 && currentStep === 1) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-3xl font-bold font-heading mb-4">Your cart is empty</h2>
        <p className="text-muted mb-8">Add some items to your cart before checking out.</p>
        <Link href="/products" className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-[var(--shadow-glow)]">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12 items-start">
      {/* Left: Stepper & Forms */}
      <div className="flex-1 w-full">
        {/* Stepper */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-border -z-10" />
          {steps.map((step) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            
            return (
              <div key={step.id} className="flex flex-col items-center gap-2 bg-background px-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors duration-500 ${
                  isCompleted ? "bg-primary border-primary text-white" : 
                  isCurrent ? "border-primary text-primary shadow-[var(--shadow-glow)]" : "border-border bg-surface text-muted"
                }`}>
                  {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className={`text-sm font-medium ${isCurrent || isCompleted ? "text-foreground" : "text-muted"}`}>
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>

        {/* Form Container */}
        <div className="bg-surface border border-border rounded-3xl p-6 md:p-8 overflow-hidden relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold font-heading mb-6">Shipping Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted">First Name</label>
                    <input type="text" value={address.firstName} onChange={e => setAddress({...address, firstName: e.target.value})} className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted">Last Name</label>
                    <input type="text" value={address.lastName} onChange={e => setAddress({...address, lastName: e.target.value})} className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                  </div>
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-sm font-medium text-muted">Street Address</label>
                    <input type="text" value={address.street} onChange={e => setAddress({...address, street: e.target.value})} className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted">City</label>
                    <input type="text" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted">ZIP / Postal Code</label>
                    <input type="text" value={address.zip} onChange={e => setAddress({...address, zip: e.target.value})} className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold font-heading mb-6">Shipping Method</h3>
                <div className="flex flex-col gap-4">
                  {[
                    { id: "standard", title: "Standard Shipping", time: "3-5 Business Days", price: "Free" },
                    { id: "express", title: "Express Shipping", time: "1-2 Business Days", price: "$15.00" },
                    { id: "next-day", title: "Next Day Delivery", time: "By 12 PM Tomorrow", price: "$25.00" }
                  ].map(method => (
                    <label key={method.id} className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-colors ${shippingMethod === method.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                      <div className="flex items-center gap-4">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${shippingMethod === method.id ? "border-primary" : "border-muted"}`}>
                          {shippingMethod === method.id && <div className="w-3 h-3 rounded-full bg-primary" />}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium">{method.title}</span>
                          <span className="text-sm text-muted">{method.time}</span>
                        </div>
                      </div>
                      <span className="font-bold">{method.price}</span>
                    </label>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold font-heading mb-6">Payment Information</h3>
                
                <div className="flex gap-4 mb-8">
                  <button onClick={() => setPaymentMethod("card")} className={`flex-1 py-3 border rounded-xl font-medium transition-colors ${paymentMethod === "card" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted hover:border-primary/50"}`}>Credit Card</button>
                  <button onClick={() => setPaymentMethod("upi")} className={`flex-1 py-3 border rounded-xl font-medium transition-colors ${paymentMethod === "upi" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted hover:border-primary/50"}`}>UPI</button>
                  <button onClick={() => setPaymentMethod("cod")} className={`flex-1 py-3 border rounded-xl font-medium transition-colors ${paymentMethod === "cod" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted hover:border-primary/50"}`}>COD</button>
                </div>

                {paymentMethod === "card" && (
                  <>
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-muted">Name on Card</label>
                        <input type="text" placeholder="John Doe" value={cardInfo.name} onChange={e => setCardInfo({...cardInfo, name: e.target.value})} className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-muted">Card Number</label>
                        <div className="relative">
                          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                          <input type="text" placeholder="0000 0000 0000 0000" value={cardInfo.number} onChange={e => setCardInfo({...cardInfo, number: e.target.value})} className="w-full bg-background border border-border rounded-xl px-4 py-3 pl-12 focus:outline-none focus:border-primary font-mono" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                          <label className="text-sm font-medium text-muted">Expiry Date</label>
                          <input type="text" placeholder="MM/YY" value={cardInfo.expiry} onChange={e => setCardInfo({...cardInfo, expiry: e.target.value})} className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary font-mono" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-sm font-medium text-muted">CVC</label>
                          <input type="text" placeholder="123" value={cardInfo.cvc} onChange={e => setCardInfo({...cardInfo, cvc: e.target.value})} className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary font-mono" />
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-sm text-muted bg-surface border border-border p-3 rounded-lg">
                      <CreditCard className="w-4 h-4" /> This is a secure, encrypted payment gateway placeholder.
                    </div>
                  </>
                )}

                {paymentMethod === "upi" && (
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-muted">UPI ID / VPA</label>
                      <input type="text" placeholder="yourname@upi" className="bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                    </div>
                    <div className="mt-2 flex items-start gap-3 text-sm text-muted bg-surface border border-border p-4 rounded-xl">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" /> 
                      <p>You will receive a payment request on your UPI app. Please open the app and approve the request to complete the purchase.</p>
                    </div>
                  </div>
                )}

                {paymentMethod === "cod" && (
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4 bg-surface border border-border p-6 rounded-xl">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Truck className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">Cash on Delivery</h4>
                        <p className="text-sm text-muted mt-1">Pay with cash or card when the order is delivered to your doorstep. Extra ₹50 handling fee may apply.</p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            {currentStep > 1 ? (
              <button onClick={handlePrev} className="flex items-center gap-2 text-muted hover:text-foreground transition-colors font-medium">
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-[var(--shadow-glow)] hover:bg-primary/90 transition-colors flex items-center gap-2 ml-auto"
            >
              {currentStep === 3 ? "Complete Order" : "Continue"} <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Right: Order Summary */}
      <div className="w-full lg:w-96 flex-shrink-0 lg:sticky lg:top-32">
        <div className="bg-surface border border-border rounded-3xl p-6">
          <h3 className="text-xl font-bold font-heading mb-6">Order Summary</h3>
          
          <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar mb-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-background flex-shrink-0">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="font-medium text-sm line-clamp-1">{item.product.name}</span>
                  <span className="text-muted text-xs">Qty: {item.quantity}</span>
                  <span className="font-bold text-sm">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
          
          <hr className="border-border mb-4" />
          
          <div className="flex flex-col gap-3 text-sm mb-6">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span className="font-medium">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Shipping</span>
              <span className="font-medium">{shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Taxes (Estimated)</span>
              <span className="font-medium">${(total * 0.08).toFixed(2)}</span>
            </div>
          </div>
          
          <hr className="border-border mb-4" />
          
          <div className="flex justify-between items-end">
            <span className="font-medium">Grand Total</span>
            <span className="text-2xl font-bold font-heading text-primary">${(grandTotal + total * 0.08).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
