/* EVENTS CALENDAR */

document.addEventListener("DOMContentLoaded", function () {

    /*
    ============================================================
    EVENT MANAGEMENT / INFORMATION
    ============================================================

    WHEN NO EVENTS ARE SCHEDULED:

    const eventDates = [];


    WHEN ONE EVENT IS SCHEDULED:

    const eventDates = [
        "21.01.2027"
    ];


    WHEN MULTIPLE EVENTS ARE SCHEDULED:

    const eventDates = [
        "21.01.2027",
        "18.02.2027",
        "11.03.2027"
    ];


    IMPORTANT NOTES:

    - Always use the date format: DD.MM.YYYY.
    - DD = Day, MM = Month, YYYY = Year.
    - Each date must be enclosed in quotation marks.
    - Multiple dates must be separated by commas.
    - The dates above are examples only.
    - Invalid dates are automatically ignored.
    - Past events are automatically ignored.
    - The countdown displays the next upcoming event.
    - The calendar uses the Europe/Vienna time zone.
    - No changes to the HTML or CSS are required.

    ============================================================
    */


    const eventDates = [ 

         
    ];

 

    const calendar = document.getElementById("events-calendar");
    const calendarBody = document.getElementById("calendar-body");
    const calendarMonth = document.getElementById("calendar-month");
    const calendarDays = document.getElementById("calendar-days");

    const prevButton = document.getElementById("calendar-prev");
    const nextButton = document.getElementById("calendar-next");

    const calendarOverlay = document.getElementById("calendar-overlay");

    const eventCountdown = document.getElementById("event-countdown");
    const countdownNumber = document.getElementById("countdown-number");
    const countdownLabel = document.getElementById("countdown-label");
    const countdownDate = document.getElementById("countdown-date");

    const legendEvent = document.getElementById("legend-event");


    if (
        !calendar ||
        !calendarBody ||
        !calendarMonth ||
        !calendarDays ||
        !prevButton ||
        !nextButton ||
        !calendarOverlay ||
        !eventCountdown ||
        !countdownNumber ||
        !countdownLabel ||
        !countdownDate ||
        !legendEvent
    ) {
        return;
    }


    const dayMilliseconds = 86400000;

 

    function getViennaDate() {

        const parts = new Intl.DateTimeFormat("en-CA", {

            timeZone: "Europe/Vienna",
            year: "numeric",
            month: "numeric",
            day: "numeric"

        }).formatToParts(new Date());


        const year = Number(
            parts.find(part => part.type === "year").value
        );

        const month = Number(
            parts.find(part => part.type === "month").value
        );

        const day = Number(
            parts.find(part => part.type === "day").value
        );


        return new Date(Date.UTC(year, month - 1, day));

    }


 

    function parseEventDate(dateString) {

        if (
            typeof dateString !== "string" ||
            !/^\d{2}\.\d{2}\.\d{4}$/.test(dateString)
        ) {
            return null;
        }


        const [day, month, year] = dateString.split(".").map(Number);


        const date = new Date(Date.UTC(year, month - 1, day));


        if (
            date.getUTCFullYear() !== year ||
            date.getUTCMonth() !== month - 1 ||
            date.getUTCDate() !== day
        ) {
            return null;
        }


        return date;

    }

 

    let today = getViennaDate();


    let displayedMonth = new Date(Date.UTC(

        today.getUTCFullYear(),
        today.getUTCMonth(),
        1

    ));





    /* UPCOMING EVENTS */

    function getUpcomingEvents() {

        return eventDates

            .map(parseEventDate)

            .filter(date => date !== null)

            .filter(date => date.getTime() >= today.getTime())

            .sort((a, b) => a.getTime() - b.getTime());

    }




 

    function renderCalendar() {

        today = getViennaDate();


        const upcomingEvents = getUpcomingEvents();

        const hasEvents = upcomingEvents.length > 0;


        if (!hasEvents) {

            displayedMonth = new Date(Date.UTC(

                today.getUTCFullYear(),
                today.getUTCMonth(),
                1

            ));

        }


        const year = displayedMonth.getUTCFullYear();
        const month = displayedMonth.getUTCMonth();


        calendarMonth.textContent = displayedMonth.toLocaleDateString(

            "de-AT",

            {
                month: "long",
                year: "numeric",
                timeZone: "UTC"
            }

        );


        calendarDays.innerHTML = "";




 

        const weekdays = [
            "Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"
        ];


        weekdays.forEach(function (weekday) {

            const element = document.createElement("span");

            element.classList.add("calendar-weekday");

            element.textContent = weekday;

            calendarDays.appendChild(element);

        });




 

        const firstDay = new Date(Date.UTC(year, month, 1));

        const firstWeekday = (firstDay.getUTCDay() + 6) % 7;


        const daysInMonth = new Date(

            Date.UTC(year, month + 1, 0)

        ).getUTCDate();


        for (let i = 0; i < firstWeekday; i++) {

            const emptyDay = document.createElement("span");

            emptyDay.setAttribute("aria-hidden", "true");

            calendarDays.appendChild(emptyDay);

        }





        

        for (let day = 1; day <= daysInMonth; day++) {

            const dayElement = document.createElement("span");

            const currentDate = new Date(Date.UTC(year, month, day));


            dayElement.textContent = day;




 

            if (currentDate.getTime() === today.getTime()) {

                dayElement.classList.add("calendar-today");

                dayElement.setAttribute("aria-current", "date");

            }



 

            const isEventDay = upcomingEvents.some(function (event) {

                return event.getTime() === currentDate.getTime();

            });


            if (isEventDay) {

                dayElement.classList.add("calendar-event");

                dayElement.title = "Art’n’Sip Event";

                dayElement.setAttribute(

                    "aria-label",

                    currentDate.toLocaleDateString("de-AT", {

                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        timeZone: "UTC"

                    }) + " – Art’n’Sip Event"

                );

            }


            calendarDays.appendChild(dayElement);

        }
 

        const remainingCells = 42 - firstWeekday - daysInMonth;


        for (let i = 0; i < remainingCells; i++) {

            const emptyDay = document.createElement("span");

            emptyDay.setAttribute("aria-hidden", "true");

            calendarDays.appendChild(emptyDay);

        }



 

        calendar.classList.toggle("no-events", !hasEvents);

        calendarBody.inert = !hasEvents;

        calendarOverlay.hidden = hasEvents;

        eventCountdown.hidden = !hasEvents;

        legendEvent.hidden = !hasEvents;

        prevButton.disabled = !hasEvents;

        nextButton.disabled = !hasEvents;


        if (hasEvents) {

            updateCountdown(upcomingEvents[0]);

        }

    }



 

    function updateCountdown(nextEvent) {

        const remainingDays = Math.round(

            (nextEvent.getTime() - today.getTime()) /
            dayMilliseconds

        );


        countdownNumber.textContent = remainingDays;

        countdownNumber.hidden = remainingDays === 0;


        if (remainingDays === 0) {

            countdownLabel.textContent =
                "Heute findet unser Event statt!";

        } else if (remainingDays === 1) {

            countdownLabel.textContent =
                "Tag bis zum nächsten Event";

        } else {

            countdownLabel.textContent =
                "Tage bis zum nächsten Event";

        }


        countdownDate.textContent = nextEvent.toLocaleDateString(

            "de-AT",

            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "UTC"
            }

        );

    }





 

    prevButton.addEventListener("click", function () {

        displayedMonth.setUTCMonth(
            displayedMonth.getUTCMonth() - 1
        );

        renderCalendar();

    });


    nextButton.addEventListener("click", function () {

        displayedMonth.setUTCMonth(
            displayedMonth.getUTCMonth() + 1
        );

        renderCalendar();

    });




 

    renderCalendar();




 

    function updateCurrentDate() {

        const newToday = getViennaDate();


        if (newToday.getTime() !== today.getTime()) {

            const isCurrentMonth =

                displayedMonth.getUTCFullYear() ===
                today.getUTCFullYear() &&

                displayedMonth.getUTCMonth() ===
                today.getUTCMonth();


            if (isCurrentMonth) {

                displayedMonth = new Date(Date.UTC(

                    newToday.getUTCFullYear(),
                    newToday.getUTCMonth(),
                    1

                ));

            }


            renderCalendar();

        }

    }


    setInterval(updateCurrentDate, 1000);


    document.addEventListener("visibilitychange", function () {

        if (!document.hidden) {

            updateCurrentDate();

        }

    });

});