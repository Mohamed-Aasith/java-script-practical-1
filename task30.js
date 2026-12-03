const studentName = "Aasith";
const studentAge = 25;
const courseName = "JavaScript";
const courseFee = 20000;
let registrationStatus = "Pending";

registrationStatus = "Approved";

const discountRate = 0.1;
const discountAmount = courseFee * discountRate;
const finalCourseFee = courseFee - discountAmount;

console.log("Course registration");
console.log("Student:", studentName);
console.log("Age:", studentAge);
console.log("Course:", courseName);
console.log("Registration status:", registrationStatus);
console.log("Original course fee: Rs.", courseFee);
console.log("10% discount: Rs.", discountAmount);
console.log("Final course fee: Rs.", finalCourseFee);
