
    const form = document.getElementById("bookingForm");
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      const data = {
        from: document.getElementById("from").value,
        to: document.getElementById("to").value,
        date: document.getElementById("date").value,
        flightClass: document.getElementById("flightClass").value,
        passengers: document.getElementById("passengers").value,
      };

      // Save booking in JSON server
      const res = await fetch("http://localhost:3000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      // Store ID in sessionStorage for next page
      sessionStorage.setItem("bookingId", result.id);
      window.location.href = "success.html";
    });