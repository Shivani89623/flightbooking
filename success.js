
    let bookingId = sessionStorage.getItem("bookingId");

    async function fetchBooking() {
      let res = await fetch(`http://localhost:3000/bookings/${bookingId}`);
      let data = await res.json();

      document.getElementById("from").value = data.from;
      document.getElementById("to").value = data.to;
      document.getElementById("date").value = data.date;
      document.getElementById("flightClass").value = data.flightClass;
      document.getElementById("passengers").value = data.passengers;
      document.getElementById("total").value = data.total || "";

       let price = 0;
      const cls = document.getElementById("flightClass").value;
      if (cls === "economy") price = 5000;
      else if (cls === "business") price = 10000;
      else price = 20000;

      const passengers = parseInt(document.getElementById("passengers").value);
      const total = price * passengers;
      localStorage.setItem("total", total);
      document.getElementById("total").value = total;

    }

    async function updateBooking() {
      const updatedData = {
        from: document.getElementById("from").value,
        to: document.getElementById("to").value,
        date: document.getElementById("date").value,
        flightClass: document.getElementById("flightClass").value,
        passengers: document.getElementById("passengers").value,
        total: document.getElementById("total").value,

      };

      await fetch(`http://localhost:3000/bookings/${bookingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });

      alert("✅ Booking Updated!");
    }

    async function deleteBooking() {
      await fetch(`http://localhost:3000/bookings/${bookingId}`, {
        method: "DELETE",
      });
      alert("🗑️ Booking Deleted!");
      window.location.href = "book.html";
    }

    fetchBooking();
  