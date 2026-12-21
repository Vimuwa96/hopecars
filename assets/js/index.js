// HOPE CARS - MAIN JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    console.log("HOPE Cars website initialized.");

});



// ===================================
// HOPE CARS - VEHICLE FILTERS
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".vehicle-filter");
    const vehicleItems = document.querySelectorAll(".vehicle-item");

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            const filter = this.dataset.filter;

            // Active button
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            // Filter vehicles
            vehicleItems.forEach(item => {

                const category = item.dataset.category;

                if (filter === "all" || category === filter) {

                    item.classList.remove("hidden");

                } else {

                    item.classList.add("hidden");

                }

            });

        });

    });


    // ===================================
    // VEHICLE FAVORITES
    // ===================================

    document.querySelectorAll(".vehicle-favorite").forEach(button => {

        button.addEventListener("click", function () {

            this.classList.toggle("active");

            const icon = this.querySelector("i");

            if (this.classList.contains("active")) {

                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");

            } else {

                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");

            }

        });

    });

});



// Dynamic footer year
document.addEventListener('DOMContentLoaded', function () {
    const yearElement = document.getElementById('footerYear');

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});