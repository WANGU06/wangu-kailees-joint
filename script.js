document.addEventListener("DOMContentLoaded", () => {
    updateCurrentYear();
    setupMobileNavigation();
    setupMenuFilters();
    setupGalleryLightbox();
    setupFeedbackForm();
    setupFaqToggles();
});

function updateCurrentYear() {
    const yearElements = document.querySelectorAll("[data-current-year]");
    const currentYear = new Date().getFullYear();

    yearElements.forEach((element) => {
        element.textContent = String(currentYear);
    });
}

function setupMobileNavigation() {
    const toggleButton = document.querySelector(".nav-toggle");
    const navigation = document.querySelector("#site-nav");

    if (!toggleButton || !navigation) {
        return;
    }

    toggleButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("is-open");
        toggleButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("is-open");
            toggleButton.setAttribute("aria-expanded", "false");
        });
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            navigation.classList.remove("is-open");
            toggleButton.setAttribute("aria-expanded", "false");
        }
    });
}

function setupMenuFilters() {
    const filterButtons = document.querySelectorAll("[data-menu-filter]");
    const menuCards = document.querySelectorAll("[data-menu-group]");

    if (!filterButtons.length || !menuCards.length) {
        return;
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedFilter = button.dataset.menuFilter;

            filterButtons.forEach((item) => {
                const isActive = item === button;
                item.classList.toggle("is-active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });

            menuCards.forEach((card) => {
                const cardGroup = card.dataset.menuGroup;
                const showCard = selectedFilter === "all" || cardGroup === selectedFilter;
                card.hidden = !showCard;
            });
        });
    });
}

function setupGalleryLightbox() {
    const triggers = document.querySelectorAll(".gallery-trigger");
    const lightbox = document.querySelector("#lightbox");
    const lightboxImage = document.querySelector("#lightbox-image");
    const lightboxCaption = document.querySelector("#lightbox-caption");
    const closeButton = document.querySelector("[data-lightbox-close]");

    if (!triggers.length || !lightbox || !lightboxImage || !lightboxCaption || !closeButton) {
        return;
    }

    const openLightbox = (trigger) => {
        lightboxImage.src = trigger.dataset.lightboxImage || "";
        lightboxImage.alt = trigger.dataset.lightboxAlt || "";
        lightboxCaption.textContent = trigger.dataset.lightboxCaption || "";
        lightbox.hidden = false;
        closeButton.focus();
    };

    const closeLightbox = () => {
        lightbox.hidden = true;
        lightboxImage.src = "";
        lightboxImage.alt = "";
        lightboxCaption.textContent = "";
    };

    triggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            openLightbox(trigger);
        });
    });

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !lightbox.hidden) {
            closeLightbox();
        }
    });
}

function setupFeedbackForm() {
    const form = document.querySelector("#feedback-form");
    const successMessage = document.querySelector("#feedback-success");
    let keepSuccessVisible = false;

    if (!form || !successMessage) {
        return;
    }

    const phoneField = form.querySelector("#phone");

    const clearFieldState = (field) => {
        const wrapper = field.closest(".form-field");
        const errorBox = wrapper ? wrapper.querySelector(".field-error") : null;

        field.removeAttribute("aria-invalid");

        if (errorBox) {
            errorBox.textContent = "";
        }
    };

    const markInvalidField = (field) => {
        const wrapper = field.closest(".form-field");
        const errorBox = wrapper ? wrapper.querySelector(".field-error") : null;

        field.setAttribute("aria-invalid", "true");

        if (errorBox) {
            errorBox.textContent = field.validationMessage;
        }
    };

    form.querySelectorAll("input, select, textarea").forEach((field) => {
        field.addEventListener("input", () => {
            clearFieldState(field);

            if (field === phoneField) {
                field.setCustomValidity("");
            }
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        successMessage.hidden = true;

        form.querySelectorAll("input, select, textarea").forEach((field) => {
            clearFieldState(field);
        });

        if (phoneField) {
            const phonePattern = /^\+?[0-9 ]{7,15}$/;
            const phoneValue = phoneField.value.trim();

            if (!phonePattern.test(phoneValue)) {
                phoneField.setCustomValidity("Please enter a valid phone number using digits and spaces only.");
            } else {
                phoneField.setCustomValidity("");
            }
        }

        if (!form.checkValidity()) {
            form.querySelectorAll("input, select, textarea").forEach((field) => {
                if (field.willValidate && !field.checkValidity()) {
                    markInvalidField(field);
                }
            });

            form.reportValidity();
            return;
        }

        keepSuccessVisible = true;
        form.reset();
        successMessage.textContent = "Thank you. Your feedback form has been completed successfully.";
        successMessage.hidden = false;
        successMessage.focus();
    });

    form.addEventListener("reset", () => {
        window.setTimeout(() => {
            if (!keepSuccessVisible) {
                successMessage.hidden = true;
            }

            form.querySelectorAll("input, select, textarea").forEach((field) => {
                field.setCustomValidity("");
                clearFieldState(field);
            });

            keepSuccessVisible = false;
        }, 0);
    });
}

function setupFaqToggles() {
    const faqButtons = document.querySelectorAll(".faq-question");

    if (!faqButtons.length) {
        return;
    }

    faqButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const controlsId = button.getAttribute("aria-controls");
            const answer = controlsId ? document.getElementById(controlsId) : null;
            const isExpanded = button.getAttribute("aria-expanded") === "true";

            if (!answer) {
                return;
            }

            button.setAttribute("aria-expanded", String(!isExpanded));
            answer.hidden = isExpanded;
        });
    });
}
