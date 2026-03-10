function validatePayment(amount) {
    if (amount > 0) {
        console.log("Payment successful for $" + amount);
    } else {
        console.log("Invalid payment amount");
    }
}

validatePayment(100);