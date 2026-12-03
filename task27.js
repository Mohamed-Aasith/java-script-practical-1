const productName = "Phone";
const productPrice = 5000;
const quantity = 3;
const discountPercent = 10;

const subtotal = productPrice * quantity;
const discountAmount = subtotal * (discountPercent / 100);
const finalTotal = subtotal - discountAmount;

console.log("Product:", productName);
console.log("Price per item: Rs.", productPrice);
console.log("Quantity:", quantity);
console.log("Subtotal: Rs.", subtotal);
console.log("Discount: Rs.", discountAmount);
console.log("Final total: Rs.", finalTotal);
