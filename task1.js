// Task1:
// Növbəti maaş gününü hesabla
// Şərtlər:

// Maaş hər ayın 15-i verilir.
// Əgər 15-i həftəsonuna düşərsə, əvvəlki iş günü seçilir.
function getNextPayDate() {
  const today = new Date();
  let currentMonth = today.getMonth();
  let currentYear = today.getFullYear();

  let payDate = new Date(currentYear, currentMonth, 15);

  if (today > payDate) {
    currentMonth += 1;
    payDate = new Date(currentYear, currentMonth, 15);
  }
  const dayWeek = payDate.getDay();

  if (dayWeek === 6) {
    payDate.setDate(payDate.getDate() - 1);
  } else if (dayWeek === 0) {
    payDate.setDate(payDate.getDate() - 2);
  }
  return payDate.toLocaleDateString("az-Az");
}
console.log(getNextPayDate());
