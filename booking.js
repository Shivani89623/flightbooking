


document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let source = document.getElementById("source").value;
  let destination = document.getElementById("destination").value;
  let date = document.getElementById("date").value;
  let price = document.getElementById("price").value;
  let editIndex = document.getElementById("editIndex").value;

  let booking = { name, source, destination, date, price };

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  if (editIndex === "") {
    bookings.push(booking); // Create
  } else {
    bookings[editIndex] = booking; // Update
    document.getElementById("editIndex").value = "";
  }

  localStorage.setItem("bookings", JSON.stringify(bookings));
  this.reset();
  displayBookings();
});

function displayBookings() {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  let table = document.querySelector("#bookingTable tbody");
  table.innerHTML = "";

  bookings.forEach((booking, index) => {
    let row = `<tr>
      <td>${index + 1}</td>
      <td>${booking.name}</td>
      <td>${booking.source}</td>
      <td>${booking.destination}</td>
      <td>${booking.date}</td>
      <td>₹${booking.price}</td>
      <td>
        <button onclick="editBooking(${index})">Edit</button>
        <button onclick="deleteBooking(${index})">Delete</button>
      </td>
    </tr>`;
    table.innerHTML += row;
  });
}


function editBooking(index) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  let booking = bookings[index];
  document.getElementById("name").value = booking.name;
  document.getElementById("source").value = booking.source;
  document.getElementById("destination").value = booking.destination;
  document.getElementById("date").value = booking.date;
  document.getElementById("price").value = booking.price;
  document.getElementById("editIndex").value = index;
}

function deleteBooking(index) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.splice(index, 1); // Delete
  localStorage.setItem("bookings", JSON.stringify(bookings));
  displayBookings();
}

// Initial display
displayBookings();
