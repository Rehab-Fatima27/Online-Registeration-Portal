const fees = {
  "Artificial Intelligence": 2000,
  "Web Development": 3000,
  "Cybersecurity": 2500
};
const workshop = document.getElementById("workshop");
const participants = document.getElementById("participants");
const feeBox = document.getElementById("fee");
const totalBox = document.getElementById("total");
const message = document.getElementById("message");
function showFee() {
  const fee = fees[workshop.value] || 0;
  feeBox.value = fee ? "Rs. " + fee : "";
  calculateTotal();
}
function calculateTotal() {
  const fee = fees[workshop.value] || 0;
  const num = Number(participants.value);
  if (fee && Number.isInteger(num) && num > 0) {
    totalBox.value = "Rs. " + (fee * num);
  } else {
    totalBox.value = "";
  }
}
workshop.addEventListener("change", showFee);
participants.addEventListener("input", calculateTotal);
document.getElementById("regForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const regno = document.getElementById("regno").value.trim();
  const email = document.getElementById("email").value.trim();
  const num = Number(participants.value);
  if (!name || !regno || !email || !workshop.value || !participants.value) {
    message.innerHTML = '<div class="alert alert-danger">Please fill all the fields.</div>';
    return;
  }
  if (!Number.isInteger(num) || num <= 0) {
    message.innerHTML = '<div class="alert alert-danger">Participants must be a positive whole number.</div>';
    return;
  }
  message.innerHTML = '<div class="alert alert-success">Thank you, ' + name +
    '! You registered for ' + workshop.value +
    '. Total fee: ' + totalBox.value + '</div>';
});
document.getElementById("resetBtn").addEventListener("click", function () {
  document.getElementById("regForm").reset();
  feeBox.value = "";
  totalBox.value = "";
  message.innerHTML = "";
});