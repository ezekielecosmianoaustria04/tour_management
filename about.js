<<<<<<< HEAD
"use strict";

=======
>>>>>>> 17464f7 (Updated Tour Management System)
document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);


    /* ==========================================
       HEADER ELEMENTS
    ========================================== */

<<<<<<< HEAD
    const header = document.querySelector(".ppow-header");

    const searchForm = $("headerSearchForm");

    const searchToggle = $("headerSearchToggle");

    const searchInput = $("home-location-search");

    const searchResults = $("home-search-results");

    const mobileMenu = $("mobileMenuToggle");

    const navigation = $("mainNavigation");
=======
    const header =
        document.querySelector(".ppow-header");

    const searchForm =
        $("headerSearchForm");

    const searchToggle =
        $("headerSearchToggle");

    const searchInput =
        $("home-location-search");

    const searchResults =
        $("home-search-results");

    const mobileMenu =
        $("mobileMenuToggle");

    const navigation =
        $("mainNavigation");
>>>>>>> 17464f7 (Updated Tour Management System)

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ==========================================
       SEARCHABLE DESTINATIONS
    ========================================== */

    const destinations = [

<<<<<<< HEAD
        {
            name: "Puerto Princesa",
            page: "local-destinations.html"
        },

        {
            name: "El Nido",
            page: "local-destinations.html"
        },

        {
            name: "Coron",
            page: "local-destinations.html"
        },

        {
            name: "Palawan",
            page: "local-destinations.html"
        },

        {
            name: "Port Barton",
            page: "local-destinations.html"
        },

        {
            name: "Balabac",
            page: "local-destinations.html"
        },

        {
            name: "Baguio",
            page: "local-destinations.html"
        },

        {
            name: "Zambales",
            page: "local-destinations.html"
        },

        {
            name: "Ilocos",
            page: "local-destinations.html"
        },

        {
            name: "Cebu",
            page: "local-destinations.html"
        },

        {
            name: "Bohol",
            page: "local-destinations.html"
        },

        {
            name: "Boracay",
            page: "local-destinations.html"
        },

        {
            name: "Davao",
            page: "local-destinations.html"
        },

        {
            name: "Siargao",
            page: "local-destinations.html"
        },

        {
            name: "Vietnam",
            page: "beyond-philippines.html"
        },

        {
            name: "Japan",
            page: "beyond-philippines.html"
        }
=======
        { name: "Puerto Princesa", page: "local-destinations.html" },

        { name: "El Nido", page: "local-destinations.html" },

        { name: "Coron", page: "local-destinations.html" },

        { name: "Palawan", page: "local-destinations.html" },

        { name: "Port Barton", page: "local-destinations.html" },

        { name: "Balabac", page: "local-destinations.html" },

        { name: "Baguio", page: "local-destinations.html" },

        { name: "Zambales", page: "local-destinations.html" },

        { name: "Ilocos", page: "local-destinations.html" },

        { name: "Cebu", page: "local-destinations.html" },

        { name: "Bohol", page: "local-destinations.html" },

        { name: "Boracay", page: "local-destinations.html" },

        { name: "Davao", page: "local-destinations.html" },

        { name: "Siargao", page: "local-destinations.html" },

        { name: "Vietnam", page: "beyond-philippines.html" },

        { name: "Japan", page: "beyond-philippines.html" }
>>>>>>> 17464f7 (Updated Tour Management System)

    ];


    /* ==========================================
       NORMALIZE SEARCH TEXT
    ========================================== */

    function normalize(value) {

        return String(value || "")
<<<<<<< HEAD
            .trim()
            .toLowerCase()
=======

            .trim()

            .toLowerCase()

>>>>>>> 17464f7 (Updated Tour Management System)
            .replace(/[\s-]+/g, "");

    }


    /* ==========================================
       OPEN AND CLOSE HEADER SEARCH
    ========================================== */

    function setSearch(open) {

        if (!searchForm || !searchToggle) return;

        searchForm.hidden = !open;

        searchToggle.setAttribute(
<<<<<<< HEAD
            "aria-expanded",
            String(open)
        );

        searchToggle.setAttribute(
            "aria-label",
            open ? "Close search" : "Search destinations"
        );

        const icon = searchToggle.querySelector("i");
=======

            "aria-expanded",

            String(open)

        );

        searchToggle.setAttribute(

            "aria-label",

            open ? "Close search" : "Search destinations"

        );

        const icon =
            searchToggle.querySelector("i");
