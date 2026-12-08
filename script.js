/* =========================================================
   Chef Siva's Cafe - Interactive JavaScript
   Built strictly using JS & DOM concepts from Modules 6 & 7:
   let/const, functions, arrays, loops, conditionals, string
   methods, template literals, querySelector/querySelectorAll,
   classList, innerText/innerHTML, and addEventListener.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
    setupMenuFilters();
    setupMenuSearch();
    setupPrintedMenuToggle();
    setupEnquiryForm();
});

/* 1. Menu Category Filter Buttons (Menu Page) */
function setupMenuFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuBlocks = document.querySelectorAll(".menu-block");

    if (filterButtons.length === 0) {
        return;
    }

    for (let button of filterButtons) {
        button.addEventListener("click", function () {
            const selectedCategory = button.getAttribute("data-category");

            // Update active button styling
            for (let btn of filterButtons) {
                btn.classList.remove("active-filter");
            }
            button.classList.add("active-filter");

            // Show or hide menu blocks based on selected category
            for (let block of menuBlocks) {
                const blockCategory = block.getAttribute("data-category");
                if (selectedCategory === "all" || blockCategory === selectedCategory) {
                    block.classList.remove("hidden-item");
                } else {
                    block.classList.add("hidden-item");
                }
            }

            // Clear search box when switching category filter
            const searchInput = document.getElementById("menuSearchInput");
            if (searchInput) {
                searchInput.value = "";
                resetSearchRows();
            }
        });
    }
}

/* 2. Live Menu Item Search (Menu Page) */
function setupMenuSearch() {
    const searchInput = document.getElementById("menuSearchInput");
    const noResultsMsg = document.getElementById("noResultsMessage");

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener("input", function () {
        const query = searchInput.value.trim().toLowerCase();
        const menuBlocks = document.querySelectorAll(".menu-block");
        let totalMatches = 0;

        for (let block of menuBlocks) {
            const rows = block.querySelectorAll(".menu-item-row");
            let blockMatches = 0;

            for (let row of rows) {
                const itemName = row.querySelector(".item-name").innerText.toLowerCase();
                if (itemName.includes(query)) {
                    row.classList.remove("hidden-item");
                    blockMatches = blockMatches + 1;
                    totalMatches = totalMatches + 1;
                } else {
                    row.classList.add("hidden-item");
                }
            }

            if (blockMatches > 0) {
                block.classList.remove("hidden-item");
            } else {
                block.classList.add("hidden-item");
            }
        }

        if (noResultsMsg) {
            if (totalMatches === 0) {
                noResultsMsg.classList.remove("hidden-item");
            } else {
                noResultsMsg.classList.add("hidden-item");
            }
        }
    });
}

function resetSearchRows() {
    const rows = document.querySelectorAll(".menu-item-row");
    for (let row of rows) {
        row.classList.remove("hidden-item");
    }
    const noResultsMsg = document.getElementById("noResultsMessage");
    if (noResultsMsg) {
        noResultsMsg.classList.add("hidden-item");
    }
}

/* 3. Toggle Original Printed Menu Card Photos (Menu Page) */
function setupPrintedMenuToggle() {
    const toggleBtn = document.getElementById("togglePrintedMenuBtn");
    const printedMenuSection = document.getElementById("printedMenuSection");

    if (!toggleBtn || !printedMenuSection) {
        return;
    }

    toggleBtn.addEventListener("click", function () {
        printedMenuSection.classList.toggle("hidden-item");
        if (printedMenuSection.classList.contains("hidden-item")) {
            toggleBtn.innerText = "View Original Printed Menu Cards";
        } else {
            toggleBtn.innerText = "Hide Original Printed Menu Cards";
        }
    });
}

/* 4. Interactive Enquiry Form Validation & Confirmation (Contact Page) */
function setupEnquiryForm() {
    const form = document.getElementById("enquiryForm");
    const feedbackBox = document.getElementById("formFeedback");

    if (!form || !feedbackBox) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const enquiryType = document.getElementById("enquiryType").value;
        const message = document.getElementById("customerMessage").value.trim();

        // Basic client-side validation
        if (name.length < 2) {
            showFeedback(feedbackBox, "alert-danger", "Please enter your full name (at least 2 characters).");
            return;
        }

        if (phone.length < 10) {
            showFeedback(feedbackBox, "alert-danger", "Please enter a valid 10-digit phone number so we can reach you.");
            return;
        }

        if (message.length < 5) {
            showFeedback(feedbackBox, "alert-danger", "Please enter a short message or question about your enquiry.");
            return;
        }

        // Display confirmation message on the page
        const confirmationText = `Thank you, <strong>${name}</strong>! Your enquiry regarding <strong>${enquiryType}</strong> has been received. We will contact you at <strong>${phone}</strong>. For immediate help, call us at <strong>+91 95144 98895</strong> (8:00 AM - 11:00 PM).`;
        showFeedback(feedbackBox, "alert-success", confirmationText);
        form.reset();
    });
}

function showFeedback(box, alertClass, htmlMessage) {
    box.classList.remove("hidden-item", "alert-success", "alert-danger");
    box.classList.add("alert", alertClass);
    box.innerHTML = htmlMessage;
}
