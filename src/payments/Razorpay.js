// src/payments/razorpay.js

export function openRazorpay({ amount, doctor, onSuccess, onFailure }) {
  if (!window.Razorpay) {
    alert("Razorpay SDK not loaded");
    return;
  }

  const options = {
    key: import.meta.env.VITE_RAZORPAY_KEY || "rzp_test_123456789",
    amount: amount * 100, // INR → paise
    currency: "INR",

    name: "MedVault",
    description: `Consultation with Dr. ${doctor.fullName}`,
    image: "https://cdn-icons-png.flaticon.com/512/2966/2966327.png",

    handler: function (response) {
      onSuccess(response);
    },

    modal: {
      ondismiss: function () {
        if (onFailure) onFailure();
      },
    },

    theme: {
      color: "#0284c7",
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
}
