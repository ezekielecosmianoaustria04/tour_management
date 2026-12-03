document.addEventListener("DOMContentLoaded", () => {
const $ = id => document.getElementById(id);
    const headerSearchToggle = $("headerSearchToggle");

    const headerSearchForm = $("headerSearchForm");

    const headerSearchInput = $("home-location-search");

    const headerSearchResults = $("home-search-results");

    const mobileMenuToggle = $("mobileMenuToggle");

    const mainNavigation = $("mainNavigation");

    const customerAccountButton = $("customerAccountButton");


    /* HEADER SEARCH DESTINATIONS */

    const destinations = [

        "Puerto Princesa",
        "El Nido",
        "Coron",
        "Palawan",
        "Port Barton",
        "Balabac",
        "Baguio",
        "Zambales",
        "Manila",
        "Batangas",
        "Tagaytay",
        "Cebu",
        "Bohol",
        "Boracay",
        "Davao",
        "Siargao",
        "Vietnam",
        "Japan"

    ].map(name => ({

        name,

        page: ["Vietnam", "Japan"].includes(name)

            ? "beyond-philippines.html"

            : "local-destinations.html"

    }));


    /* ==========================================
       TOGGLE SEARCH
    ========================================== */

    function toggleHeaderSearch(open) {

        headerSearchForm.hidden = !open;

        headerSearchToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        headerSearchToggle.querySelector("i").className =

            open ? "bi bi-x-lg" : "bi bi-search";

        if (open) {

            toggleMobileMenu(false);

            headerSearchInput.focus();

            renderHeaderResults();

        } else {

            headerSearchResults.hidden = true;

        }

    }

    headerSearchToggle.addEventListener("click", () => {

        toggleHeaderSearch(headerSearchForm.hidden);

    });


    /* ==========================================
       MOBILE MENU
    ========================================== */

    function toggleMobileMenu(open) {

        mainNavigation.classList.toggle("open", open);
        mainNavigation.classList.toggle("is-open", open);

        mobileMenuToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        mobileMenuToggle.querySelector("i").className =

            open ? "bi bi-x-lg" : "bi bi-list";

        if (open) {

            toggleHeaderSearch(false);

        }

    }

    mobileMenuToggle.addEventListener("click", () => {

        toggleMobileMenu(

            !mainNavigation.classList.contains("open")

        );

    });


    /* ==========================================
       LIVE HEADER SEARCH
    ========================================== */

    function renderHeaderResults() {

        const query = headerSearchInput.value

            .trim()

            .toLowerCase();

        headerSearchResults.replaceChildren();

        if (!query) {

            headerSearchResults.hidden = true;

            return;

        }

        const matches = destinations.filter(destination =>

            destination.name.toLowerCase().includes(query)

        );

        headerSearchResults.hidden = false;

        if (!matches.length) {

            const message = document.createElement("p");

            message.textContent = "No matching destinations.";


            headerSearchResults.appendChild(message);

            return;

        }

        matches.forEach(destination => {

            const link = document.createElement("a");

            link.href = destination.page;

            link.textContent = destination.name;



            headerSearchResults.appendChild(link);

        });

    }

    headerSearchInput.addEventListener(

        "input",

        renderHeaderResults

    );

    headerSearchForm.addEventListener("submit", event => {

        event.preventDefault();

        const query = headerSearchInput.value

            .trim()

            .toLowerCase();

        if (!query) return;

        const exact = destinations.find(destination =>

            destination.name.toLowerCase() === query

        );

        const matches = destinations.filter(destination =>

            destination.name.toLowerCase().includes(query)

        );

        if (exact) {

            window.location.href = exact.page;

        } else if (matches.length === 1) {

            window.location.href = matches[0].page;

        } else {

            renderHeaderResults();

        }

    });


    /* ==========================================
       CLOSE SEARCH AND MOBILE MENU
    ========================================== */

    document.addEventListener("click", event => {

        if (!event.target.closest(".header-search-wrapper")) {

            toggleHeaderSearch(false);

        }

        if (!event.target.closest(".ppow-header")) {

            toggleMobileMenu(false);

        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            toggleHeaderSearch(false);

            toggleMobileMenu(false);

        }

    });


    /* ==========================================
       CUSTOMER ACCOUNT
    ========================================== */

    function updateCustomerAccount() {

        try {

            const loggedIn = JSON.parse(

                localStorage.getItem(
                    "ppowCustomerLoggedIn_v1"
                ) || "false"

            );

            const profile = JSON.parse(

                localStorage.getItem(
                    "ppowCustomerProfile_v1"
                ) || "null"

            );

            if (loggedIn === true) {

                customerAccountButton.href =

                    "customer-account.html";

                customerAccountButton.title =

                    profile?.fullName ||

                    profile?.name ||

                    "Customer Account";

            } else {

                customerAccountButton.href = "login.html";

                customerAccountButton.title = "Login or Sign Up";

            }

        } catch (error) {

            customerAccountButton.href = "login.html";

        }

    }

    window.addEventListener(

        "pageshow",

        updateCustomerAccount

    );

    window.addEventListener(

        "storage",

        updateCustomerAccount

    );



updateCustomerAccount();
const companies=["Palawan Seaside Hotel","Puerto Bay Resort","Wonder Garden Inn"];
const rooms=[ ["standard","Standard Room",[0,1,2]], ["valued","Valued Room",[0,1]], ["deluxe","Deluxe Room",[1,2]], ["family","Family Room",[0,2]], ["twin","Twin Room",[1]], ["suite","Suite",[0]], ["garden","Garden Room",[2]], ["premier","Premier Room",[0,1]] ];
const images={standard:["standard-room.jpg"],valued:["valued-room.jpg"],deluxe:["deluxe-room.jpg"],family:["family-room.jpg"],twin:["twin-room.jpg"],suite:["suite.jpg"],garden:["garden-room.jpg"],premier:["premier-room.jpg"]};
let selected=rooms[0];
const rate=3600;
function show(id){for(const p of ["roomPage","companyPage"]) $(p).hidden=p!==id; if(id!=="roomPage") $("hotel-selection").scrollIntoView({block:"start"});}
function card(label,photo,action){const node=$("cardTemplate").content.firstElementChild.cloneNode(true);node.querySelector("img").src=photo;node.querySelector("img").alt=label;node.querySelector(".tag").textContent=label;node.addEventListener("click",action);return node;}
companies.forEach((name,i)=>$("companyFilter").add(new Option(name,i)));
function renderRooms(){const f=$("companyFilter").value;const list=rooms.filter(r=>f==="all"||r[2].includes(Number(f)));$("roomCount").textContent=list.length+" room types available";$("roomGrid").replaceChildren(...list.map(r=>card(r[1],images[r[0]][0],()=>{selected=r;renderCompanies();})));show("roomPage");}
function renderCompanies(){ $("selectedRoom").textContent=selected[1];const f=$("companyFilter").value;$("companyGrid").replaceChildren(...selected[2].filter(i=>f==="all"||i===Number(f)).map(i=>card(companies[i],images[selected[0]][0],()=>{bookHotel(i);})));show("companyPage");}
function bookHotel(i) {
    const discount = Math.round(rate * .15);
    try {
        sessionStorage.setItem("hotelBooking", JSON.stringify({
            room: selected[1], hotel: companies[i],
            roomRate: rate, hotelAmount: rate, discount,
            total: rate - discount
        }));
        window.location.href = "hotelaccommodation.html";
    } catch (error) {
        alert("Unable to save hotel selection. Please try again.");
    }
}
$("companyFilter").addEventListener("change", renderRooms);
$("backRooms").addEventListener("click", renderRooms);
renderRooms();
    document.querySelectorAll(".company-logo img, .customer-avatar-btn img").forEach(image => {
        const fallback = () => {
            image.hidden = true;
            if (image.nextElementSibling) image.nextElementSibling.hidden = false;
        };
        image.addEventListener("error", fallback);
        if (image.complete && !image.naturalWidth) fallback();
    });
});
