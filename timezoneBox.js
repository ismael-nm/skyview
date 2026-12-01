// Picks the sky gradient for an hour of the day (0-23).
function skyClassForHour(hour) {
    if (4 <= hour && hour < 6) return "earlymorning";
    if (6 <= hour && hour < 8) return "dawn";
    if (8 <= hour && hour < 10) return "morning";
    if (10 <= hour && hour < 12) return "latemorning";
    if (12 <= hour && hour < 14) return "noon";
    if (14 <= hour && hour < 16) return "afternoon";
    if (16 <= hour && hour < 18) return "dusk";
    if (18 <= hour && hour < 20) return "evening";
    if (20 <= hour && hour < 22) return "night";
    return "midnight";
}

class TimeZoneClock extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.hasRendered = false;
    }

    connectedCallback() {
        // With no (or an unknown) timezone attribute, use the visitor's own timezone.
        const requested = this.getAttribute("timezone");
        this.timeZone = requested && moment.tz.zone(requested) ? requested : moment.tz.guess();
        this.setAttribute("timezone", this.timeZone);

        if (!this.hasRendered) {
            this.render();
        }
        // Moving a clock (when the clocks are sorted) disconnects and reconnects it,
        // so clear any old timer before starting a new one.
        clearInterval(this.interval);
        this.interval = setInterval(() => this.updateTime(), 1000);
        this.updateTime();
    }

    disconnectedCallback() {
        clearInterval(this.interval);
    }

    updateTime() {
        const localTime = moment().tz(this.timeZone);
        const skyClass = skyClassForHour(localTime.hour());

        this.timeBox.className = `time ${skyClass}`;
        this.hoursEl.textContent = localTime.format("HH");
        this.minutesEl.textContent = localTime.format("mm");
        this.dateEl.textContent = localTime.format("MMM D");
    }

    render() {
        this.hasRendered = true;
        const style = document.createElement("style");
        style.textContent = `
            :host {
                display: flex;
            }

            .time {
                box-sizing: border-box;
                font-family: stecker;
                border-radius: 10px;
                min-width: 75px;
                width: 100%;
                color: white;
                padding: 20px;
                display: flex;
                justify-content: center;
                text-align: center;
                transition: background 1s ease;
            }

            .time-text {
                font-size: 2.5vh;
                font-weight: bold;
                text-align: center;
            }

            .colon {
                animation: blink 1s step-start infinite;
            }

            @keyframes blink {
                50% {
                    opacity: 0;
                }
            }

            .midnight {background: linear-gradient(to top, #150e1f, #00000A);}
            .earlymorning {background: linear-gradient(to top, #00000C, #393950);}
            .dawn {background: linear-gradient(to top, #ca81a1, #4b4a6b);}
            .morning {background: linear-gradient(to top, #e9b2b2, #83addb);}
            .latemorning {background: linear-gradient(to top, #9be1fe, #68d1fb); color: black;}
            .noon {background: linear-gradient(to top, #8edefd, #3aa4d2);}
            .afternoon {background: linear-gradient(to top, #2d90c1, #2672aa);}
            .dusk {background: linear-gradient(to top, #cd9b4f, #193d51);}
            .evening {background: linear-gradient(to top, #6b2e06, #011b26);}
            .night {background: linear-gradient(to top, #393950, #00000C);}
        `;

        // Build the clock once; updateTime() only changes the text, so the
        // blinking colon animation keeps running smoothly.
        this.timeBox = document.createElement("div");
        this.timeBox.className = "time";

        const text = document.createElement("span");
        text.className = "time-text";

        this.hoursEl = document.createElement("span");
        const colon = document.createElement("span");
        colon.className = "colon";
        colon.textContent = ":";
        this.minutesEl = document.createElement("span");

        const zoneEl = document.createElement("span");
        // "America/Port_of_Spain" -> "Port of Spain"
        zoneEl.textContent = this.timeZone.split("/").pop().replace(/_/g, " ");

        this.dateEl = document.createElement("span");

        text.append(
            this.hoursEl, colon, this.minutesEl,
            document.createElement("br"),
            zoneEl,
            document.createElement("br"),
            this.dateEl
        );
        this.timeBox.append(text);
        this.shadowRoot.append(style, this.timeBox);
    }
}

customElements.define("time-zone-clock", TimeZoneClock);
