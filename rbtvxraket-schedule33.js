(function () {
    "use strict";

    const API = "https://rbtvxraket.n11bolahd.workers.dev/";
    const SPORT_TYPE = "1";
    const TIME_ZONE = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Jakarta";

    const box = document.getElementById("rbtvSchedule");

    if (!box) {
        console.error("RBTV: #rbtvSchedule tidak ditemukan");
        return;
    }

    /* ==============================
       STYLE — IKOTV COMPACT
    ============================== */

    const style = document.createElement("style");

    style.textContent = `
        #rbtvSchedule {
    width: 100%;
    color: #fff;
    font-family: inherit !important;
}

#rbtvSchedule * {
    box-sizing: border-box !important;
}

/* ==========================================
   IKOTV STYLE TOOLBAR
========================================== */

.rbtv-toolbar {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;

    position: sticky !important;
    top: 0 !important;
    z-index: 9999 !important;

    width: calc(100% - 14px) !important;
    min-height: 44px !important;

    margin: 8px 0 10px !important;
    padding: 6px 8px !important;

    background: #111 !important;

    border: 1px solid #292929 !important;
    border-left: 3px solid #00d979 !important;

    border-radius: 8px !important;

    gap: 7px !important;
}

/* TANGGAL KIRI */
.rbtv-toolbar-date {
    flex: 1 !important;

    min-width: 0 !important;

    color: #fff !important;

    font-family: "Courier New", monospace !important;
    font-size: 9px !important;
    font-weight: 700 !important;

    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
}

/* SEARCH */
.rbtv-search {
    width: 130px !important;
    min-width: 130px !important;
    max-width: 130px !important;

    height: 28px !important;

    padding: 0 9px !important;

    background: #0b0b0b !important;
    color: #fff !important;

    border: 1px solid #292929 !important;
    border-radius: 6px !important;

    outline: none !important;

    font-family: "Courier New", monospace !important;
    font-size: 9px !important;
}

.rbtv-search::placeholder {
    color: #888 !important;
}

.rbtv-search:focus {
    border-color: #00d979 !important;
}

/* UPDATE */
.rbtv-update {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;

    width: 70px !important;
    min-width: 70px !important;
    height: 28px !important;

    padding: 0 7px !important;

    background: transparent !important;
    color: #00d979 !important;

    border: 1px solid #00d979 !important;
    border-radius: 6px !important;

    font-family: "Courier New", monospace !important;
    font-size: 8px !important;
    font-weight: 900 !important;

    line-height: 1 !important;

    cursor: pointer !important;
}

.rbtv-update:hover {
    background: #00d979 !important;
    color: #000 !important;
}

/* ==========================================
   MOBILE
========================================== */

@media (max-width: 600px) {

    .rbtv-toolbar {
        min-height: 42px !important;

        width: calc(100% - 14px) !important;

        padding: 6px !important;

        gap: 5px !important;
    }

    .rbtv-toolbar-date {
        font-size: 8px !important;
    }

    .rbtv-search {
        width: 110px !important;
        min-width: 110px !important;
        max-width: 110px !important;

        height: 27px !important;

        font-size: 8px !important;
    }

    .rbtv-update {
        width: 63px !important;
        min-width: 63px !important;

        height: 27px !important;

        font-size: 7px !important;
    }
}
/* ==========================================
   DATE
========================================== */

.rbtv-date {
    min-height: 0 !important;
    height: auto !important;

    margin: 15px 0 7px !important;
    padding: 8px 11px !important;

    border-left: 3px solid #00d979 !important;
    border-radius: 0 !important;

    background: #0b0b0b !important;

    color: #00d979 !important;

    font-family: "Courier New", monospace !important;
    font-size: 10px !important;
    font-weight: 900 !important;

    line-height: 1.2 !important;
}

/* ==========================================
   CARD — IKOTV COMPACT
========================================== */

.rbtv-card {
    width: calc(100% - 14px) !important;

    margin: 7px auto !important;
    padding: 10px 12px !important;

    background: #0d0d0d !important;

    border: 1px solid #222 !important;
    border-left: 3px solid #555 !important;

    border-radius: 9px !important;

    color: #fff !important;

    box-sizing: border-box !important;
}

.rbtv-card.live {
    border-left-color: #00d979 !important;
}

/* ==========================================
   CARD HOVER
========================================== */

.rbtv-card:hover {
    background: #151515 !important;
    border-color: rgba(0, 217, 121, .45) !important;
    box-shadow: 0 0 12px rgba(0, 217, 121, .10) !important;
    transform: translateY(-1px) !important;
}

.rbtv-card.live:hover {
    border-left-color: #00d979 !important;
}

.rbtv-card.upcoming {
    border-left-color: #e0b000 !important;
}

/* ==========================================
   META
========================================== */

.rbtv-meta {
    display: flex !important;

    align-items: center !important;
    justify-content: space-between !important;

    width: 100% !important;

    margin-bottom: 8px !important;
    padding-bottom: 6px !important;

    border-bottom: 1px solid rgba(255,255,255,.06) !important;

    color: #777 !important;

    font-family: "Courier New", monospace !important;
    font-size: 9px !important;

    line-height: 1.2 !important;
}

.rbtv-league {
    color: #fff !important;

    font-family: "Courier New", monospace !important;
    font-size: 9px !important;

    font-weight: 700 !important;
}

/* ==========================================
   STATUS
========================================== */

.rbtv-status {
    display: inline-flex !important;

    align-items: center !important;
    justify-content: center !important;

    width: 45px !important;
    min-width: 45px !important;

    height: 18px !important;

    margin-top: 3px !important;
    padding: 0 4px !important;

    border-radius: 4px !important;

    font-family: "Courier New", monospace !important;
    font-size: 7px !important;
    font-weight: 900 !important;

    line-height: 1 !important;

    white-space: nowrap !important;
}

/* ==========================================
   LOADING SCHEDULE
========================================== */

.rbtv-loading {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-direction: column !important;

    width: calc(100% - 14px) !important;
    min-height: 140px !important;
    margin: 12px auto !important;
    padding: 24px 12px !important;

    background: #111 !important;
    border: 1px solid #292929 !important;
    border-left: 3px solid #00d979 !important;
    border-radius: 8px !important;

    color: #fff !important;
    font-family: "Courier New", monospace !important;
    font-size: 10px !important;
    font-weight: 900 !important;
    text-align: center !important;
    letter-spacing: .5px !important;
}

.rbtv-loading::before {
    content: "" !important;
    width: 20px !important;
    height: 20px !important;
    margin-bottom: 10px !important;
    border: 2px solid #333 !important;
    border-top-color: #00d979 !important;
    border-radius: 50% !important;
    animation: rbtvLoadingSpin .8s linear infinite !important;
}

.rbtv-loading::after {
    content: "" !important;
    display: block !important;
    width: 32px !important;
    height: 2px !important;
    margin-top: 7px !important;
    background: #00d979 !important;
    opacity: .45 !important;
    animation: rbtvLoadingPulse 1.2s ease-in-out infinite !important;
}

@keyframes rbtvLoadingSpin {
    to {
        transform: rotate(360deg);
    }
}

@keyframes rbtvLoadingPulse {
    0%, 100% {
        opacity: .25;
        transform: scaleX(.6);
    }
    50% {
        opacity: .8;
        transform: scaleX(1);
    }
}

.rbtv-status.live {
    background: #e50914 !important;
    color: #fff !important;

    animation: rbtvLivePulse 1s infinite !important;
}

.rbtv-status.upcoming,
.rbtv-status.waiting {
    background: #525050 !important;
    color: #fff !important;
}

@keyframes rbtvLivePulse {
    0% {
        opacity: 1;
    }

    50% {
        opacity: .5;
    }

    100% {
        opacity: 1;
    }
}

/* ==========================================
   MATCH
========================================== */

.rbtv-match {
    display: grid !important;

    grid-template-columns:
        minmax(0, 1fr)
        58px
        minmax(0, 1fr) !important;

    gap: 6px !important;

    align-items: center !important;

    width: 100% !important;

    min-height: 42px !important;
}

/* ==========================================
   TEAM
========================================== */

.rbtv-team {
    display: flex !important;

    align-items: center !important;

    gap: 6px !important;

    min-width: 0 !important;

    font-size: 17px !important;
    line-height: 1.15 !important;

    font-weight: 700 !important;

    font-family: inherit !important;
}

.rbtv-team.home {
    justify-content: flex-end !important;
    text-align: right !important;
}

.rbtv-team.away {
    justify-content: flex-start !important;
    text-align: left !important;
}

.rbtv-team-name {
    font-size: 17px !important;
    line-height: 1.15 !important;

    font-weight: 700 !important;

    overflow-wrap: anywhere !important;
}

/* ==========================================
   LOGO — PAKSA 36px DESKTOP
========================================== */

.rbtv-team img {
    display: block !important;

    width: 36px !important;
    height: 36px !important;

    min-width: 36px !important;
    max-width: 36px !important;

    min-height: 36px !important;
    max-height: 36px !important;

    flex: 0 0 36px !important;

    margin: 0 !important;
    padding: 0 !important;

    object-fit: contain !important;

    background: transparent !important;

    border: 0 !important;
}

/* ==========================================
   CENTER
========================================== */

.rbtv-center {
    display: flex !important;

    flex-direction: column !important;

    align-items: center !important;
    justify-content: center !important;

    width: 58px !important;
    min-width: 58px !important;
    max-width: 58px !important;

    text-align: center !important;
}

/* ==========================================
   TIME — IKOTV COMPACT
========================================== */

.rbtv-time {
    display: block !important;

    margin: 0 !important;
    padding: 0 !important;

    color: #fff !important;

    font-family: "Courier New", monospace !important;

    font-size: 21px !important;
    font-weight: 900 !important;

    line-height: 1 !important;

    white-space: nowrap !important;
}

/* ==========================================
   SCORE
========================================== */

.rbtv-score {
    display: block !important;

    margin-top: 4px !important;
    padding: 0 !important;

    color: #fff !important;

    font-family: "Courier New", monospace !important;

    font-size: 9px !important;
    font-weight: 900 !important;

    line-height: 1 !important;

    white-space: nowrap !important;
}

/* ==========================================
   VS
========================================== */

.rbtv-vs {
    margin-top: 3px !important;
    padding: 0 !important;

    color: #fff !important;

    font-family: "Courier New", monospace !important;

    font-size: 13px !important;
    font-weight: 700 !important;

    line-height: 1 !important;
}

/* ==========================================
   KICK OFF COUNTDOWN
========================================== */

.rbtv-countdown {
    display: block !important;
    margin-top: 5px !important;
    padding: 0 !important;

    color: #e0b000 !important;

    font-family: inherit !important;
    font-size: 12px !important;
    font-weight: 800 !important;

    line-height: 1.15 !important;

    text-align: center !important;
    white-space: nowrap !important;
}

.rbtv-countdown-label {
    display: block !important;
}

.rbtv-countdown-time {
    display: block !important;

    margin-top: 2px !important;

    font-size: 10px !important;
    font-weight: 900 !important;
}
/* ==========================================
   BUTTON
========================================== */

.rbtv-servers {
    display: flex !important;

    flex-wrap: wrap !important;

    gap: 5px !important;

    width: 100% !important;

    margin-top: 9px !important;
}

.rbtv-server-panel {
    width: 100% !important;

    padding: 7px 7px 8px !important;

    border: 1px solid rgba(0, 217, 121, .28) !important;
    border-radius: 6px !important;

    background: #080808 !important;
}

.rbtv-server-title {
    display: block !important;

    margin: 0 0 6px !important;
    padding: 0 !important;

    color: #fff !important;

    font-family: "Courier New", monospace !important;
    font-size: 8px !important;
    font-weight: 900 !important;

    line-height: 1 !important;
}

.rbtv-server-list {
    display: flex !important;

    flex-wrap: wrap !important;

    gap: 5px !important;

    width: 100% !important;
}

.rbtv-servers > .rbtv-watch {
    margin-left: auto !important;
    margin-right: auto !important;
}

.rbtv-watch.rbtv-close {
    background: #ff0000 !important;
    border-color: #ff0000 !important;
    color: #fff !important;
}

.rbtv-watch {
    display: block !important;

    width: fit-content !important;
    min-width: 0 !important;
    max-width: 100% !important;

    margin: 0 !important;

    padding: 8px 10px !important;

    border: 1px solid #333 !important;
    border-radius: 6px !important;

    background: #00d979 !important;
    color: #000 !important;

    font-family: "Courier New", monospace !important;

    font-size: 9px !important;
    font-weight: 900 !important;

    line-height: 1 !important;

    white-space: nowrap !important;

    cursor: pointer !important;
}

.rbtv-watch:hover {
    background: #ff0000 !important;
    color: #fff !important;
}

.rbtv-watch.loading {
    opacity: .6 !important;
    cursor: wait !important;
}

/* ==========================================
   TOTAL
========================================== */

.rbtv-total {
    color: #777 !important;

    padding: 8px 0 15px !important;

    font-family: "Courier New", monospace !important;
    font-size: 9px !important;
}

/* ==========================================
   MOBILE — SAMA DENGAN IKOTV
========================================== */

@media (max-width: 600px) {

    .rbtv-card {
        padding: 9px 8px !important;
    }

    .rbtv-match {
        grid-template-columns:
            minmax(0, 1fr)
            52px
            minmax(0, 1fr) !important;

        gap: 4px !important;
    }

    .rbtv-team {
        gap: 4px !important;
        font-size: 10px !important;
    }

    .rbtv-team-name {
        font-size: 10px !important;
        line-height: 1.15 !important;
    }

    .rbtv-team img {
        width: 26px !important;
        height: 26px !important;

        min-width: 26px !important;
        max-width: 26px !important;

        min-height: 26px !important;
        max-height: 26px !important;

        flex: 0 0 26px !important;
    }

    .rbtv-center {
        width: 52px !important;
        min-width: 52px !important;
        max-width: 52px !important;
    }

    .rbtv-time {
        font-size: 13px !important;
    }

    .rbtv-score {
        font-size: 8px !important;
    }

    .rbtv-vs {
        font-size: 6px !important;
    }

    .rbtv-status {
        min-width: 44px !important;
        font-size: 6px !important;
        padding: 2px 4px !important;
    }

    .rbtv-watch {
        padding: 7px 8px !important;
        font-size: 8px !important;
    }

    .rbtv-date {
        margin: 10px 0 7px !important;
        padding: 6px 10px !important;

        font-size: 10px !important;
    }

.rbtv-date {
    display: none !important;
}


    .rbtv-search {
        width: 105px !important;
        min-width: 105px !important;

        height: 28px !important;

        font-size: 10px !important;
    }

    .rbtv-update {
        min-width: 72px !important;
        height: 28px !important;

        font-size: 8px !important;
    }
}
        /* ==============================
           VERY SMALL
        ============================== */

        @media (max-width: 380px) {

            .rbtv-match {
                grid-template-columns:
                    minmax(0, 1fr)
                    52px
                    minmax(0, 1fr);

                gap: 4px;
            }

            .rbtv-team {
                font-size: 9px;
            }

            .rbtv-team img {
                width: 24px;
                height: 24px;

                flex-basis: 24px;
            }

            .rbtv-time {
                font-size: 12px;
            }

            .rbtv-status {
                width: 40px;
                min-width: 40px;
                height: 15px;

                font-size: 6px;
            }
        }


.rbtv-loading-button {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    min-width: 82px !important;
    min-height: 27px !important;
    margin-top: 13px !important;
    padding: 6px 12px !important;
    border: 1px solid #00d979 !important;
    border-radius: 5px !important;
    background: transparent !important;
    color: #00d979 !important;
    font-family: "Courier New", monospace !important;
    font-size: 9px !important;
    font-weight: 900 !important;
    line-height: 1 !important;
    cursor: pointer !important;
    transition: .15s ease !important;
}

.rbtv-loading-button:hover {
    background: #00d979 !important;
    color: #000 !important;
}

.rbtv-loading-button:disabled {
    opacity: .55 !important;
    cursor: wait !important;
}

/* Error tetap memakai kotak Loading Schedule, tanpa animasi spinner. */
.rbtv-loading-error::before,
.rbtv-loading-error::after {
    display: none !important;
}

.rbtv-loading-error {
    gap: 0 !important;
}

    `;

    document.head.appendChild(style);

    let allMatches = [];
    let searchKeyword = "";

    function esc(value) {
        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function formatDate(timestamp) {
        return new Intl.DateTimeFormat("id-ID", {
            timeZone: TIME_ZONE,
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        }).format(new Date(Number(timestamp)));
    }

    function formatTime(timestamp) {
        return new Intl.DateTimeFormat("id-ID", {
            timeZone: TIME_ZONE,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }).format(new Date(Number(timestamp)));
    }

    function getDateKey(timestamp) {
        const parts = new Intl.DateTimeFormat("en-CA", {
            timeZone: TIME_ZONE,
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).formatToParts(new Date(Number(timestamp)));

        let year = "";
        let month = "";
        let day = "";

        parts.forEach(function (part) {
            if (part.type === "year") year = part.value;
            if (part.type === "month") month = part.value;
            if (part.type === "day") day = part.value;
        });

        return `${year}-${month}-${day}`;
    }

    function getMatchScore(match) {
        if (!match) {
            return "";
        }

        if (match.score !== undefined && match.score !== null) {
            if (typeof match.score === "string" || typeof match.score === "number") {
                const value = String(match.score).trim();
                if (value) {
                    return value;
                }
            }

            if (typeof match.score === "object") {
                const home =
                    match.score.home ??
                    match.score.homeScore ??
                    match.score.home_score ??
                    match.score[0];

                const away =
                    match.score.away ??
                    match.score.awayScore ??
                    match.score.away_score ??
                    match.score[1];

                if (home !== undefined && away !== undefined) {
                    return String(home) + " - " + String(away);
                }
            }
        }

        const homeScore =
            match.homeScore ??
            match.home_score ??
            match.scoreHome ??
            match.homeGoals;

        const awayScore =
            match.awayScore ??
            match.away_score ??
            match.scoreAway ??
            match.awayGoals;

        if (
            homeScore !== undefined &&
            homeScore !== null &&
            awayScore !== undefined &&
            awayScore !== null
        ) {
            return String(homeScore) + " - " + String(awayScore);
        }

        return "";
    }

    function getStatus(match) {
        const apiStatus =
            String(match.status || "").toLowerCase();

        const matchTime =
            Number(match.date || 0);

        /*
         * Waktu kickoff menjadi prioritas.
         * Kalau waktu pertandingan masih di masa depan,
         * status TIDAK boleh menjadi LIVE walaupun API
         * sesaat mengirim status live/playing/ongoing.
         */
        if (
            matchTime > 0 &&
            matchTime > Date.now()
        ) {
            return {
                className: "upcoming",
                text: "UPCOMING"
            };
        }

        /*
         * Kalau waktu kickoff sudah tiba/terlewati
         * dan API menyatakan pertandingan sedang berjalan,
         * tampilkan LIVE.
         */
        if (
            apiStatus === "live" ||
            apiStatus === "playing" ||
            apiStatus === "ongoing"
        ) {
            return {
                className: "live",
                text: "● LIVE"
            };
        }

        return {
            className: "waiting",
            text: "WAITING"
        };
    }

    let rbtvCountdownTimer = null;
    let rbtvAutoUpdateTimer = null;
    let rbtvAutoUpdating = false;

    function updateKickoffCountdowns() {

        const elements =
            box.querySelectorAll(
                ".rbtv-countdown"
            );

        const now = Date.now();

        elements.forEach(function (element) {

            const card =
                element.closest(
                    ".rbtv-card"
                );

            const kickoff =
                Number(
                    element.getAttribute(
                        "data-kickoff"
                    ) || 0
                );

            const time =
                element.querySelector(
                    ".rbtv-countdown-time"
                );

            if (
                !kickoff ||
                !time
            ) {
                return;
            }

            /*
             * Kalau pertandingan sudah LIVE,
             * countdown langsung disembunyikan.
             */
            if (
                card &&
                (
                    card.classList.contains("live") ||
                    card.querySelector(".rbtv-status.live")
                )
            ) {
                element.style.setProperty(
                    "display",
                    "none",
                    "important"
                );

                return;
            }

            /*
             * Kalau waktu kick-off sudah tiba,
             * ubah card dari UPCOMING menjadi LIVE
             * langsung dari DOM. Tidak perlu menunggu
             * auto-update API 30 detik.
             */
            if (kickoff <= now) {

                if (card) {
                    const statusEl =
                        card.querySelector(".rbtv-status");

                    if (
                        !card.classList.contains("live")
                    ) {
                        card.classList.remove(
                            "upcoming",
                            "waiting"
                        );

                        card.classList.add("live");
                    }

                    if (statusEl) {
                        statusEl.className =
                            "rbtv-status live";

                        statusEl.textContent =
                            "● LIVE";
                    }
                }

                element.style.setProperty(
                    "display",
                    "none",
                    "important"
                );

                return;
            }

            let seconds =
                Math.floor(
                    (kickoff - now) / 1000
                );

            const hours =
                Math.floor(
                    seconds / 3600
                );

            seconds %= 3600;

            const minutes =
                Math.floor(
                    seconds / 60
                );

            seconds %= 60;

            time.textContent =
                String(hours).padStart(2, "0") +
                ":" +
                String(minutes).padStart(2, "0") +
                ":" +
                String(seconds).padStart(2, "0");

            element.style.setProperty(
                "display",
                "block",
                "important"
            );
        });
    }

    function startKickoffCountdown() {

        if (rbtvCountdownTimer) {
            clearInterval(
                rbtvCountdownTimer
            );
        }

        updateKickoffCountdowns();

        rbtvCountdownTimer =
            setInterval(
                updateKickoffCountdowns,
                1000
            );
    }

    async function postAPI(payload) {
    console.log("RBTV REQUEST:", payload);

    const response = await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(payload),
        cache: "no-store"
    });

    console.log(
        "RBTV WORKER HTTP:",
        response.status,
        payload.action
    );

    const rawText = await response.text();

    if (!response.ok) {
        throw new Error(
            `Worker HTTP ${response.status}: ` +
            rawText.slice(0, 500)
        );
    }

    if (!rawText || !rawText.trim()) {
        throw new Error(
            `Worker ${payload.action} mengembalikan response kosong`
        );
    }

    let parsed;

    try {
        parsed = JSON.parse(rawText);
    } catch (error) {
        throw new Error(
            "Response Worker bukan JSON valid: " +
            rawText.slice(0, 500)
        );
    }

    /*
     * Format respons Cloudflare Worker:
     *
     * {
     *   success: true,
     *   upstreamStatus: 200,
     *   data: {
     *     matches: [...]
     *   }
     * }
     *
     * Kembalikan data asli dari Rakettv.
     */

    if (
        parsed &&
        typeof parsed === "object" &&
        Object.prototype.hasOwnProperty.call(parsed, "success")
    ) {
        if (parsed.success !== true) {
            throw new Error(
                "Rakettv API error: " +
                (
                    parsed.error ||
                    "Upstream HTTP " + parsed.upstreamStatus
                )
            );
        }

        if (
            parsed.upstreamStatus &&
            (
                parsed.upstreamStatus < 200 ||
                parsed.upstreamStatus >= 300
            )
        ) {
            throw new Error(
                "Rakettv HTTP " + parsed.upstreamStatus
            );
        }

        if (
            !Object.prototype.hasOwnProperty.call(
                parsed,
                "data"
            )
        ) {
            throw new Error(
                "Worker tidak mengirim data API"
            );
        }

        return parsed.data;
    }

    /*
     * Tetap mendukung respons API langsung
     * apabila format Worker berubah.
     */
    return parsed;
}

    async function autoUpdateSchedule() {

        if (rbtvAutoUpdating) {
            return;
        }

        rbtvAutoUpdating = true;

        try {

            console.log(
                "========== AUTO UPDATE =========="
            );

            let matches =
                await fetchMatches();

            /*
             * fetchMatches() sudah sinkron dengan response API.
             * Match yang sudah hilang dari API tidak dipulihkan.
             * Cache hanya menjadi backup jika request API gagal.
             */

            /*
             * Tetap urut berdasarkan waktu kickoff.
             */
            matches.sort(function (a, b) {
                return Number(a.date || 0) -
                       Number(b.date || 0);
            });

            console.log(
                "AUTO UPDATE TOTAL:",
                matches.length
            );

            await updateScheduleInPlace(matches);

            allMatches = matches;

            updateKickoffCountdowns();

        } catch (error) {

            console.error(
                "AUTO UPDATE ERROR:",
                error
            );

        } finally {

            rbtvAutoUpdating = false;

        }
    }

    /*
     * ID pertandingan yang dipakai oleh DOM dan auto-update
     * harus selalu sama.
     *
     * Sebelumnya updateScheduleInPlace() memanggil
     * rbtvMatchKey(match), tetapi fungsi tersebut tidak ada.
     * Akibatnya auto-update berhenti saat masuk ke fungsi ini
     * dan pertandingan yang sudah hilang dari API tidak pernah
     * terhapus dari DOM sampai Update manual.
     */
    function rbtvMatchKey(match) {

        if (!match) {
            return "";
        }

        return String(
            match.id ||
            (
                String(match.homeName || "") +
                "-" +
                String(match.awayName || "") +
                "-" +
                String(match.date || "")
            )
        );
    }

    async function updateScheduleInPlace(matches) {

        const incoming = new Map();

        matches.forEach(function (match) {

            const id =
                rbtvMatchKey(match);

            incoming.set(id, match);
        });

        const existingCards =
            Array.from(
                box.querySelectorAll(".rbtv-card")
            );

        /* Hapus pertandingan yang sudah tidak ada dari API. */
        existingCards.forEach(function (card) {

            const id =
                String(
                    card.getAttribute("data-match-id") ||
                    ""
                );

            if (!incoming.has(id)) {
                card.remove();
            }
        });

        /* Update card yang masih ada. */
        const currentCards =
            box.querySelectorAll(".rbtv-card");

        currentCards.forEach(function (card) {

            const id =
                String(
                    card.getAttribute("data-match-id") ||
                    ""
                );

            const match =
                incoming.get(id);

            if (!match) {
                return;
            }

            updateMatchCard(card, match);
        });

        /* Tambahkan pertandingan baru tanpa rebuild seluruh schedule. */
        const existingIds = new Set();

        box.querySelectorAll(".rbtv-card").forEach(function (card) {
            existingIds.add(
                String(
                    card.getAttribute("data-match-id") ||
                    ""
                )
            );
        });

        const totalBox =
            box.querySelector(".rbtv-total");

        matches.forEach(function (match) {

            const id =
                rbtvMatchKey(match);

            if (existingIds.has(id)) {
                return;
            }

            const temp =
                document.createElement("div");

            temp.innerHTML =
                renderMatch(match).trim();

            const newCard =
                temp.firstElementChild;

            if (!newCard) {
                return;
            }

            if (totalBox) {
                box.insertBefore(
                    newCard,
                    totalBox
                );
            } else {
                box.appendChild(newCard);
            }
        });

        /* Urutkan ulang hanya card-nya, bukan seluruh #rbtvSchedule. */
        const cards =
            Array.from(
                box.querySelectorAll(".rbtv-card")
            );

        cards.sort(function (a, b) {

            const aId =
                String(
                    a.getAttribute("data-match-id") ||
                    ""
                );

            const bId =
                String(
                    b.getAttribute("data-match-id") ||
                    ""
                );

            const aMatch =
                incoming.get(aId);

            const bMatch =
                incoming.get(bId);

            return (
                Number(aMatch && aMatch.date || 0) -
                Number(bMatch && bMatch.date || 0)
            );
        });

        const total =
            box.querySelector(".rbtv-total");

        cards.forEach(function (card) {
            if (total) {
                box.insertBefore(card, total);
            } else {
                box.appendChild(card);
            }
        });

        if (total) {
            total.textContent =
                "Total pertandingan: " +
                matches.length;
        }

        /* Jika semua pertandingan habis, tampilkan empty state. */
        if (!matches.length) {

            const totalOld =
                box.querySelector(".rbtv-total");

            if (totalOld) {
                totalOld.remove();
            }

            if (!box.querySelector(".rbtv-empty")) {
                const empty =
                    document.createElement("div");

                empty.className =
                    "rbtv-empty";

                empty.textContent =
                    "Tidak ada pertandingan ditemukan.";

                box.appendChild(empty);
            }
        } else {

            const empty =
                box.querySelector(".rbtv-empty");

            if (empty) {
                empty.remove();
            }
        }
    }

    function updateMatchCard(card, match) {

        const status =
            getStatus(match);

        card.classList.remove(
            "live",
            "upcoming",
            "waiting"
        );

        card.classList.add(
            status.className
        );

        const statusEl =
            card.querySelector(".rbtv-status");

        if (statusEl) {
            statusEl.className =
                "rbtv-status " +
                status.className;

            statusEl.textContent =
                status.text;
        }

        const timeEls =
            card.querySelectorAll(".rbtv-time");

        timeEls.forEach(function (el) {
            el.textContent =
                formatTime(match.date);
        });

        const homeNameEl =
            card.querySelector(".rbtv-team.home .rbtv-team-name");

        const awayNameEl =
            card.querySelector(".rbtv-team.away .rbtv-team-name");

        if (homeNameEl) {
            homeNameEl.textContent =
                getEnglishTeamName(match.homeName || "Home");
        }

        if (awayNameEl) {
            awayNameEl.textContent =
                getEnglishTeamName(match.awayName || "Away");
        }

        const leagueEl =
            card.querySelector(".rbtv-league");

        if (leagueEl) {
            leagueEl.textContent =
                getEnglishCompetition(match);
        }

        const center =
            card.querySelector(".rbtv-center");

        if (center) {

            const oldScore =
                center.querySelector(".rbtv-score");

            const oldVs =
                center.querySelector(".rbtv-vs");

            const liveScore =
                getMatchScore(match);

            /*
             * Auto-update hanya mengubah skor kalau API
             * benar-benar mengirim skor terbaru.
             * Jangan mengganti skor menjadi VS hanya karena
             * response sesaat tidak membawa field score.
             */
            if (oldScore) {

                if (liveScore) {
                    oldScore.textContent =
                        liveScore;
                }

            } else if (oldVs) {

                if (liveScore) {
                    const score =
                        document.createElement("div");

                    score.className =
                        "rbtv-score";

                    score.textContent =
                        liveScore;

                    oldVs.replaceWith(score);
                }
            }
        }

        const countdown =
            card.querySelector(".rbtv-countdown");

        if (countdown) {
            countdown.setAttribute(
                "data-kickoff",
                String(Number(match.date || 0))
            );
        }

        /* Update server list hanya jika panel server sedang terbuka. */
        const serverPanel =
            card.querySelector(".rbtv-server-panel");

        if (serverPanel) {
            refreshOpenServerList(
                card,
                match
            );
        }
    }

    async function refreshOpenServerList(card, match) {

        const serverBox =
            card.querySelector(".rbtv-servers");

        if (!serverBox) {
            return;
        }

        try {

            const streams =
                await fetchRBTV(match);

            if (!streams.length) {
                return;
            }

            const serverPanel =
                serverBox.querySelector(
                    ".rbtv-server-panel"
                );

            if (!serverPanel) {
                return;
            }

            const list =
                serverPanel.querySelector(
                    ".rbtv-server-list"
                );

            if (!list) {
                return;
            }

            list.innerHTML =
                streams.map(function (stream, index) {

                    return `
                        <button
                            class="rbtv-watch"
                            type="button"
                            onclick="RBTVWatch(this,'${idSafe(match.id)}','${idSafe(stream.id)}')"
                        >
                            ${esc(
                                cleanRBTVServerName(
                                    stream.label,
                                    index
                                )
                            )}
                        </button>
                    `;

                }).join("");

        } catch (error) {

            console.warn(
                "SERVER LIST AUTO UPDATE ERROR:",
                match.id,
                error
            );
        }
    }

    function startAutoUpdate() {

        if (rbtvAutoUpdateTimer) {
            clearInterval(
                rbtvAutoUpdateTimer
            );
        }

        /*
         * Cek API otomatis setiap 30 detik.
         */
        rbtvAutoUpdateTimer =
            setInterval(
                autoUpdateSchedule,
                30000
            );
    }

    async function fetchMatches() {

        const result = await postAPI({
            action: "live",
            sportType: SPORT_TYPE,
            date: Date.now()
        });

        console.log(
            "========== RBTV RESULT =========="
        );
        console.log(result);

        /*
         * API kadang dapat membungkus data di dalam data.
         * Terima beberapa bentuk response yang umum, tetapi
         * jangan menganggap response kosong sebagai jadwal kosong.
         */
        let matches = [];

        if (Array.isArray(result)) {
            matches = result;
        } else if (result && typeof result === "object") {
            if (Array.isArray(result.matches)) {
                matches = result.matches;
            } else if (result.data && Array.isArray(result.data.matches)) {
                matches = result.data.matches;
            } else if (Array.isArray(result.data)) {
                matches = result.data;
            } else if (result.result && Array.isArray(result.result.matches)) {
                matches = result.result.matches;
            } else {
                const keys = Object.keys(result);
                throw new Error(
                    "Struktur response API tidak dikenali. Keys: " +
                    keys.join(", ") +
                    ". Periksa log RBTV RESULT untuk melihat response lengkap."
                );
            }
        } else {
            throw new Error(
                "Response API tidak valid: " +
                (result === null ? "null" : typeof result)
            );
        }

        matches = matches.filter(function (match) {

            if (!match || typeof match !== "object") {
                return false;
            }

            if (
                String(match.sportType || SPORT_TYPE) !== SPORT_TYPE
            ) {
                return false;
            }

            const status =
                String(match.status || "").toLowerCase();

            const matchTime =
                Number(match.date || 0);

            const isLive =
                status === "live" ||
                status === "playing" ||
                status === "ongoing";

            // LIVE tetap tampil walaupun waktu kickoff sudah lewat.
            if (isLive) {
                return true;
            }

            // Pertandingan yang sudah lewat dan bukan LIVE dihapus.
            if (
                Number.isFinite(matchTime) &&
                matchTime > 0 &&
                matchTime <= Date.now()
            ) {
                return false;
            }

            return true;
        });

        const unique = new Map();

        matches.forEach(function (match) {
            const id = String(
                match.id ||
                (
                    String(match.homeName || "") +
                    "-" +
                    String(match.awayName || "") +
                    "-" +
                    String(match.date || "")
                )
            );

            if (!unique.has(id)) {
                unique.set(id, match);
            }
        });

        matches = Array.from(unique.values());

        matches.sort(function (a, b) {
            return Number(a.date || 0) -
                   Number(b.date || 0);
        });

        console.log("RBTV PARSED MATCHES:", matches.length);

        return matches;
    }

    async function fetchRBTV(match) {

        function extractStreams(result, action) {

            const found = [];

            function addStream(stream, index) {

                if (!stream) {
                    return;
                }

                let url =
                    stream.url ||
                    stream.streamUrl ||
                    stream.playUrl ||
                    stream.play_url ||
                    stream.m3u8 ||
                    stream.hls ||
                    stream.src ||
                    stream.sourceUrl ||
                    "";

                if (!url) {
                    return;
                }

                if (typeof url !== "string") {
                    return;
                }

                url = url.trim();

                if (!url) {
                    return;
                }

                const label =
                    stream.label ||
                    stream.name ||
                    stream.title ||
                    stream.channel ||
                    (action.toUpperCase() + " " + (index + 1));

                /*
                 * DETAIL sering mengirim beberapa varian dari
                 * stream yang sama, misalnya:
                 *   - ...-hls
                 *   - ...-backup0
                 *   - ...-alt
                 *   - ...-main
                 *
                 * Simpan satu sumber utama saja untuk base stream
                 * yang sama. Sumber dari action lain tetap diproses.
                 */
                let detailBaseId = "";

                if (action === "detail") {
                    detailBaseId = String(
                        stream.id ||
                        stream.streamId ||
                        label
                    )
                        .trim()
                        .toLowerCase()
                        .replace(/-(backup\\d+|alternate|alt|main|hls)$/i, "");
                }

                found.push({
                    id:
                        stream.id ||
                        stream.streamId ||
                        (action + "-" + index),
                    label:
                        label,
                    url:
                        url,
                    sourceAction:
                        action,
                    detailBaseId:
                        detailBaseId
                });
            }

            if (Array.isArray(result)) {

                result.forEach(function (stream, index) {
                    addStream(stream, index);
                });

            } else if (
                result &&
                Array.isArray(result.streams)
            ) {

                result.streams.forEach(function (stream, index) {
                    addStream(stream, index);
                });

            } else if (
                result &&
                result.match &&
                Array.isArray(result.match.sources)
            ) {

                result.match.sources.forEach(function (stream, index) {
                    addStream(stream, index);
                });

            } else if (
                result &&
                result.data &&
                Array.isArray(result.data.streams)
            ) {

                result.data.streams.forEach(function (stream, index) {
                    addStream(stream, index);
                });

            } else if (
                result &&
                result.data &&
                Array.isArray(result.data.sources)
            ) {

                result.data.sources.forEach(function (stream, index) {
                    addStream(stream, index);
                });

            } else if (
                result &&
                Array.isArray(result.sources)
            ) {

                result.sources.forEach(function (stream, index) {
                    addStream(stream, index);
                });
            }

            return found;
        }


        const basePayload = {
            matchId:
                match.id,
            sportType:
                match.sportType ||
                SPORT_TYPE,
            date:
                match.date,
            home:
                match.homeName || "",
            away:
                match.awayName || ""
        };

        // Urutan sumber setelah RBTV: MITOM, SPORTSONLINE, XOILAC, 90PHUT.
        const actions = [
            "mitom",
            "sportsonline",
            "xoilac",
            "90phut"
        ];

        console.log(
            "========== RBTV DETAIL FIRST =========="
        );

        let detailResult = null;

        try {
            detailResult = await postAPI({
                action: "detail",
                matchId: match.id,
                sportType: match.sportType || SPORT_TYPE,
                date: match.date
            });

            console.log(
                "========== RBTV DETAIL RESULT =========="
            );
            console.log(detailResult);

        } catch (error) {
            console.warn(
                "RBTV DETAIL REQUEST FAILED:",
                error
            );
        }

        const detailMatch =
            detailResult && detailResult.match
                ? detailResult.match
                : {};

        // Ambil ID ruang Socolive dari detail.sources.
        // ID utama dan ID ruang adalah ID berbeda, jadi dicoba satu per satu.
        const sourceIds = Array.isArray(detailMatch.sources)
            ? detailMatch.sources
                .filter(function (source) {
                    return (
                        source &&
                        String(source.source || "").toLowerCase() === "socolive" &&
                        source.id
                    );
                })
                .map(function (source) {
                    return String(source.id);
                })
            : [];

        const rbtvCandidateIds = Array.from(new Set([
            String(match.id || ""),
            ...sourceIds
        ].filter(Boolean)));

        console.log(
            "========== RBTV CANDIDATE IDS =========="
        );
        console.log(rbtvCandidateIds);

        // Request RBTV untuk ID utama dan setiap ID ruang Socolive.
        // Promise.allSettled menjaga agar satu ID yang gagal tidak menggagalkan sumber lain.
        const rbtvRequests = rbtvCandidateIds.map(function (candidateId) {

            return postAPI({
                action: "rbtv",
                matchId: candidateId,
                sportType: match.sportType || SPORT_TYPE,
                date: match.date,
                home: match.homeName || "",
                away: match.awayName || ""
            }).then(function (result) {

                console.log(
                    "========== RBTV RESULT FOR ID =========="
                );
                console.log({
                    requestedMatchId: candidateId,
                    result: result
                });

                return {
                    action: "rbtv",
                    result: result
                };
            });
        });

        const requests = actions.map(function (action) {

            let payload = Object.assign({}, basePayload, {
                action: action
            });

            if (
                action === "xoilac" ||
                action === "90phut" ||
                action === "mitom"
            ) {
                payload = {
                    action: action,
                    home: match.homeName || "",
                    away: match.awayName || "",
                    date: match.date
                };
            }

            if (action === "sportsonline") {
                payload = {
                    action: action,
                    home: match.homeName || "",
                    away: match.awayName || "",
                    date: match.date,
                    matchId: match.id
                };
            }

            return postAPI(payload)
                .then(function (result) {

                    console.log(
                        "========== RBTV " +
                        action.toUpperCase() +
                        " RESULT =========="
                    );

                    console.log(result);

                    return {
                        action: action,
                        result: result
                    };
                });
        });

        // Urutan penggabungan menentukan urutan tombol server:
        // RBTV -> MITOM -> SPORTSONLINE -> DETAIL -> XOILAC -> 90PHUT.
        const settled = await Promise.allSettled([
            ...rbtvRequests,
            requests[0], // mitom
            requests[1], // sportsonline
            Promise.resolve({
                action: "detail",
                result: detailResult
            }),
            requests[2], // xoilac
            requests[3]  // 90phut
        ]);

        const allStreams = [];

        settled.forEach(function (item) {

            if (
                item.status !== "fulfilled" ||
                !item.value
            ) {
                return;
            }

            const streams =
                extractStreams(
                    item.value.result,
                    item.value.action
                );

            streams.forEach(function (stream) {
                allStreams.push(stream);
            });
        });

        const unique = new Map();
        const detailBases = new Set();

        allStreams.forEach(function (stream) {

            const urlKey =
                String(stream.url || "")
                    .trim()
                    .toLowerCase();

            if (!urlKey) {
                return;
            }

            /*
             * DETAIL:
             * satu base stream hanya boleh masuk sekali.
             * Contoh hls/backup/alt/main dari ColaTV
             * dianggap satu sumber yang sama.
             */
            if (
                stream.sourceAction === "detail" &&
                stream.detailBaseId
            ) {
                if (detailBases.has(stream.detailBaseId)) {
                    return;
                }

                detailBases.add(
                    stream.detailBaseId
                );
            }

            if (!unique.has(urlKey)) {
                unique.set(urlKey, stream);
            }
        });

        const streams =
            Array.from(
                unique.values()
            );

        console.log(
            "========== RBTV COMBINED STREAMS =========="
        );

        console.log({
            total:
                streams.length,
            streams:
                streams
        });

        return streams;
    }

   

async function resolveRBTVStream(match, stream) {
    console.log("========== RBTV ORIGINAL STREAM ==========");
    console.log("STREAM OBJECT:", stream);

    let rawUrl = String(
        stream.url ||
        stream.streamUrl ||
        stream.playUrl ||
        stream.link ||
        ""
    ).trim();

    if (!rawUrl) {
        throw new Error(
            "Rakettv tidak mengembalikan URL stream. Periksa STREAM OBJECT di console."
        );
    }

    // Normalisasi URL asli terlebih dahulu.
    let originalUrl;

    try {
        if (rawUrl.startsWith("//")) {
            rawUrl = "https:" + rawUrl;
        } else if (!/^https?:\/\//i.test(rawUrl)) {
            rawUrl = rawUrl.startsWith("/")
                ? "https://www.rakettv.win" + rawUrl
                : "https://www.rakettv.win/" + rawUrl;
        }

        originalUrl = new URL(rawUrl);
    } catch (error) {
        console.error("INVALID STREAM VALUE:", rawUrl, error);
        throw new Error("Invalid stream URL: " + rawUrl);
    }

    const workerOrigin = new URL(API).origin;
    let playableUrl = "";

    // Jika API sudah mengembalikan URL Worker, pertahankan.
    // JANGAN mengubah hostname Worker kembali ke Rakettv.
    if (originalUrl.origin === workerOrigin) {
        playableUrl = originalUrl.href;
    } else {
        const originalHost = originalUrl.hostname.toLowerCase();
        const allowedHosts = [
            "www.rakettv.win",
            "rakettv.win",
            "stream.rakettv.win"
        ];

        // URL stream Rakettv harus selalu melalui proxy Worker.
        if (
            allowedHosts.includes(originalHost) ||
            originalUrl.pathname.startsWith("/api/sp/")
        ) {
            const proxyUrl = new URL(
                originalUrl.pathname + originalUrl.search,
                workerOrigin
            );

            proxyUrl.searchParams.set(
                "__rbtv_host",
                allowedHosts.includes(originalHost)
                    ? originalHost
                    : "www.rakettv.win"
            );

            playableUrl = proxyUrl.href;
        } else {
            // Host eksternal yang tidak dikenal tidak dipaksakan
            // ke proxy Rakettv.
            playableUrl = originalUrl.href;
        }
    }

    console.log("RBTV ORIGINAL PLAY URL:", originalUrl.href);
    console.log("RBTV PROXY PLAY URL:", playableUrl);

    const detected = await detectStreamType(playableUrl);

    return {
        url: detected.url,
        type: detected.type,
        proxiedUrl: playableUrl !== originalUrl.href
            ? playableUrl
            : "",
        originalUrl: originalUrl.href
    };
}

    async function detectStreamType(url) {

        /*
         * Cek ekstensi URL terlebih dahulu.
         * RaketTV biasanya sudah mengembalikan URL .m3u8/.flv,
         * sehingga tidak perlu fetch kedua hanya untuk mendeteksi
         * tipe stream.
         */
        if (/\.m3u8(\?|$)/i.test(url)) {

            return {
                url: url,
                type: "hls"
            };

        }

        if (/\.flv(\?|$)/i.test(url)) {

            return {
                url: url,
                type: "flv"
            };

        }

        const controller =
            new AbortController();

        const timeout =
            setTimeout(function () {
                controller.abort();
            }, 10000);

        try {

            const response =
                await fetch(url, {
                    signal:
                        controller.signal,
                    cache:
                        "no-store"
                });

            if (!response.ok) {

                throw new Error(
                    "Stream HTTP " +
                    response.status
                );
            }

            const contentType =
                String(
                    response.headers.get(
                        "content-type"
                    ) || ""
                ).toLowerCase();

            if (
                contentType.indexOf(
                    "flv"
                ) !== -1
            ) {

                return {
                    url: url,
                    type: "flv"
                };

            }

            if (
                contentType.indexOf(
                    "mpegurl"
                ) !== -1 ||
                contentType.indexOf(
                    "vnd.apple.mpegurl"
                ) !== -1
            ) {

                return {
                    url: url,
                    type: "hls"
                };

            }

            if (
                contentType.indexOf(
                    "video/"
                ) === 0
            ) {

                return {
                    url: url,
                    type: "video"
                };

            }

            return {
                url: playableFallbackUrl(url),
                type: "hls"
            };

        } catch (error) {

            console.warn(
                "STREAM DETECT WARNING:",
                error
            );

            return {
                url: url,
                type:
                    /\.flv(\?|$)/i.test(url)
                        ? "flv"
                        : "hls"
            };

        } finally {

            clearTimeout(timeout);

        }
    }

    function playableFallbackUrl(url) {
        return url;
    }

    let currentRBTVPlayer = null;
    let currentRBTVPlayerType = "";

    function ensurePlayerLibraries(type) {

        if (
            type === "hls" &&
            window.Hls
        ) {
            return Promise.resolve();
        }

        if (
            type === "flv" &&
            window.mpegts
        ) {
            return Promise.resolve();
        }

        return new Promise(function (resolve, reject) {

            const script =
                document.createElement(
                    "script"
                );

            if (type === "hls") {

                script.src =
                    "https://cdn.jsdelivr.net/npm/hls.js@1.6.2/dist/hls.min.js";

            } else {

                script.src =
                    "https://cdn.jsdelivr.net/npm/mpegts.js@1.7.3/dist/mpegts.min.js";

            }

            script.onload =
                function () {
                    resolve();
                };

            script.onerror =
                function () {
                    reject(
                        new Error(
                            "Player library gagal dimuat"
                        )
                    );
                };

            document.head.appendChild(
                script
            );
        });
    }

    function stopCurrentRBTVPlayer() {

        try {

            if (
                currentRBTVPlayer
            ) {

                if (
                    typeof currentRBTVPlayer.destroy ===
                    "function"
                ) {

                    currentRBTVPlayer.destroy();

                } else if (
                    typeof currentRBTVPlayer.unload ===
                    "function"
                ) {

                    currentRBTVPlayer.unload();

                } else if (
                    typeof currentRBTVPlayer.pause ===
                    "function"
                ) {

                    currentRBTVPlayer.pause();
                }

            }

        } catch (error) {

            console.warn(
                "PLAYER CLEANUP:",
                error
            );
        }

        currentRBTVPlayer = null;
        currentRBTVPlayerType = "";
    }

    async function playRBTVInMainTV(
        resolved,
        match,
        stream
    ) {

        const tv =
            document.getElementById(
                "tv"
            );

        if (!tv) {

            throw new Error(
                "#tv tidak ditemukan"
            );
        }

        stopCurrentRBTVPlayer();

        tv.innerHTML = `
            <video
                id="rbtvMainPlayer"
                controls
                playsinline
                preload="auto"
                style="
                    width:100%;
                    height:100%;
                    display:block;
                    background:#000;
                "
            ></video>
        `;

        const video =
            document.getElementById(
                "rbtvMainPlayer"
            );

        if (!video) {
            throw new Error(
                "Video element gagal dibuat"
            );
        }

        if (
            resolved.type ===
            "hls"
        ) {

            await ensurePlayerLibraries(
                "hls"
            );

            if (
                window.Hls &&
                window.Hls.isSupported()
            ) {

                const hls =
                    new window.Hls({
                        enableWorker: true,
                        lowLatencyMode: true
                    });

                currentRBTVPlayer =
                    hls;

                currentRBTVPlayerType =
                    "hls";

                hls.on(
                    window.Hls.Events.ERROR,
                    function (
                        event,
                        data
                    ) {

                        console.error(
                            "HLS ERROR:",
                            data
                        );

                        if (
                            data &&
                            data.fatal
                        ) {

                            if (
                                data.type ===
                                window.Hls.ErrorTypes
                                    .NETWORK_ERROR
                            ) {

                                console.warn(
                                    "HLS network error, retry..."
                                );

                                try {
                                    hls.startLoad();
                                } catch (e) {}

                            } else if (
                                data.type ===
                                window.Hls.ErrorTypes
                                    .MEDIA_ERROR
                            ) {

                                try {
                                    hls.recoverMediaError();
                                } catch (e) {}

                            } else {

                                stopCurrentRBTVPlayer();

                                video.src =
                                    resolved.url;

                                video.play()
                                    .catch(
                                        function () {}
                                    );
                            }
                        }
                    }
                );

                hls.loadSource(
                    resolved.url
                );

                hls.attachMedia(
                    video
                );

                hls.on(
                    window.Hls.Events.MANIFEST_PARSED,
                    function () {

                        video.play()
                            .catch(
                                function () {}
                            );
                    }
                );

                console.log(
                    "PLAYING HLS:",
                    resolved.url
                );

                return;
            }

            if (
                video.canPlayType(
                    "application/vnd.apple.mpegurl"
                )
            ) {

                currentRBTVPlayer =
                    video;

                currentRBTVPlayerType =
                    "native-hls";

                video.src =
                    resolved.url;

                video.addEventListener(
                    "loadedmetadata",
                    function () {

                        video.play()
                            .catch(
                                function () {}
                            );

                    },
                    {
                        once: true
                    }
                );

                console.log(
                    "RBTV PLAYING NATIVE HLS:",
                    resolved.url
                );

                return;
            }

            throw new Error(
                "Browser tidak mendukung HLS"
            );
        }

        if (
            resolved.type ===
            "flv"
        ) {

            await ensurePlayerLibraries(
                "flv"
            );

            if (
                window.mpegts &&
                window.mpegts.isSupported()
            ) {

                const player =
                    window.mpegts.createPlayer({
                        type: "flv",
                        url: resolved.url,
                        isLive: true
                    });

                currentRBTVPlayer =
                    player;

                currentRBTVPlayerType =
                    "flv";

                player.attachMediaElement(
                    video
                );

                player.load();

                player.play()
                    .catch(
                        function () {}
                    );

                console.log(
                    "RBTV PLAYING FLV:",
                    resolved.url
                );

                return;
            }

            throw new Error(
                "Browser tidak mendukung FLV player"
            );
        }

        currentRBTVPlayer =
            video;

        currentRBTVPlayerType =
            "video";

        video.src =
            resolved.url;

        video.play()
            .catch(
                function () {}
            );

        console.log(
            "RBTV PLAYING VIDEO:",
            resolved.url
        );
    }

    async function watchRBTV(
        button,
        matchId,
        streamId
    ) {

        if (
            !streamId &&
            button.classList.contains("rbtv-close")
        ) {

            const serverBox =
                button.closest(
                    ".rbtv-servers"
                );

            const panel =
                serverBox &&
                serverBox.querySelector(
                    ".rbtv-server-panel"
                );

            if (panel) {
                panel.remove();
            }

            button.classList.remove(
                "rbtv-close"
            );

            button.textContent =
                "WATCH LIVE";

            return;
        }

        const match =
            allMatches.find(
                function (item) {
                    return (
                        String(item.id) ===
                        String(matchId)
                    );
                }
            );

        if (!match) {
            return;
        }

        if (!streamId) {

            button.classList.add(
                "loading"
            );

            button.textContent =
                "LOAD...";

            try {

                const streams =
                    await fetchRBTV(
                        match
                    );

                const serverBox =
                    button.closest(
                        ".rbtv-servers"
                    );

                if (
                    !serverBox
                ) {

                    throw new Error(
                        "Server container tidak ditemukan"
                    );
                }

                if (
                    !streams.length
                ) {

                    button.textContent =
                        "NOT STARTED";

                    setTimeout(
                        function () {

                            button.textContent =
                                "WATCH LIVE";

                            button.classList.remove(
                                "loading"
                            );

                        },
                        2000
                    );

                    return;
                }

                const serverButtons =
                    streams.map(
                        function (
                            stream,
                            index
                        ) {

                            const safeMatchId =
                                idSafe(
                                    match.id
                                );

                            const safeStreamId =
                                idSafe(
                                    stream.id
                                );

                            return `
                                <button
                                    class="rbtv-watch"
                                    type="button"
                                    onclick="RBTVWatch(this,'${safeMatchId}','${safeStreamId}')"
                                >
                                    ${esc(
                                        cleanRBTVServerName(
                                            stream.label,
                                            index
                                        )
                                    )}
                                </button>
                            `;

                        }
                    ).join("");

                const oldPanel =
                    serverBox.querySelector(
                        ".rbtv-server-panel"
                    );

                if (oldPanel) {
                    oldPanel.remove();
                }

                const serverPanel =
                    document.createElement(
                        "div"
                    );

                serverPanel.className =
                    "rbtv-server-panel";

                serverPanel.innerHTML = `
                    <div class="rbtv-server-title">
                        LIVE SERVER:
                    </div>

                    <div class="rbtv-server-list">
                        ${serverButtons}
                    </div>
                `;

                serverBox.appendChild(
                    serverPanel
                );

                button.classList.remove(
                    "loading"
                );

                button.classList.add(
                    "rbtv-close"
                );

                button.textContent =
                    "CLOSE";

                console.log(
                    "========== RBTV SERVERS =========="
                );

                console.log(
                    streams
                );

                return;

            } catch (error) {

                console.error(
                    "RBTV SERVER LIST ERROR:",
                    error
                );

                button.textContent =
                    "ERROR";

                setTimeout(
                    function () {

                        button.textContent =
                            "WATCH LIVE";

                        button.classList.remove(
                            "loading"
                        );

                    },
                    2000
                );

                return;
            }
        }

        button.classList.add(
            "loading"
        );

        button.textContent =
            "WAIT...";

        try {

            const streams =
                await fetchRBTV(
                    match
                );

            if (!streams.length) {

                button.textContent =
                    "NO STREAM";

                setTimeout(
                    function () {

                        button.classList.remove(
                            "loading"
                        );

                        button.textContent =
                            "WATCH LIVE";

                    },
                    2000
                );

                return;
            }

            let streamIndex = -1;

            let stream =
                streams.find(
                    function (item, index) {

                        if (
                            String(
                                item.id
                            ) ===
                            String(
                                streamId
                            )
                        ) {
                            streamIndex = index;
                            return true;
                        }

                        return false;

                    }
                );

            if (!stream) {

                throw new Error(
                    "Server tidak ditemukan"
                );
            }

            console.log(
                "========== RBTV PLAY =========="
            );

            console.log({
                match:
                    match,

                stream:
                    stream
            });

            button.textContent =
                "WAIT...";

            const resolved =
                await resolveRBTVStream(
                    match,
                    stream
                );

            console.log(
                "========== RBTV PLAYABLE =========="
            );

            console.log(
                resolved
            );

            window.dispatchEvent(
                new CustomEvent(
                    "rbtvWatch",
                    {
                        detail: {
                            url:
                                resolved.url,

                            originalUrl:
                                resolved.originalUrl,

                            proxiedUrl:
                                resolved.proxiedUrl,

                            type:
                                resolved.type,

                            name:
                                stream.label ||
                                "WATCH LIVE",

                            streamId:
                                stream.id,

                            match:
                                match
                        }
                    }
                )
            );

            if (
                typeof window.playStream ===
                "function"
            ) {

                try {

                    window.playStream(
                        resolved.url
                    );

                } catch (
                    playError
                ) {

                    console.warn(
                        "window.playStream gagal, gunakan player RBTV:",
                        playError
                    );
                }
            }

            await playRBTVInMainTV(
                resolved,
                match,
                stream
            );

            button.classList.remove(
                "loading"
            );

            button.textContent =
                cleanRBTVServerName(
                    stream.label,
                    streamIndex
                );

        } catch (error) {

            console.error(
                "========== RBTV PLAYER ERROR ==========",
                error
            );

            button.textContent =
                "ERROR";

            setTimeout(
                function () {

                    button.classList.remove(
                        "loading"
                    );

                    button.textContent =
                        "WATCH LIVE";

                },
                2500
            );
        }
    }

    window.RBTVWatch =
        watchRBTV;

    function toolbar() {

    const toolbarDate =
        new Intl.DateTimeFormat("en-US", {
            timeZone: TIME_ZONE,
            weekday: "long",
            month: "long",
            day: "2-digit",
            year: "numeric"
        }).format(new Date());

    return `
        <div class="rbtv-toolbar">

            <div class="rbtv-toolbar-date">
                ${esc(toolbarDate)}
            </div>

            <input
                id="rbtvSearch"
                class="rbtv-search"
                type="text"
                placeholder="Search match..."
                autocomplete="off"
                value="${esc(searchKeyword)}"
            >

            <button
                id="rbtvUpdate"
                class="rbtv-update"
                type="button"
            >
                ↻ UPDATE
            </button>

        </div>
    `;
}
    function getEnglishCompetition(match) {

        if (!match) {
            return "Football";
        }

        /*
         * Gunakan field kompetisi berbahasa Inggris jika API
         * memang menyediakannya. Jangan mengubah nama tim.
         */
        const englishField =
            match.competitionName ||
            match.competition ||
            match.leagueName ||
            match.league_en ||
            match.category_en;

        if (englishField) {
            return String(englishField);
        }

        let value =
            String(
                match.league ||
                match.category ||
                "Football"
            ).trim();

        /*
         * Nama kompetisi yang sering dikirim dalam bahasa Vietnam.
         * Hanya field kompetisi yang diterjemahkan; home/away tetap asli.
         */
        const exactMap = {
            "Giải Bóng đá Hạng Nhất Quốc Gia Việt Nam":
                "Vietnam National First Division",

            "Giải Bóng đá Vô địch Quốc gia Việt Nam":
                "Vietnam National Football Championship",

            "Giải Bóng đá Cúp Quốc gia Việt Nam":
                "Vietnam National Cup",

            "Giải Bóng đá Vô địch U19 Quốc gia Việt Nam":
                "Vietnam National U19 Championship",

            "Giải Bóng đá Vô địch U21 Quốc gia Việt Nam":
                "Vietnam National U21 Championship",

            "Giải Bóng đá Vô địch U23 Quốc gia Việt Nam":
                "Vietnam National U23 Championship",

            "Giải vô địch Champions Elite":
                "AFC Champions League Elite",

            "AFC Giải vô địch Champions Elite":
                "AFC Champions League Elite",

            "Giải vô địch Champions League Two":
                "AFC Champions League Two",

            "AFC Giải vô địch Champions League Two":
                "AFC Champions League Two"
        };

        if (exactMap[value]) {
            return exactMap[value];
        }

        /*
         * Fallback sederhana untuk variasi penulisan yang masih
         * mengandung istilah Vietnam yang sama.
         */
        const replacements = [
            /* Common country/competition combinations */
            [/Cúp\s+Quốc\s+gia\s+Ba\s+Lan/gi,
                "Polish Cup"],
            [/Cúp\s+Quốc\s+gia\s+Việt\s+Nam/gi,
                "Vietnam National Cup"],
            [/Cúp\s+Quốc\s+gia\s+Indonesia/gi,
                "Indonesian Cup"],
            [/Cúp\s+Quốc\s+gia\s+Thái\s+Lan/gi,
                "Thai Cup"],
            [/Cúp\s+Quốc\s+gia\s+Nhật\s+Bản/gi,
                "Japanese Cup"],
            [/Cúp\s+Quốc\s+gia\s+Hàn\s+Quốc/gi,
                "South Korean Cup"],
            [/Cúp\s+Quốc\s+gia\s+Trung\s+Quốc/gi,
                "Chinese Cup"],
            [/Cúp\s+Quốc\s+gia\s+Malaysia/gi,
                "Malaysian Cup"],
            [/Cúp\s+Quốc\s+gia\s+Singapore/gi,
                "Singapore Cup"],
            [/Cúp\s+Quốc\s+gia\s+Philippines/gi,
                "Philippines Cup"],
            [/Cúp\s+Quốc\s+gia\s+Campuchia/gi,
                "Cambodian Cup"],
            [/Cúp\s+Quốc\s+gia\s+Lào/gi,
                "Lao Cup"],
            [/Cúp\s+Quốc\s+gia\s+Myanmar/gi,
                "Myanmar Cup"],
            [/Cúp\s+Quốc\s+gia\s+Úc/gi,
                "Australian Cup"],
            [/Cúp\s+Quốc\s+gia\s+Pháp/gi,
                "French Cup"],
            [/Cúp\s+Quốc\s+gia\s+Đức/gi,
                "German Cup"],
            [/Cúp\s+Quốc\s+gia\s+Ý/gi,
                "Italian Cup"],
            [/Cúp\s+Quốc\s+gia\s+Tây\s+Ban\s+Nha/gi,
                "Spanish Cup"],
            [/Cúp\s+Quốc\s+gia\s+Anh/gi,
                "English Cup"],
            [/Cúp\s+Quốc\s+gia\s+Bồ\s+Đào\s+Nha/gi,
                "Portuguese Cup"],
            [/Cúp\s+Quốc\s+gia\s+Hà\s+Lan/gi,
                "Dutch Cup"],
            [/Cúp\s+Quốc\s+gia\s+Bỉ/gi,
                "Belgian Cup"],
            [/Cúp\s+Quốc\s+gia\s+Thổ\s+Nhĩ\s+Kỳ/gi,
                "Turkish Cup"],
            [/Cúp\s+Quốc\s+gia\s+Hy\s+Lạp/gi,
                "Greek Cup"],
            [/Cúp\s+Quốc\s+gia\s+Nga/gi,
                "Russian Cup"],
            [/Cúp\s+Quốc\s+gia\s+Ukraina/gi,
                "Ukrainian Cup"],
            [/Cúp\s+Quốc\s+gia\s+Mỹ/gi,
                "US Open Cup"],
            [/Cúp\s+Quốc\s+gia\s+Mexico/gi,
                "Mexican Cup"],
            [/Cúp\s+Quốc\s+gia\s+Brazil/gi,
                "Brazilian Cup"],
            [/Cúp\s+Quốc\s+gia\s+Argentina/gi,
                "Argentine Cup"],

            /* Common country names */
            [/Ba\s+Lan/gi, "Poland"],
            [/Việt\s+Nam/gi, "Vietnam"],
            [/Thái\s+Lan/gi, "Thailand"],
            [/Nhật\s+Bản/gi, "Japan"],
            [/Hàn\s+Quốc/gi, "South Korea"],
            [/Trung\s+Quốc/gi, "China"],
            [/Indonesia/gi, "Indonesia"],
            [/Malaysia/gi, "Malaysia"],
            [/Singapore/gi, "Singapore"],
            [/Philippines/gi, "Philippines"],
            [/Campuchia/gi, "Cambodia"],
            [/Lào/gi, "Laos"],
            [/Úc/gi, "Australia"],
            [/Pháp/gi, "France"],
            [/Đức/gi, "Germany"],
            [/Ý/gi, "Italy"],
            [/Tây\s+Ban\s+Nha/gi, "Spain"],
            [/Anh/gi, "England"],
            [/Bồ\s+Đào\s+Nha/gi, "Portugal"],
            [/Hà\s+Lan/gi, "Netherlands"],
            [/Bỉ/gi, "Belgium"],
            [/Thổ\s+Nhĩ\s+Kỳ/gi, "Turkey"],
            [/Hy\s+Lạp/gi, "Greece"],
            [/Nga/gi, "Russia"],
            [/Ukraina/gi, "Ukraine"],
            [/Mỹ/gi, "USA"],
            [/Mexico/gi, "Mexico"],
            [/Brazil/gi, "Brazil"],
            [/Argentina/gi, "Argentina"],

            /* Vietnam competition phrases */
            [/Giải\s+Bóng\s+đá\s+Hạng\s+Nhất\s+Quốc\s+Gia\s+Việt\s+Nam/gi,
                "Vietnam National First Division"],

            [/Giải\s+Bóng\s+đá\s+Hạng\s+Nhì\s+Quốc\s+Gia\s+Việt\s+Nam/gi,
                "Vietnam National Second Division"],

            [/Giải\s+Bóng\s+đá\s+Hạng\s+Ba\s+Quốc\s+Gia\s+Việt\s+Nam/gi,
                "Vietnam National Third Division"],

            [/Giải\s+Bóng\s+đá\s+Vô\s+địch\s+Quốc\s+gia\s+Việt\s+Nam/gi,
                "Vietnam National Football Championship"],

            [/Giải\s+Bóng\s+đá\s+Cúp\s+Quốc\s+gia\s+Việt\s+Nam/gi,
                "Vietnam National Cup"],

            [/Giải\s+Bóng\s+đá\s+Vô\s+địch\s+U19\s+Quốc\s+gia\s+Việt\s+Nam/gi,
                "Vietnam National U19 Championship"],

            [/Giải\s+Bóng\s+đá\s+Vô\s+địch\s+U21\s+Quốc\s+gia\s+Việt\s+Nam/gi,
                "Vietnam National U21 Championship"],

            [/Giải\s+Bóng\s+đá\s+Vô\s+địch\s+U23\s+Quốc\s+gia\s+Việt\s+Nam/gi,
                "Vietnam National U23 Championship"],

            /* AFC variants */
            [/AFC\s+Giải\s+vô\s+địch\s+Champions\s+Elite/gi,
                "AFC Champions League Elite"],

            [/Giải\s+vô\s+địch\s+Champions\s+Elite/gi,
                "AFC Champions League Elite"],

            [/AFC\s+Giải\s+vô\s+địch\s+Champions\s+League\s+Two/gi,
                "AFC Champions League Two"],

            [/Giải\s+vô\s+địch\s+Champions\s+League\s+Two/gi,
                "AFC Champions League Two"],

            /* Generic Vietnamese football competition words.
             * These run after the specific phrases above so that
             * the common terms are converted consistently. */
            [/Việt\s+Nam/gi, "Vietnam"],
            [/Đông\s+Nam\s+Á/gi, "Southeast Asia"],
            [/Đông\s+Á/gi, "East Asia"],
            [/Tây\s+Á/gi, "West Asia"],
            [/Giải\s+Bóng\s+đá/gi, "Football League"],
            [/Bóng\s+đá/gi, "Football"],
            [/Hạng\s+Nhất/gi, "First Division"],
            [/Hạng\s+Nhì/gi, "Second Division"],
            [/Hạng\s+Ba/gi, "Third Division"],
            [/Vô\s+địch/gi, "Championship"],
            [/Quốc\s+gia/gi, "National"],
            [/Cúp/gi, "Cup"],
            [/Nữ/gi, "Women's"],
            [/Nam/gi, "Men's"],
            [/Trẻ/gi, "Youth"],
            [/Thanh\s+niên/gi, "Youth"],
            [/U\s*17/gi, "U17"],
            [/U\s*19/gi, "U19"],
            [/U\s*21/gi, "U21"],
            [/U\s*23/gi, "U23"]
        ];

        replacements.forEach(function (item) {
            value = value.replace(item[0], item[1]);
        });

        return value || "Football";
    }

    function getEnglishTeamName(name) {

        let value = String(name || "").trim();

        if (!value) {
            return "";
        }

        /*
         * API RaketTV kadang mengirim nama tim Vietnam dengan
         * ejaan lokal/aksen. Nama klub tetap sama, tetapi ditampilkan
         * dalam bentuk English/Latin yang lebih mudah dibaca.
         */
        const exactMap = {
            "Công An Hà Nội": "Hanoi Police FC",
            "Công An Ha Noi": "Hanoi Police FC",
            "Hà Nội Công An": "Hanoi Police FC",
            "Ha Noi Cong An": "Hanoi Police FC",
            "Thể Công - Viettel": "The Cong Viettel",
            "Thể Công Viettel": "The Cong Viettel",
            "Thể Công-Viettel": "The Cong Viettel",
            "Hồng Lĩnh Hà Tĩnh": "Hong Linh Ha Tinh",
            "Hồng Lĩnh Hà Tĩnh FC": "Hong Linh Ha Tinh FC",
            "SHB Đà Nẵng": "SHB Da Nang",
            "Đà Nẵng": "Da Nang",
            "Bình Dương": "Binh Duong",
            "Becamex Bình Dương": "Becamex Binh Duong",
            "Quảng Nam": "Quang Nam",
            "Quảng Nam FC": "Quang Nam FC",
            "Hải Phòng": "Hai Phong",
            "Hải Phòng FC": "Hai Phong FC",
            "Nam Định": "Nam Dinh",
            "Nam Định FC": "Nam Dinh FC",
            "Thanh Hóa": "Thanh Hoa",
            "Thanh Hóa FC": "Thanh Hoa FC",
            "Sông Lam Nghệ An": "Song Lam Nghe An",
            "Sông Lam Nghệ An FC": "Song Lam Nghe An FC",
            "Bình Định": "Binh Dinh",
            "Bình Định FC": "Binh Dinh FC",
            "Hà Tĩnh": "Ha Tinh",
            "Hoàng Anh Gia Lai": "Hoang Anh Gia Lai",
            "Hoàng Anh Gia Lai FC": "Hoang Anh Gia Lai FC",
            "Viettel": "Viettel",
            "Hà Nội": "Hanoi",
            "Hà Nội FC": "Hanoi FC",
            "TP Hồ Chí Minh": "Ho Chi Minh City",
            "TP.HCM": "Ho Chi Minh City",
            "TP Hồ Chí Minh FC": "Ho Chi Minh City FC",
            "Thành phố Hồ Chí Minh": "Ho Chi Minh City",
            "Hồ Chí Minh": "Ho Chi Minh City",
            "Đồng Nai": "Dong Nai",
            "Đồng Tháp": "Dong Thap",
            "Long An": "Long An",
            "Phú Thọ": "Phu Tho",
            "Ninh Bình": "Ninh Binh",
            "Khánh Hòa": "Khanh Hoa",
            "Khánh Hòa FC": "Khanh Hoa FC",
            "Bà Rịa Vũng Tàu": "Ba Ria Vung Tau",
            "Bà Rịa - Vũng Tàu": "Ba Ria Vung Tau",
            "Bà Rịa-Vũng Tàu": "Ba Ria Vung Tau",
            "Cần Thơ": "Can Tho",
            "An Giang": "An Giang",
            "Đắk Lắk": "Dak Lak",
            "Đắk Nông": "Dak Nong",
            "Gia Lai": "Gia Lai",
            "Bắc Ninh": "Bac Ninh",
            "Bắc Giang": "Bac Giang",
            "Hưng Yên": "Hung Yen",
            "Hải Dương": "Hai Duong",
            "Phố Hiến": "Pho Hien",
            "PVF-CAND": "PVF-CAND"
        };

        if (exactMap[value]) {
            return exactMap[value];
        }

        /* Translate common Vietnamese club/team terms first. */
        const replacements = [
            [/Công\s+An/gi, "Police"],
            [/Công\s+Nhân/gi, "Workers"],
            [/Thể\s+Công/gi, "The Cong"],
            [/Quân\s+Đội/gi, "Army"],
            [/Quân\s+Khu/gi, "Military Region"],
            [/Thanh\s+Hóa/gi, "Thanh Hoa"],
            [/Hà\s+Nội/gi, "Hanoi"],
            [/Hồ\s+Chí\s+Minh/gi, "Ho Chi Minh City"],
            [/Thành\s+phố\s+Hồ\s+Chí\s+Minh/gi, "Ho Chi Minh City"],
            [/Đà\s+Nẵng/gi, "Da Nang"],
            [/Hải\s+Phòng/gi, "Hai Phong"],
            [/Nam\s+Định/gi, "Nam Dinh"],
            [/Bình\s+Dương/gi, "Binh Duong"],
            [/Bình\s+Định/gi, "Binh Dinh"],
            [/Quảng\s+Nam/gi, "Quang Nam"],
            [/Quảng\s+Ninh/gi, "Quang Ninh"],
            [/Hồng\s+Lĩnh\s+Hà\s+Tĩnh/gi, "Hong Linh Ha Tinh"],
            [/Hoàng\s+Anh\s+Gia\s+Lai/gi, "Hoang Anh Gia Lai"],
            [/Sông\s+Lam\s+Nghệ\s+An/gi, "Song Lam Nghe An"],
            [/Đồng\s+Nai/gi, "Dong Nai"],
            [/Đồng\s+Tháp/gi, "Dong Thap"],
            [/Khánh\s+Hòa/gi, "Khanh Hoa"],
            [/Cần\s+Thơ/gi, "Can Tho"],
            [/Ninh\s+Bình/gi, "Ninh Binh"],
            [/Hưng\s+Yên/gi, "Hung Yen"],
            [/Hải\s+Dương/gi, "Hai Duong"],
            [/Bắc\s+Ninh/gi, "Bac Ninh"],
            [/Bắc\s+Giang/gi, "Bac Giang"],
            [/Phú\s+Thọ/gi, "Phu Tho"],
            [/Đắk\s+Lắk/gi, "Dak Lak"],
            [/Đắk\s+Nông/gi, "Dak Nong"],
            [/Bà\s+Rịa\s*[-–]?\s*Vũng\s+Tàu/gi, "Ba Ria Vung Tau"],
            [/Vũng\s+Tàu/gi, "Vung Tau"],
            [/Việt\s+Nam/gi, "Vietnam"],
            [/Nữ/gi, "Women's"],
            [/Nam/gi, "Men's"]
        ];

        replacements.forEach(function (item) {
            value = value.replace(item[0], item[1]);
        });

        /*
         * Untuk nama klub yang tidak ada di dictionary, hapus tanda aksen
         * Vietnam. Ini mempertahankan nama klub tanpa mengarang terjemahan.
         */
        value = value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        /* Vietnamese D / d with stroke. */
        value = value.replace(/Đ/g, "D").replace(/đ/g, "d");

        return value || String(name || "");
    }

    function renderMatch(match) {

        const status =
            getStatus(match);

        const league =
            getEnglishCompetition(match);

        const home =
            getEnglishTeamName(match.homeName || "Home");

        const away =
            getEnglishTeamName(match.awayName || "Away");

        const score =
            getMatchScore(match);

        const id =
            String(match.id || "")
                .replace(/\\/g, "\\\\")
                .replace(/'/g, "\\'");

        return `

            <div
                class="rbtv-card ${status.className}"
                data-match-id="${esc(id)}"
                data-search="${esc(
                    (
                        home +
                        " " +
                        away +
                        " " +
                        league
                    ).toLowerCase()
                )}"
            >

                <div class="rbtv-meta">

                    <span>
                        <span class="rbtv-league">
                            ${esc(league)}
                        </span>

                        &nbsp;|&nbsp;

                        ${formatTime(match.date)}
                    </span>


                </div>

                <div class="rbtv-match">

                    <div class="rbtv-team home">

                        <span class="rbtv-team-name">
                            ${esc(home)}
                        </span>

                        ${
                            match.homeBadge
                                ? `
                                    <img
                                        src="${esc(match.homeBadge)}"
                                        loading="lazy"
                                        onerror="this.style.display='none'"
                                    >
                                  `
                                : ""
                        }

                    </div>

                    <div class="rbtv-center">

                        <div class="rbtv-time">
                            ${formatTime(match.date)}
                        </div>

                        ${
                            score
                                ? `
                                    <div class="rbtv-score">
                                        ${esc(score)}
                                    </div>
                                  `
                                : `
                                    <div class="rbtv-vs">
                                        VS
                                    </div>
                                  `
                        }

                        <div
                            class="rbtv-status ${status.className}"
                        >
                            ${status.text}
                        </div>

                        <div
                            class="rbtv-countdown"
                            data-kickoff="${Number(match.date || 0)}"
                        >
<span class="rbtv-countdown-time"></span>
                        </div>

                    </div>

                    <div class="rbtv-team away">

                        ${
                            match.awayBadge
                                ? `
                                    <img
                                        src="${esc(match.awayBadge)}"
                                        loading="lazy"
                                        onerror="this.style.display='none'"
                                    >
                                  `
                                : ""
                        }

                        <span class="rbtv-team-name">
                            ${esc(away)}
                        </span>

                    </div>

                </div>

                <div
                    class="rbtv-servers"
                    data-rbtv-servers="${esc(id)}"
                >

                    <button
                        class="rbtv-watch"
                        type="button"
                        onclick="RBTVWatch(this,'${id}','')"
                    >
                        WATCH LIVE
                    </button>

                </div>

            </div>
        `;
    }

    function render() {

        const filtered =
            allMatches.filter(function (match) {

                if (!searchKeyword) {
                    return true;
                }

                const text =
                    (
                        getEnglishTeamName(match.homeName || "") +
                        " " +
                        getEnglishTeamName(match.awayName || "") +
                        " " +
                        getEnglishCompetition(match)
                    ).toLowerCase();

                return text.indexOf(
                    searchKeyword
                ) !== -1;
            });

        if (!filtered.length) {

            box.innerHTML = `
                ${toolbar()}

                <div class="rbtv-empty">
                    Tidak ada pertandingan ditemukan.
                </div>
            `;

            bindToolbar();

            return;
        }

        let html =
            toolbar();

        let currentDate = "";

        filtered.forEach(function (match) {

    html +=
        renderMatch(match);

});

        html += `
            <div class="rbtv-total">
                Total pertandingan:
                ${filtered.length}
            </div>
        `;

        box.innerHTML =
            html;

        bindToolbar();

        startKickoffCountdown();
    }

    async function loadAllRBTVServers() {

        const cards =
            box.querySelectorAll(
                ".rbtv-card"
            );

        for (
            let i = 0;
            i < cards.length;
            i++
        ) {

            const card =
                cards[i];

            const serverBox =
                card.querySelector(
                    ".rbtv-servers"
                );

            if (!serverBox) {
                continue;
            }

            const matchId =
                serverBox.getAttribute(
                    "data-rbtv-servers"
                );

            if (!matchId) {
                continue;
            }

            const match =
                allMatches.find(
                    function (item) {
                        return (
                            String(
                                item.id
                            ) ===
                            String(
                                matchId
                            )
                        );
                    }
                );

            if (!match) {
                continue;
            }

            try {

                const streams =
                    await fetchRBTV(
                        match
                    );

                if (!streams.length) {
                    continue;
                }

                serverBox.innerHTML =
                    streams.map(
                        function (
                            stream,
                            index
                        ) {

                            const sid =
                                String(
                                    stream.id ||
                                    ""
                                )
                                .replace(
                                    /\\/g,
                                    "\\\\"
                                )
                                .replace(
                                    /'/g,
                                    "\\'"
                                );

                            return `
                                <button
                                    class="rbtv-watch"
                                    type="button"
                                    onclick="RBTVWatch(this,'${idSafe(match.id)}','${sid}')"
                                >
                                    ${esc(
                                        cleanRBTVServerName(
                                            stream.label,
                                            index
                                        )
                                    )}
                                </button>
                            `;

                        }
                    ).join("");

            } catch (error) {

                console.warn(
                    "RBTV SERVER LIST ERROR:",
                    match.id,
                    error
                );
            }
        }
    }

    function cleanRBTVServerName(label, index) {

        return "CH " + (Number(index || 0) + 1);

    }

    function idSafe(value) {

        return String(
            value || ""
        )
        .replace(
            /\\/g,
            "\\\\"
        )
        .replace(
            /'/g,
            "\\'"
        );
    }

    function bindToolbar() {

    const search =
        document.getElementById("rbtvSearch");

    const update =
        document.getElementById("rbtvUpdate");

    if (search) {

        search.addEventListener("input", function () {

            searchKeyword =
                this.value
                    .trim()
                    .toLowerCase();

            /*
             * Filter langsung card yang sudah ada.
             * Jangan render ulang toolbar setiap mengetik,
             * karena itu akan mengganti elemen input dan
             * membuat fokus hilang setelah 1 huruf.
             *
             * Saat search dikosongkan, semua card langsung
             * ditampilkan kembali tanpa rebuild schedule.
             */
            const cards =
                box.querySelectorAll(".rbtv-card");

            cards.forEach(function (card) {

                const text =
                    String(
                        card.getAttribute("data-search") || ""
                    ).toLowerCase();

                if (
                    !searchKeyword ||
                    text.indexOf(searchKeyword) !== -1
                ) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }

            });

        });
    }

    if (update) {

        update.addEventListener(
            "click",
            function () {

                /*
                 * UPDATE selalu mengembalikan tampilan
                 * ke seluruh jadwal. Search yang sedang aktif
                 * tidak boleh membatasi hasil setelah update.
                 */
                searchKeyword = "";

                const searchInput =
                    document.getElementById("rbtvSearch");

                if (searchInput) {
                    searchInput.value = "";
                }

                loadSchedule();

            }
        );
    }
}

    async function loadSchedule() {

        if (rbtvCountdownTimer) {
            clearInterval(
                rbtvCountdownTimer
            );
            rbtvCountdownTimer = null;
        }

        box.innerHTML = `
            <div class="rbtv-loading">
                <div>Loading schedule...</div>
                <button
                    type="button"
                    class="rbtv-loading-button"
                    id="rbtvLoadingRefresh"
                >
                    REFRESH
                </button>
            </div>
        `;

        const loadingRefresh =
            box.querySelector("#rbtvLoadingRefresh");

        if (loadingRefresh) {
            loadingRefresh.addEventListener("click", function () {
                loadSchedule();
            });
        }

        try {

            console.log(
                "========== RBTV SCHEDULE START =========="
            );

            const matches =
                await fetchMatches();

            console.log(
                "RBTV TOTAL MATCH:",
                matches.length
            );

            allMatches =
                matches;

            render();

            startAutoUpdate();

        } catch (error) {

            console.error(
                "RBTV SCHEDULE ERROR:",
                error
            );

            box.innerHTML = `
                <div class="rbtv-loading rbtv-loading-error">
                    <div>Schedule unavailable, please try again</div>
                    <button
                        type="button"
                        class="rbtv-loading-button"
                        id="rbtvErrorRefresh"
                    >
                        REFRESH
                    </button>
                </div>
            `;

            const retry =
                box.querySelector("#rbtvErrorRefresh");

            if (retry) {
                retry.addEventListener("click", function () {
                    loadSchedule();
                });
            }
        }

        if (!rbtvAutoUpdateTimer) {
            startAutoUpdate();
        }
    }

    loadSchedule();

})();
