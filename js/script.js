/* =========================================
   NEWSLETTER SUBSCRIPTION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const newsletterForm = document.getElementById("newsletter-form");
    const newsletterMessage = document.getElementById("newsletter-message");

    if (newsletterForm && newsletterMessage) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            newsletterMessage.textContent =
                "Thank you for joining us. This is a demo subscription.";

            newsletterForm.reset();

        });

    }

});

/* ========================================
   MOBILE NAVIGATION FUNCTIONALITY
======================================== */

const menuToggle = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector("#main-navigation");

if (menuToggle && mainNavigation) {

    function closeMenu() {
        menuToggle.classList.remove("active");
        mainNavigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", function () {

        const isOpen = mainNavigation.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    /* Close menu when a navigation link is clicked */

    mainNavigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    /* Close menu when Escape is pressed */

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" &&
            mainNavigation.classList.contains("active")) {
            closeMenu();
            menuToggle.focus();
        }
    });

    /* Reset menu when returning to desktop size */

    window.addEventListener("resize", function () {
        if (window.innerWidth > 1024) {
            closeMenu();
        }
    });
}

// ==============================
// Gallery Category Filters
// ==============================

const galleryFilters = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryFilters.forEach(button => {

    button.addEventListener("click", () => {

        galleryFilters.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        galleryItems.forEach(item => {

            if (category === "all" ||
                item.dataset.category === category) {

                item.classList.remove("hidden");

            } else {

                item.classList.add("hidden");

            }

        });

    });

});

// ==============================
// Gallery Lightbox
// ==============================

const lightbox = document.getElementById("gallery-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");

if (lightbox) {

    const closeButton = lightbox.querySelector(".lightbox-close");
    let selectedItem;

    document.querySelectorAll(".gallery-item").forEach(item => {

        item.tabIndex = 0;
        item.setAttribute("role", "button");

        function openLightbox() {

            const image = item.querySelector("img");
            const caption = item.querySelector("figcaption");

            selectedItem = item;
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
            lightboxCaption.textContent = caption.textContent;

            lightbox.hidden = false;
            document.body.style.overflow = "hidden";
            closeButton.focus();

        }

        item.addEventListener("click", openLightbox);

        item.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox();
            }
        });

    });

    function closeLightbox() {

        lightbox.hidden = true;
        document.body.style.overflow = "";

        if (selectedItem) {
            selectedItem.focus();
        }

    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", event => {

        if (!lightbox.hidden) {

            if (event.key === "Escape") {
                closeLightbox();
            }

            if (event.key === "Tab") {
                event.preventDefault();
                closeButton.focus();
            }

        }

    });

}

// Contact Form Submission

const contactForm = document.getElementById("contact-form");
const contactFeedback = document.getElementById("contact-feedback");

if (contactForm && contactFeedback) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const guestName = document.getElementById("full-name").value;

        contactFeedback.textContent =
            `Thank you, ${guestName}, for your interest in Aurelia Retreat. Your message has been completed successfully. This is a demonstration form.`;

        contactForm.reset();
    });
}

// Reservation Calculator

const reservationForm = document.getElementById("reservation-form");

if (reservationForm) {

    const checkIn = document.getElementById("check-in");
    const checkOut = document.getElementById("check-out");
    const accommodation = document.getElementById("accommodation");
    const adults = document.getElementById("adults");
    const children = document.getElementById("children");

    const rooms = {
        woodland: {
            name: "Woodland Room",
            rate: 295,
            capacity: 2
        },
        lakeside: {
            name: "Lakeside Suite",
            rate: 425,
            capacity: 2
        },
        residence: {
            name: "Aurelia Residence",
            rate: 695,
            capacity: 4
        }
    };

    function formatPrice(amount) {
        return amount.toLocaleString("en-US", {
            style: "currency",
            currency: "USD"
        });
    }

    function updateReservation() {

        const room = rooms[accommodation.value];

        const start = new Date(checkIn.value);
        const end = new Date(checkOut.value);

        let nights = 0;

        if (end > start) {
            nights = Math.round(
                (end - start) / (1000 * 60 * 60 * 24)
            );
        }

        const adultCount = Number(adults.value);
        const childCount = Number(children.value);

        const rate = room ? room.rate : 0;
        const total = nights * rate;

        document.getElementById("summary-room").textContent =
            room ? room.name : "Not selected";

        document.getElementById("summary-nights").textContent =
            nights + (nights === 1 ? " night" : " nights");

        document.getElementById("summary-guests").textContent =
            adultCount + (adultCount === 1 ? " Adult" : " Adults") +
            (childCount > 0
                ? ", " + childCount +
                  (childCount === 1 ? " Child" : " Children")
                : "");

        document.getElementById("summary-rate").textContent =
            formatPrice(rate);

        document.getElementById("summary-total").textContent =
            formatPrice(total);
    }

    reservationForm.addEventListener("input", updateReservation);
    reservationForm.addEventListener("change", updateReservation);

       // Reservation Validation

       function validateReservation() {

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const start = new Date(checkIn.value + "T00:00:00");
        const end = new Date(checkOut.value + "T00:00:00");

        const room = rooms[accommodation.value];

        const totalGuests =
            Number(adults.value) + Number(children.value);

        checkIn.setCustomValidity("");
        checkOut.setCustomValidity("");
        accommodation.setCustomValidity("");

        if (checkIn.value && start < today) {
            checkIn.setCustomValidity(
                "Please select today's date or a future date."
            );
        }

        if (checkIn.value && checkOut.value && end <= start) {
            checkOut.setCustomValidity(
                "Check-out must be after your check-in date."
            );
        }

        if (room && totalGuests > room.capacity) {
            accommodation.setCustomValidity(
                room.name + " accommodates a maximum of " +
                room.capacity + " guests."
            );
        }
    }

    reservationForm.addEventListener("input", validateReservation);
    reservationForm.addEventListener("change", validateReservation);

    reservationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        validateReservation();

        if (!reservationForm.reportValidity()) {
            return;
        }
    });

    updateReservation();
    validateReservation();
}

// Reservation Form Confirmation

const bookingForm = document.getElementById("reservation-form");
const bookingFeedback = document.getElementById("reservation-feedback");

if (bookingForm && bookingFeedback) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const firstName = document.getElementById("first-name").value;
        const lastName = document.getElementById("last-name").value;

        const arrival = document.getElementById("check-in").value;
        const departure = document.getElementById("check-out").value;

        if (!arrival || !departure || departure <= arrival) {
            bookingFeedback.textContent =
                "Please select a valid check-in and check-out date.";
            return;
        }

        const room = document.getElementById("summary-room").textContent;
        const nights = document.getElementById("summary-nights").textContent;
        const total = document.getElementById("summary-total").textContent;

        bookingFeedback.textContent =
            `Thank you, ${firstName} ${lastName}! Your reservation request for the ${room}, for ${nights}, with an estimated total of ${total}, has been completed successfully. We look forward to welcoming you to Aurelia Retreat. This is a demonstration only; no actual booking has been made.`;

    });

}

