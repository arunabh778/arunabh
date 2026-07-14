// ==========================================
// FRESHFOLD — WEBSITE INTERACTIONS
// ==========================================


// ------------------------------------------
// 1. MOBILE NAVIGATION MENU
// ------------------------------------------

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    // Close mobile menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });
    });
}


// ------------------------------------------
// 2. PREVENT PICKING A PAST DATE
// ------------------------------------------

const pickupDate = document.getElementById("pickupDate");

if (pickupDate) {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    pickupDate.min = `${year}-${month}-${day}`;
}


// ------------------------------------------
// 3. BOOKING FORM
// ------------------------------------------

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");


// Store orders in the browser
let orders = JSON.parse(localStorage.getItem("freshFoldOrders")) || {};


if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        // Prevent the page from refreshing
        event.preventDefault();


        // Get customer information
        const customerName =
            document.getElementById("name").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const address =
            document.getElementById("address").value.trim();

        const service =
            document.getElementById("service").value;

        const date =
            document.getElementById("pickupDate").value;

        const instructions =
            document.getElementById("instructions").value.trim();


        // Basic validation
        if (
            !customerName ||
            !phone ||
            !address ||
            !service ||
            !date
        ) {
            formMessage.textContent =
                "Please complete all required fields.";

            return;
        }


        // Generate a simple order ID
        const randomNumber =
            Math.floor(1000 + Math.random() * 9000);

        const orderId =
            "FF" + randomNumber;


        // Create the order
        const newOrder = {
            id: orderId,
            customerName: customerName,
            phone: phone,
            address: address,
            service: service,
            pickupDate: date,
            instructions: instructions,
            status: "Pickup Scheduled"
        };


        // Save order
        orders[orderId] = newOrder;

        localStorage.setItem(
            "freshFoldOrders",
            JSON.stringify(orders)
        );


        // Show confirmation
        formMessage.innerHTML =
            `Pickup confirmed! Your Order ID is <strong>${orderId}</strong>. ` +
            `Please save this ID to track your order.`;


        // Clear the form
        bookingForm.reset();


        // Restore minimum date after form reset
        if (pickupDate) {
            const today = new Date();

            const year = today.getFullYear();
            const month =
                String(today.getMonth() + 1).padStart(2, "0");

            const day =
                String(today.getDate()).padStart(2, "0");

            pickupDate.min =
                `${year}-${month}-${day}`;
        }
    });
}


// ------------------------------------------
// 4. ORDER TRACKING
// ------------------------------------------

const trackButton =
    document.getElementById("trackButton");

const orderIdInput =
    document.getElementById("orderId");

const trackingResult =
    document.getElementById("trackingResult");


if (
    trackButton &&
    orderIdInput &&
    trackingResult
) {

    trackButton.addEventListener("click", function () {

        const enteredOrderId =
            orderIdInput.value.trim().toUpperCase();


        // Check whether an ID was entered
        if (!enteredOrderId) {

            trackingResult.textContent =
                "Please enter your Order ID.";

            return;
        }


        // Get latest saved orders
        orders =
            JSON.parse(
                localStorage.getItem("freshFoldOrders")
            ) || {};


        const order =
            orders[enteredOrderId];


        // If order exists
        if (order) {

            trackingResult.innerHTML = `
                <strong>Order ${order.id}</strong><br>
                Customer: ${order.customerName}<br>
                Service: ${order.service}<br>
                Pickup Date: ${order.pickupDate}<br>
                Status: <strong>${order.status}</strong>
            `;

        } else {

            trackingResult.textContent =
                "Order not found. Please check your Order ID.";

        }
    });


    // Allow Enter key to track order
    orderIdInput.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {
                trackButton.click();
            }

        }
    );
}


// ------------------------------------------
// 5. SMOOTH SCROLL FOR INTERNAL LINKS
// ------------------------------------------

document
    .querySelectorAll('a[href^="#"]')
    .forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {

                const targetId =
                    this.getAttribute("href");

                const targetSection =
                    document.querySelector(targetId);


                if (targetSection) {

                    event.preventDefault();

                    targetSection.scrollIntoView({
                        behavior: "smooth"
                    });

                }
            }
        );

    });