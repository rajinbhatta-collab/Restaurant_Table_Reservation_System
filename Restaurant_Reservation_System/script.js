// This code runs when the booking form is submitted.
document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("bookingForm");

    if (form) {
        var dateInput = document.getElementById("bookingDate");
        var restaurantInput = document.getElementById("restaurant");
        var selectedRestaurant = new URLSearchParams(window.location.search).get("restaurant");
        if (selectedRestaurant && restaurantInput) {
            restaurantInput.value = selectedRestaurant;
        }
        var today = new Date().toISOString().split("T")[0];
        dateInput.min = today;

        showBookings();

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var booking = {
                name: document.getElementById("fullName").value,
                email: document.getElementById("email").value,
                phone: document.getElementById("phone").value,
                restaurant: restaurantInput.value,
                date: dateInput.value,
                time: document.getElementById("bookingTime").value,
                people: document.getElementById("people").value,
                requests: document.getElementById("requests").value
            };

            var bookings = JSON.parse(localStorage.getItem("tablelyBookings")) || [];
            bookings.push(booking);
            localStorage.setItem("tablelyBookings", JSON.stringify(bookings));

            document.getElementById("message").textContent =
                "Your table has been booked successfully!";
            form.reset();
            showBookings();
        });
    }
});

// Display the bookings saved in this browser.
function showBookings() {
    var bookingList = document.getElementById("bookingList");

    if (bookingList) {
        var bookings = JSON.parse(localStorage.getItem("tablelyBookings")) || [];

        if (bookings.length === 0) {
            bookingList.textContent = "You have no bookings yet.";
        } else {
            bookingList.innerHTML = "";

            for (var i = 0; i < bookings.length; i++) {
                var item = document.createElement("div");
                item.className = "booking-item";
                item.textContent = bookings[i].name + " - " +
                    (bookings[i].restaurant || "Restaurant not selected") + " - " +
                    bookings[i].date + " at " + bookings[i].time +
                    " - " + bookings[i].people + " people";
                bookingList.appendChild(item);
            }
        }
    }
}
