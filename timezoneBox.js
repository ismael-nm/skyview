class TimeZoneClock extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.hasRendered = false;
    }
    
    
    connectedCallback() {
        this.timeZone = this.getAttribute("timezone") || "UTC";
        if (!this.hasRendered) {
            this.render();
        }
        this.interval = setInterval(() => this.updateTime(), 1000);
        this.updateTime();
    }

    disconnectedCallback() {
        clearInterval(this.interval);
        console.log('disconnected')
    }


    updateTime() {
        const localTime = moment().tz(this.timeZone);
        const hours = localTime.format("HH");
        const minutes = localTime.format("mm");
        const formattedDate = localTime.format("MMM D");
        const zoneName = this.timeZone.split("/").pop().replace("_", " ");
        
        let className = "";
        let hour = parseInt(hours, 10);

        if (4 <= hour && hour < 6) className = "earlymorning";
        else if (6 <= hour && hour < 8) className = "dawn";
        else if (8 <= hour && hour < 10) className = "morning";
        else if (10 <= hour && hour < 12) className = "latemorning";
        else if (12 <= hour && hour < 14) className = "noon";
        else if (14 <= hour && hour < 16) className = "afternoon";
        else if (16 <= hour && hour < 18) className = "dusk";
        else if (18 <= hour && hour < 20) className = "evening";
        else if (20 <= hour && hour < 22) className = "night";
        else className = "midnight";

        this.shadowRoot.querySelector(".time").className = `time ${className}`;
        this.shadowRoot.querySelector(".time").innerHTML =
            `<span class="time-text">
                ${hours}<span class="colon">:</span>${minutes}<br>
                ${zoneName}<br>
                ${formattedDate}
            </span>`;
    }

    render() {
        this.hasRendered = true
        const style = document.createElement("style");
        style.textContent = `

            .time {   
                font-family: stecker;
                border-radius: 10px;
                min-width: 75px;
                width: 100%; 
                color: white;
                padding: 20px;
                display: flex;
                justify-content: center;
                text-align: center;
            }

                
            @font-face {
                font-family: stecker;
                src: url(type/SteckerFive-Regular.ttf);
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

            .midnight{background: linear-gradient(to top, #150e1f, #00000A);}
            .earlymorning{background: linear-gradient(to top, #00000C,#393950);}
            .dawn{background: linear-gradient(to top, #ca81a1, #4b4a6b);}
            .morning {background: linear-gradient(to top, #e9b2b2, #83addb);}
            .latemorning {background: linear-gradient(to top, #9be1fe, #68d1fb); color: black;}
            .noon {background: linear-gradient(to top, #8edefd, #3aa4d2);}
            .afternoon {background: linear-gradient(to top, #2d90c1, #2672aa);}
            .dusk {background: linear-gradient(to top, #cd9b4f, #193d51);}
            .evening {background: linear-gradient(to top, #6b2e06, #011b26);}
            .night {background: linear-gradient(to top, #393950,#00000C);}
            
        `;
        
        const container = document.createElement("div");
        container.className = "time";
        
        this.shadowRoot.append(style, container);
        console.log("New Timezone Added");
    }

}

customElements.define("time-zone-clock", TimeZoneClock);