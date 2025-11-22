function scrollToGallery() {
  document.getElementById("gallery").scrollIntoView({ behavior: 'smooth' });
}

function buyArt(name, amount) {
  var options = {
    key: "YOUR_RAZORPAY_KEY_ID", // replace with real key
    amount: amount * 100,
    currency: "INR",
    name: name,
    description: "Purchase Artwork",
    handler: function (response) {
      alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
    },
    theme: { color: "#e63946" }
  };
  var rzp = new Razorpay(options);
  rzp.open();
}
