/*==================================
SERVICES ACCORDION
==================================*/

const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach(item => {

    const header = item.querySelector(".accordion-header");

    header.addEventListener("click", () => {

        const isActive = item.classList.contains("active");

        // Close every accordion
        accordionItems.forEach(i => {

            i.classList.remove("active");

        });

        // Open clicked accordion if it wasn't already open
        if (!isActive) {

            item.classList.add("active");

        }

    });

});