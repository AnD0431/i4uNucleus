/* =========================================
   1. SYSTEM CONFIGURATION
========================================= */

const systemLinks = {

    i4uLDP: "",

    i4uManage: "https://i4u-manage.vercel.app",

    i4uAdvance: "",

    i4uAPPLY: "https://jknti4uapply.moh.gov.my/i4UApplyHome.php",

    i4uDocs: "",

    i4uLand: "",

    i4uEvent: "",

    i4uHR: ""

};



/* =========================================
   2. LOGIN CONFIGURATION
========================================= */


const loginURL = "";



/* =========================================
   3. INTRO VIDEO CONFIGURATION
========================================= */


const introVideoURL = "";



/* =========================================
   4. HTML ELEMENTS
========================================= */

const navLinks = document.getElementById("navLinks");

const menuBtn = document.getElementById("menuBtn");

const searchBtn = document.getElementById("searchBtn");

const loginBtn = document.getElementById("loginBtn");

const videoBtn = document.getElementById("videoBtn");

const searchOverlay = document.getElementById("searchOverlay");

const closeSearchBtn = document.getElementById("closeSearchBtn");

const searchInput = document.getElementById("searchInput");

const searchResults = document.getElementById("searchResults");

const toast = document.getElementById("toast");

const toastMessage = document.getElementById("toastMessage");



/* =========================================
   5. MOBILE NAVIGATION
========================================= */

function toggleMenu() {

    const icon = menuBtn.querySelector("i");


    const isOpen = navLinks.classList.toggle("open");


    menuBtn.setAttribute(

        "aria-expanded",

        String(isOpen)

    );


    if (isOpen) {

        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    }

}



/* OPEN / CLOSE MOBILE MENU */

menuBtn.addEventListener("click", toggleMenu);



/* CLOSE MENU AFTER NAVIGATION */

document.querySelectorAll(".nav-links a").forEach(link => {


    link.addEventListener("click", () => {


        navLinks.classList.remove("open");


        menuBtn.setAttribute(

            "aria-expanded",

            "false"

        );


        const icon = menuBtn.querySelector("i");


        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");



        /* UPDATE ACTIVE LINK */

        document.querySelectorAll(".nav-links a").forEach(item => {

            item.classList.remove("active");

        });


        link.classList.add("active");


    });


});



/* =========================================
   6. SYSTEM CARD NAVIGATION
========================================= */



document.querySelectorAll(".system-card").forEach(card => {


    card.addEventListener("click", function(event) {


        event.preventDefault();


        const systemName = this.dataset.system;


        const targetURL = systemLinks[systemName];



        if (targetURL) {


            window.open(

                targetURL,

                "_blank",

                "noopener,noreferrer"

            );


        } else {


            showToast(

                "Pautan " +

                systemName +

                " belum ditetapkan."

            );


        }


    });


});



/* =========================================
   7. LOGIN BUTTON
========================================= */

function openLogin() {


    if (loginURL) {


        window.location.href = loginURL;


    } else {


        showToast(

            "Pautan log masuk belum ditetapkan."

        );


    }


}



/* LOGIN EVENT */

loginBtn.addEventListener("click", openLogin);



/* =========================================
   8. INTRO VIDEO
========================================= */

function playIntroVideo() {


    if (introVideoURL) {


        window.open(

            introVideoURL,

            "_blank",

            "noopener,noreferrer"

        );


    } else {


        showToast(

            "Video pengenalan belum ditetapkan."

        );


    }


}



/* VIDEO BUTTON EVENT */

videoBtn.addEventListener("click", playIntroVideo);



/* =========================================
   9. SEARCH SYSTEM DATA
========================================= */

const systemsData = [

    {

        name: "i4uLDP",

        description: "LDP Performance Dashboard",

        keywords: "program penyertaan outcome latihan dashboard analisis"

    },


    {

        name: "i4uManage",

        description: "Gerbang Punca Kuasa",

        keywords: "punca kuasa salad kursus kertas kerja pembantu maya ai"

    },


    {

        name: "i4uAdvance",

        description: "Advanced Course Dashboard",

        keywords: "kursus lanjutan permohonan enrolmen graduasi"

    },


    {

        name: "i4uAPPLY",

        description: "Sistem Pengurusan Latih Amal",

        keywords: "permohonan latihan praktikal semakan kelulusan"

    },


    {

        name: "i4uDocs",

        description: "Sistem Rekod Surat",

        keywords: "surat dokumen rekod agihan tindakan laporan"

    },


    {

        name: "i4uLand",

        description: "Sistem Rekod Tanah",

        keywords: "tanah permohonan kelulusan projek pemantauan"

    },


    {

        name: "i4uEvent",

        description: "Sistem Pendaftaran Event",

        keywords: "program event pendaftaran peserta kehadiran maklum balas"

    },


    {

        name: "i4uHR",

        description: "Rekod Perjawatan",

        keywords: "pegawai sumber manusia perjawatan pengisian analitik"

    }

];



/* =========================================
   10. OPEN SEARCH
========================================= */

function openSearch() {


    searchOverlay.classList.add("show");


    searchOverlay.setAttribute(

        "aria-hidden",

        "false"

    );


    document.body.style.overflow = "hidden";



    /* RESET SEARCH INPUT */

    searchInput.value = "";



    /* DISPLAY ALL SYSTEMS */

    searchSystems("");



    /* FOCUS INPUT */

    setTimeout(() => {


        searchInput.focus();


    }, 100);


}



/* =========================================
   11. CLOSE SEARCH
========================================= */

