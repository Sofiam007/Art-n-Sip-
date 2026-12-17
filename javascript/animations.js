document.addEventListener("DOMContentLoaded", function () {

    const mobileView = window.matchMedia(
        "(max-width: 767px)"
    );


    const compactNavigation = window.matchMedia(
        "(max-width: 1023px)"
    );


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );





    /* MOBILE NAVIGATION */

    const navigation = document.getElementById("myTopnav");
    const menuToggle = document.getElementById("menu-toggle");


    if (navigation && menuToggle) {

        const menuIcon = menuToggle.querySelector("i");

        const menuLinks = navigation.querySelectorAll("ul a");


        navigation.classList.add("menu-ready");



        function setMenuState(isOpen) {

            navigation.classList.toggle(
                "menu-open",
                isOpen
            );


            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );


            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Menü schließen" : "Menü öffnen"
            );


            if (menuIcon) {

                menuIcon.classList.toggle(
                    "fa-bars",
                    !isOpen
                );


                menuIcon.classList.toggle(
                    "fa-xmark",
                    isOpen
                );

            }

        }



        menuToggle.addEventListener("click", function () {

            setMenuState(
                !navigation.classList.contains("menu-open")
            );

        });



        menuLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                setMenuState(false);

            });

        });



        document.addEventListener("click", function (event) {

            if (!navigation.contains(event.target)) {

                setMenuState(false);

            }

        });



        document.addEventListener("keydown", function (event) {

            if (
                event.key === "Escape" &&
                navigation.classList.contains("menu-open")
            ) {

                setMenuState(false);

                menuToggle.focus();

            }

        });



        compactNavigation.addEventListener("change", function () {

            setMenuState(false);
        
        });



        setMenuState(false);

    }





    /* SCROLL NAVIGATION */

    const hero = document.querySelector(".hero");

    const scrollUp = document.getElementById("scroll-up");
    const scrollDown = document.getElementById("scroll-down");


    if (hero && scrollUp && scrollDown) {


        function updateScrollNavigation() {

            const heroBottom =

                hero.getBoundingClientRect().bottom;


            const heroPassed = heroBottom <= 0;


            const pageBottom =

                window.scrollY + window.innerHeight >=
                document.documentElement.scrollHeight - 10;


            scrollUp.classList.toggle(
                "is-visible",
                heroPassed
            );


            scrollDown.classList.toggle(
                "is-visible",
                heroPassed && !pageBottom
            );

        }



        function getScrollBehavior() {

            return reducedMotion.matches
                ? "instant"
                : "smooth";

        }



        scrollUp.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: getScrollBehavior()

            });

        });



        scrollDown.addEventListener("click", function () {

            window.scrollTo({

                top: document.documentElement.scrollHeight,

                behavior: getScrollBehavior()

            });

        });



        window.addEventListener(

            "scroll",

            updateScrollNavigation,

            { passive: true }

        );


        window.addEventListener(

            "resize",

            updateScrollNavigation

        );


        window.addEventListener(

            "load",

            updateScrollNavigation

        );



        if ("ResizeObserver" in window) {

            const pageObserver = new ResizeObserver(

                updateScrollNavigation

            );


            pageObserver.observe(document.body);

        }



        updateScrollNavigation();

    }





    /* MOBILE TIMELINE POSITION */

    const timelineElements = document.querySelectorAll(
        ".mission-timeline"
    );


    function updateTimelinePositions() {

        timelineElements.forEach(function (timeline) {

            const futureItem = timeline.querySelector(
                ".mission-future"
            );


            if (!futureItem) {
                return;
            }


            if (mobileView.matches) {

                const lineHeight = Math.max(
                    timeline.offsetHeight - 8,
                    1
                );


                const pointPosition = Math.min(

                    1,

                    futureItem.offsetTop / lineHeight

                );


                futureItem.style.setProperty(

                    "--timeline-point-position",

                    pointPosition

                );

            } else {

                futureItem.style.removeProperty(
                    "--timeline-point-position"
                );

            }

        });

    }



    updateTimelinePositions();


    window.addEventListener(

        "resize",

        updateTimelinePositions

    );


    window.addEventListener(

        "load",

        updateTimelinePositions

    );


    if ("ResizeObserver" in window) {

        const timelineSizeObserver = new ResizeObserver(

            updateTimelinePositions

        );


        timelineElements.forEach(function (timeline) {

            timelineSizeObserver.observe(timeline);

        });

    }





    /* SCROLL REVEAL ANIMATIONS */

    if (
        !("IntersectionObserver" in window) ||
        reducedMotion.matches
    ) {
        return;
    }


    const revealElements = document.querySelectorAll(

        ".concept-heading .section-label," +
        ".concept-heading h2," +
        ".concept-heading p," +
        ".paint-card," +
        ".drink-card," +
        ".music-card," +

        ".about-heading," +
        ".about-left," +
        ".about-right," +

        ".mission-label," +
        ".mission-heading h2," +
        ".mission-intro," +

        ".events-heading .section-label," +
        ".events-heading h2," +
        ".events-calendar-side," +
        ".events-content," +

        ".contact-heading .section-label," +
        ".contact-heading h2," +
        ".contact-instagram," +
        ".contact-email"

    );





    /* SCROLL REVEAL OBSERVER */

    const revealObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (
                entry.isIntersecting &&
                entry.intersectionRatio >= 0.15
            ) {

                entry.target.classList.add("is-visible");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {

        root: null,
        rootMargin: "0px",
        threshold: 0.15

    });





    /* STANDARD REVEAL ELEMENTS */

    revealElements.forEach(function (element) {

        element.classList.add("scroll-reveal");

        revealObserver.observe(element);

    });





    /* TIMELINE REVEAL ELEMENTS */

    timelineElements.forEach(function (element) {

        element.classList.add("timeline-reveal");

        revealObserver.observe(element);

    });





    /* KEYBOARD ACCESSIBILITY */

    document.addEventListener("focusin", function (event) {

        const element = event.target.closest(

            ".scroll-reveal, .timeline-reveal"

        );


        if (element) {

            element.classList.add("is-visible");

            revealObserver.unobserve(element);

        }

    });

});