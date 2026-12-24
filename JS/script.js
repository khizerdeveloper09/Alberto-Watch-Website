// START: Navbar close on link click
document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle), .navbar-nav .dropdown-item').forEach(function (link) {
    link.addEventListener('click', function () {
        let menu = document.querySelector('.navbar-collapse');

        if (menu && menu.classList.contains('show')) {
            let navbar = bootstrap.Collapse.getInstance(menu);
            if (navbar) {
                navbar.hide();
            }
        }
    });
});
// END: Navbar close on link click

// START: Contact form message
var form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Thank you! Your message has been sent.");
        form.reset();
    });
}
// END: Contact form message

// START: Watch popup (modal)
const watchModal = document.getElementById('watchModal');
if (watchModal) {
    watchModal.addEventListener('show.bs.modal', function (event) {
        const btn = event.relatedTarget;

        document.getElementById('watchModalLabel').textContent = btn.getAttribute('data-name');
        document.getElementById('modalName').textContent = btn.getAttribute('data-name');
        document.getElementById('modalPrice').textContent = btn.getAttribute('data-price');
        document.getElementById('modalDesc').textContent = btn.getAttribute('data-desc');
        document.getElementById('modalImg').src = btn.getAttribute('data-img');
    });
}
// END: Watch popup (modal)

// START: Visitor count
let visits = Number(localStorage.getItem("visitorcount")) || 0;
if (!sessionStorage.getItem("counted")) {
    visits++;
    localStorage.setItem("visitorcount", visits);
    sessionStorage.setItem("counted", "yes");
}
let countBox = document.getElementById("count");
if (countBox) {
    countBox.innerText = visits;
}
// END: Visitor count

// START: Bottom ticker (date and time)
function updateTime() {
    let box = document.getElementById("dateandtime");

    if (box) {
        let date = new Date();
        box.innerText = date.toLocaleDateString() + "  |  " + date.toLocaleTimeString();
    }
}

updateTime();
setInterval(updateTime, 1000);
// END: Bottom ticker (date and time)

// START: Live map (Leaflet)
if (document.getElementById('map')) {
    var status = document.getElementById('map-status');

    if (typeof L === 'undefined') {
        status.innerText = "Map library failed to load. Please check your internet connection.";
    } else {
        var map = L.map('map').setView([24.8607, 67.0011], 12);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        var marker = L.marker([24.8607, 67.0011]).addTo(map)
            .bindPopup('Alberto Watch Company, Karachi')
            .openPopup();

        if (!navigator.geolocation) {
            status.innerText = "Location is not supported by this browser.";
        } else {
            status.innerText = "Waiting for location... Please click Allow.";

            navigator.geolocation.getCurrentPosition(function (position) {
                var latitude = position.coords.latitude;
                var longitude = position.coords.longitude;

                map.setView([latitude, longitude], 15);
                marker.setLatLng([latitude, longitude])
                    .setPopupContent('Your Current Location')
                    .openPopup();
                status.innerText = "Your location has been found.";
            }, function (error) {
                status.innerText = "Location not found: " + error.message;
            }, { timeout: 10000 });
        }
    }
}
// END: Live map (Leaflet)