>>>>>>> 17464f7 (Updated Tour Management System)

        if (icon) {

            icon.className = open
<<<<<<< HEAD
                ? "bi bi-x-lg"
=======

                ? "bi bi-x-lg"

>>>>>>> 17464f7 (Updated Tour Management System)
                : "bi bi-search";

        }

        if (open) {

            setMenu(false);

            searchInput?.focus();

            renderSearchResults();

        } else if (searchResults) {

            searchResults.style.display = "none";

        }

    }


    /* ==========================================
       MOBILE NAVIGATION
    ========================================== */

    function setMenu(open) {

        if (!navigation || !mobileMenu) return;

        navigation.classList.toggle(
<<<<<<< HEAD
            "open",
            open
        );

        mobileMenu.setAttribute(
            "aria-expanded",
            String(open)
        );

        const icon = mobileMenu.querySelector("i");
=======

            "open",

            open

        );

        mobileMenu.setAttribute(

            "aria-expanded",

            String(open)

        );

        const icon =
            mobileMenu.querySelector("i");
>>>>>>> 17464f7 (Updated Tour Management System)

        if (icon) {

            icon.className = open
<<<<<<< HEAD
                ? "bi bi-x-lg"
=======

                ? "bi bi-x-lg"

>>>>>>> 17464f7 (Updated Tour Management System)
                : "bi bi-list";

        }

        if (open) {

            setSearch(false);

        }

    }


    /* ==========================================
       LIVE SEARCH RESULTS
    ========================================== */

    function renderSearchResults() {

        if (!searchInput || !searchResults) return;

<<<<<<< HEAD
        const query = normalize(searchInput.value);
=======
        const query =
            normalize(searchInput.value);
>>>>>>> 17464f7 (Updated Tour Management System)

        searchResults.replaceChildren();

        searchResults.style.display =
<<<<<<< HEAD
=======

>>>>>>> 17464f7 (Updated Tour Management System)
            query ? "flex" : "none";

        if (!query) return;

<<<<<<< HEAD
        const matches = destinations.filter(destination =>

            normalize(destination.name).includes(query)

        );

        if (!matches.length) {

            const message = document.createElement("p");
=======
        const matches =
            destinations.filter(destination =>

                normalize(destination.name).includes(query)

            );

        if (!matches.length) {

            const message =
                document.createElement("p");
>>>>>>> 17464f7 (Updated Tour Management System)

            message.textContent =
                "No matching destinations.";

            message.style.padding = "12px";

            searchResults.append(message);

            return;

        }

        matches.forEach(destination => {

<<<<<<< HEAD
            const link = document.createElement("a");
=======
            const link =
                document.createElement("a");
>>>>>>> 17464f7 (Updated Tour Management System)

            link.href = destination.page;

            link.textContent = destination.name;

            searchResults.append(link);

        });

    }


    /* ==========================================
       HEADER SEARCH BUTTON
    ========================================== */

    searchToggle?.addEventListener("click", () => {

        if (!searchForm) return;

        setSearch(searchForm.hidden);

    });


    /* ==========================================
       LIVE SEARCH INPUT
    ========================================== */

    searchInput?.addEventListener(
<<<<<<< HEAD
        "input",
        renderSearchResults
=======

        "input",

        renderSearchResults

>>>>>>> 17464f7 (Updated Tour Management System)
    );


    /* ==========================================
       SEARCH FORM SUBMISSION
    ========================================== */

    searchForm?.addEventListener("submit", event => {

        event.preventDefault();

<<<<<<< HEAD
        const query = normalize(searchInput?.value);
=======
        const query =
            normalize(searchInput?.value);
>>>>>>> 17464f7 (Updated Tour Management System)

        if (!query) return;

        const exact = destinations.find(destination =>

            normalize(destination.name) === query

        );

        const matches = destinations.filter(destination =>

            normalize(destination.name).includes(query)

        );

        if (exact) {

            window.location.href = exact.page;

        } else if (matches.length === 1) {

            window.location.href = matches[0].page;

        } else {

            renderSearchResults();

        }

    });


    /* ==========================================
       MOBILE MENU BUTTON
    ========================================== */

    mobileMenu?.addEventListener("click", () => {

        if (!navigation) return;

        setMenu(

            !navigation.classList.contains("open")

        );

    });


    /* ==========================================
       CLOSE NAVIGATION AFTER CLICK
    ========================================== */

    navigation?.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            setMenu(false);

        });

    });


    /* ==========================================
       CLOSE SEARCH WHEN CLICKING OUTSIDE
    ========================================== */

    document.addEventListener("click", event => {

<<<<<<< HEAD
        if (!event.target.closest(".header-search-wrapper")) {
=======
        if (

            !event.target.closest(".header-search-wrapper")

        ) {
>>>>>>> 17464f7 (Updated Tour Management System)

            setSearch(false);

        }

        if (header && !header.contains(event.target)) {

            setMenu(false);

        }

    });


    /* ==========================================
       ESCAPE KEY
    ========================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            setSearch(false);

            setMenu(false);

        }

    });


    /* ==========================================
       ACTIVE NAVIGATION LINK
    ========================================== */

    function updateActiveNavigation() {

        const currentPage =

            window.location.pathname.split("/").pop()
<<<<<<< HEAD
=======

>>>>>>> 17464f7 (Updated Tour Management System)
            || "index.html";

        navigation?.querySelectorAll("a").forEach(link => {

            const linkPage = new URL(

                link.href,

                window.location.href

            ).pathname.split("/").pop();

<<<<<<< HEAD
            const active = linkPage === currentPage;

            link.classList.toggle(
                "active",
                active
=======
            const active =
                linkPage === currentPage;

            link.classList.toggle(

                "active",

                active

>>>>>>> 17464f7 (Updated Tour Management System)
            );

            if (active) {

                link.setAttribute(
<<<<<<< HEAD
                    "aria-current",
                    "page"
=======

                    "aria-current",

                    "page"

>>>>>>> 17464f7 (Updated Tour Management System)
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    /* ==========================================
       CUSTOMER ACCOUNT
    ========================================== */

    function updateCustomerAccount() {

<<<<<<< HEAD
        const account = $("customerAccountButton");
=======
        const account =
            $("customerAccountButton");
>>>>>>> 17464f7 (Updated Tour Management System)

        if (!account) return;

        try {

            const loggedIn = JSON.parse(

                localStorage.getItem(
<<<<<<< HEAD
                    "ppowCustomerLoggedIn_v1"
=======

                    "ppowCustomerLoggedIn_v1"

>>>>>>> 17464f7 (Updated Tour Management System)
                ) || "false"

            );

            const profile = JSON.parse(

                localStorage.getItem(
<<<<<<< HEAD
                    "ppowCustomerProfile_v1"
=======

                    "ppowCustomerProfile_v1"

>>>>>>> 17464f7 (Updated Tour Management System)
                ) || "null"

            );

            if (loggedIn === true) {

<<<<<<< HEAD
                account.href = "customer-account.html";
=======
                account.href =
                    "customer-account.html";
>>>>>>> 17464f7 (Updated Tour Management System)

                account.title =

                    profile?.fullName ||
<<<<<<< HEAD
                    profile?.name ||
=======

                    profile?.name ||

>>>>>>> 17464f7 (Updated Tour Management System)
                    "Customer Account";

            } else {

                account.href = "login.html";

                account.title = "Login or Sign Up";

            }

        } catch (error) {

            console.error(
<<<<<<< HEAD
                "Customer account error:",
                error
=======

                "Customer account error:",

                error

>>>>>>> 17464f7 (Updated Tour Management System)
            );

            account.href = "login.html";

        }

    }


    /* ==========================================
       DISCOVER OUR STORY BUTTON
    ========================================== */

<<<<<<< HEAD
    const storyButton = document.querySelector(
        "#about-page .hero-button"
    );

    storyButton?.addEventListener("click", event => {

        const target = $("companyStory");
=======
    const storyButton =
        document.querySelector("#about-page .hero-button");

    storyButton?.addEventListener("click", event => {

        const target =
            $("companyStory");
>>>>>>> 17464f7 (Updated Tour Management System)

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({

            behavior: reducedMotion ? "auto" : "smooth",

            block: "start"

        });

    });


    /* ==========================================
<<<<<<< HEAD
       HEADER IMAGE FALLBACK
    ========================================== */

    function initializeHeaderImages() {

        const logo = document.querySelector(
            ".company-logo img"
        );

        const logoFallback = document.querySelector(
            ".logo-fallback"
        );

        if (logo && logoFallback) {

            const showLogoFallback = () => {

                logo.hidden = true;

                logoFallback.hidden = false;

            };

            logo.addEventListener(
                "error",
                showLogoFallback
            );

            if (logo.complete && !logo.naturalWidth) {

                showLogoFallback();

            }

        }


        const avatar = document.querySelector(
            "#customerAccountButton img"
        );

        const avatarFallback = document.querySelector(
            ".customer-avatar-fallback"
        );

        if (avatar && avatarFallback) {

            const showAvatarFallback = () => {

                avatar.hidden = true;

                avatarFallback.hidden = false;

                avatarFallback.style.display = "flex";

            };

            avatar.addEventListener(
                "error",
                showAvatarFallback
            );

            if (avatar.complete && !avatar.naturalWidth) {

                showAvatarFallback();

            }

        }

    }


    /* ==========================================
=======
>>>>>>> 17464f7 (Updated Tour Management System)
       PERSONNEL IMAGE FALLBACK
    ========================================== */

    function initializeImageFallback() {

<<<<<<< HEAD
        const images = document.querySelectorAll(
            "#about-page img"
        );
=======
        const images =
            document.querySelectorAll("#about-page img");
>>>>>>> 17464f7 (Updated Tour Management System)

        images.forEach(img => {

            function handleError() {

                img.classList.add("image-missing");

                console.warn(
<<<<<<< HEAD
                    "Image not found:",
                    img.getAttribute("src")
=======

                    "Image not found:",

                    img.getAttribute("src")

>>>>>>> 17464f7 (Updated Tour Management System)
                );

            }

            img.addEventListener(

                "error",

                handleError,

                { once: true }

            );

            if (img.complete && img.naturalWidth === 0) {

                handleError();

            }

        });

    }


    /* ==========================================
<<<<<<< HEAD
       COMPANY POLICY ELEMENTS
    ========================================== */

    const policyCards = [

        ...document.querySelectorAll(
            "#about-page .policy-card"
        )

    ];


    /* ==========================================
       OPEN AND CLOSE POLICY
    ========================================== */

    function setPolicy(card, open) {

        if (!card) return;

        const toggle = card.querySelector(
            ".policy-toggle"
        );

        const content = card.querySelector(
            ".policy-content"
        );

        if (!toggle || !content) return;

        card.classList.toggle(
            "open",
            open
        );

        toggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        content.hidden = !open;

    }


    /* ==========================================
       CLOSE OTHER POLICIES
    ========================================== */

    function closeOtherPolicies(activeCard) {

        policyCards.forEach(card => {

            if (card !== activeCard) {

                setPolicy(card, false);

            }

        });

    }


    /* ==========================================
       SCROLL TO POLICY
    ========================================== */

    function scrollToPolicy(card) {

        if (!card) return;

        card.scrollIntoView({

            behavior: reducedMotion
                ? "auto"
                : "smooth",

            block: "start"

        });

    }


    /* ==========================================
       INITIALIZE POLICY BUTTONS
    ========================================== */

    function initializePolicies() {

        policyCards.forEach(card => {

            const toggle = card.querySelector(
                ".policy-toggle"
            );

            const closeButton = card.querySelector(
                "[data-close-policy]"
            );


            /* OPEN OR CLOSE POLICY CARD */

            toggle?.addEventListener("click", () => {

                const isOpen = card.classList.contains(
                    "open"
                );

                if (isOpen) {

                    setPolicy(card, false);

                } else {

                    closeOtherPolicies(card);

                    setPolicy(card, true);

                    scrollToPolicy(card);

                }

            });


            /* CLOSE POLICY BUTTON */

            closeButton?.addEventListener("click", () => {

                setPolicy(card, false);

                toggle?.focus({
                    preventScroll: true
                });

                scrollToPolicy(card);

            });

        });

    }


    /* ==========================================
       OPEN POLICY USING URL HASH

       about.html#privacy-policy

       about.html#terms-and-conditions
    ========================================== */

    function openPolicyFromHash() {

        const hash = window.location.hash;

        const allowedHashes = [

            "#privacy-policy",

            "#terms-and-conditions"

        ];

        if (!allowedHashes.includes(hash)) return;

        const id = hash.substring(1);

        const card = $(id);

        if (!card) return;

        closeOtherPolicies(card);

        setPolicy(card, true);

        requestAnimationFrame(() => {

            scrollToPolicy(card);

        });

    }


    /* ==========================================
       FOOTER POLICY LINKS
    ========================================== */

    document.querySelectorAll(
        ".footer-policy-links a"
    ).forEach(link => {

        link.addEventListener("click", event => {

            const url = new URL(
                link.href,
                window.location.href
            );

            const id = url.hash.substring(1);

            const card = $(id);

            if (!card || !policyCards.includes(card)) {

                return;

            }

            event.preventDefault();

            closeOtherPolicies(card);

            setPolicy(card, true);

            if (window.location.hash !== url.hash) {

                window.history.pushState(

                    null,

                    "",

                    url.hash

                );

            }

            scrollToPolicy(card);

        });

    });


    /* ==========================================
       DETECT URL HASH CHANGES
    ========================================== */

    window.addEventListener(

        "hashchange",

        openPolicyFromHash

    );

    window.addEventListener(

        "popstate",

        openPolicyFromHash

    );


    /* ==========================================
=======
>>>>>>> 17464f7 (Updated Tour Management System)
       SCROLL REVEAL ANIMATION
    ========================================== */

    function initializeScrollReveal() {

        if (

            reducedMotion ||

            !("IntersectionObserver" in window)

        ) {

            return;

        }

        const elements = document.querySelectorAll(

            "#about-page .company-section, " +

            "#about-page .owner-card, " +

            "#about-page .team-card, " +

            "#about-page .about-contact"

        );

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
<<<<<<< HEAD
                            "visible"
=======

                            "visible"

>>>>>>> 17464f7 (Updated Tour Management System)
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },

            {

                threshold: 0.08

            }

        );

        elements.forEach(element => {

            element.classList.add("scroll-reveal");

            observer.observe(element);

        });

    }


    /* ==========================================
       INITIALIZE PAGE
    ========================================== */

    updateActiveNavigation();

    updateCustomerAccount();

<<<<<<< HEAD
    initializeHeaderImages();

    initializeImageFallback();

    initializePolicies();

    initializeScrollReveal();

    openPolicyFromHash();

=======
    initializeImageFallback();

    initializeScrollReveal();

>>>>>>> 17464f7 (Updated Tour Management System)

    /* ==========================================
       UPDATE CUSTOMER ACCOUNT STATUS
    ========================================== */

    window.addEventListener(

        "pageshow",

        updateCustomerAccount

    );

    window.addEventListener(

        "storage",

        updateCustomerAccount

    );

});