function closeSearch() {


    searchOverlay.classList.remove("show");


    searchOverlay.setAttribute(

        "aria-hidden",

        "true"

    );


    document.body.style.overflow = "";


}



/* =========================================
   12. SEARCH SYSTEM FUNCTION
========================================= */

function searchSystems(query) {


    const searchTerm = query.trim().toLowerCase();



    /* FILTER SYSTEM DATA */

    const filteredSystems = systemsData.filter(system => {


        const searchableText = [

            system.name,

            system.description,

            system.keywords

        ].join(" ").toLowerCase();



        return searchableText.includes(searchTerm);


    });



    /* CLEAR OLD RESULTS */

    searchResults.innerHTML = "";



    /* NO RESULTS */

    if (filteredSystems.length === 0) {


        const noResults = document.createElement("p");


        noResults.className = "no-results";


        noResults.textContent =

            "Tiada sistem ditemui. Cuba kata kunci lain.";



        searchResults.appendChild(noResults);


        return;


    }



    /* DISPLAY SEARCH RESULTS */

    filteredSystems.forEach(system => {



        /* CREATE RESULT ELEMENT */

        const result = document.createElement("a");


        result.href = "#";


        result.className = "search-result";



        /* CREATE RESULT CONTENT */

        const info = document.createElement("div");


        const title = document.createElement("h3");


        const description = document.createElement("p");


        const arrow = document.createElement("i");



        /* SET RESULT CONTENT */

        title.textContent = system.name;


        description.textContent = system.description;


        arrow.className =

            "fa-solid fa-arrow-up-right-from-square";



        /* APPEND ELEMENTS */

        info.appendChild(title);


        info.appendChild(description);



        result.appendChild(info);


        result.appendChild(arrow);



        /* RESULT CLICK EVENT */

        result.addEventListener("click", function(event) {


            event.preventDefault();



            const targetURL = systemLinks[system.name];



            closeSearch();



            if (targetURL) {


                window.open(

                    targetURL,

                    "_blank",

                    "noopener,noreferrer"

                );


            } else {


                showToast(

                    "Pautan " +

                    system.name +

                    " belum ditetapkan."

                );


            }


        });



        /* DISPLAY RESULT */

        searchResults.appendChild(result);


    });


}



/* =========================================
   13. SEARCH EVENTS
========================================= */

/* OPEN SEARCH */

searchBtn.addEventListener("click", openSearch);



/* CLOSE SEARCH */

closeSearchBtn.addEventListener("click", closeSearch);



/* SEARCH WHILE TYPING */

searchInput.addEventListener("input", function() {


    searchSystems(this.value);


});



/* CLOSE SEARCH WHEN CLICKING OUTSIDE */

searchOverlay.addEventListener("click", function(event) {


    if (event.target === this) {


        closeSearch();


    }


});



/* CLOSE SEARCH WITH ESCAPE KEY */

document.addEventListener("keydown", function(event) {


    if (event.key === "Escape") {


        closeSearch();


    }


});



/* =========================================
   14. TOAST NOTIFICATION
========================================= */

let toastTimeout;



function showToast(message) {


    /* CLEAR PREVIOUS TIMEOUT */

    clearTimeout(toastTimeout);



    /* UPDATE MESSAGE */

    toastMessage.textContent = message;



    /* DISPLAY TOAST */

    toast.classList.add("show");



    /* AUTO HIDE AFTER 4 SECONDS */

    toastTimeout = setTimeout(() => {


        toast.classList.remove("show");


    }, 4000);


}



/* =========================================
   15. PLACEHOLDER LINKS
========================================= */

document.querySelectorAll(".placeholder-link").forEach(link => {


    link.addEventListener("click", function(event) {


        event.preventDefault();



        showToast(

            "Pautan ini belum ditetapkan."

        );


    });


});



/* =========================================
   16. COPYRIGHT YEAR
========================================= */

document.getElementById("currentYear").textContent =

    new Date().getFullYear();



/* =========================================
   17. ACTIVE NAVIGATION ON SCROLL
========================================= */

const sections = document.querySelectorAll(

    "main section[id], #sistem"

);



const navItems = document.querySelectorAll(

    ".nav-links a"

);



function updateActiveNavigation() {


    let currentSection = "utama";



    sections.forEach(section => {


        const sectionTop =

            section.getBoundingClientRect().top;



        if (sectionTop <= 130) {


            currentSection = section.id;


        }


    });



    navItems.forEach(link => {


        const target =

            link.getAttribute("href").substring(1);



        if (target === currentSection) {


            link.classList.add("active");


        } else {


            link.classList.remove("active");


        }


    });


}



/* SCROLL EVENT */

window.addEventListener(

    "scroll",

    updateActiveNavigation,

    { passive: true }

);



/* INITIALIZE */

updateActiveNavigation();



/* =========================================
   18. DOCUMENT NAVIGATION
========================================= */

/*
    Scroll ke kad i4uDocs apabila pengguna
    memilih Dokumen pada navigation bar.
*/


document.querySelectorAll('a[href="#dokumen"]').forEach(link => {


    link.addEventListener("click", function(event) {


        event.preventDefault();



        const docsCard = document.getElementById("dokumen");



        if (docsCard) {


            docsCard.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });


        }


    });


});

/* Pautan kerajaan: pautan akan aktif setelah href diisi dalam index.html. */
document.querySelectorAll(".government-link").forEach(link => {
    link.addEventListener("click", function(event) {
        const url = (this.getAttribute("href") || "").trim();
        if (!url || url === "#") {
            event.preventDefault();
            showToast("Pautan " + this.textContent.trim() + " belum ditetapkan.");
        }
    });
});
