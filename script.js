document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("paymentForm");

  // Save form data
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const roll = document.getElementById("roll").value;
      const room = document.getElementById("room").value;
      const block = document.getElementById("block").value;
      const amount = document.getElementById("amount").value;
      const date = document.getElementById("date").value;
      const mode = document.getElementById("mode").value;
      const status = document.getElementById("status").value;

      const student = { name, roll, room, block, amount, date, mode, status };

      let data = JSON.parse(localStorage.getItem("students")) || [];
      data.push(student);
      localStorage.setItem("students", JSON.stringify(data));

      alert("Payment record added successfully!");
      form.reset();
    });
  }

  // Load data into table
  const table = document.getElementById("recordTable");

  if (table) {
    const records = JSON.parse(localStorage.getItem("students")) || [];

    records.forEach((s) => {
      const row = table.insertRow();
      row.innerHTML = `
        <td>${s.name}</td>
        <td>${s.roll}</td>
        <td>${s.room}</td>
        <td>${s.block}</td>
        <td>₹${s.amount}</td>
        <td>${s.date}</td>
        <td>${s.mode}</td>
        <td>${s.status}</td>
      `;
    });
  }
});
