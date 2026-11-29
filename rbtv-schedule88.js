(function () {
    "use strict";

    const API = "https://www.rakettv.win/api/sports-stream";
    const SPORT_TYPE = "1";
    const TIME_ZONE = "Asia/Jakarta";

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

    width: 100% !important;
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

    margin: 10px 0 7px !important;
    padding: 6px 10px !important;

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
    width: 100% !important;

    margin: 7px 0 !important;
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
    color: #00d979 !important;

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

    width: 50px !important;
    min-width: 50px !important;

    height: 18px !important;

    margin: 0 !important;
    padding: 0 !important;

    border-radius: 5px !important;

    font-family: "Courier New", monospace !important;
    font-size: 7px !important;
    font-weight: 900 !important;

    line-height: 1 !important;

    white-space: nowrap !important;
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

    font-size: 10px !important;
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
    font-size: 10px !important;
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

    color: #00d979 !important;

    font-family: "Courier New", monospace !important;

    font-size: 13px !important;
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

    font-size: 6px !important;
    font-weight: 700 !important;

    line-height: 1 !important;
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

.rbtv-watch {
    display: block !important;

    width: fit-content !important;
    min-width: 0 !important;
    max-width: 100% !important;

    margin-left: auto !important;
    margin-right: auto !important;

    padding: 7px 8px !important;

    border: 1px solid #00d979 !important;
    border-radius: 6px !important;

    background: transparent !important;
    color: #00d979 !important;

    font-family: "Courier New", monospace !important;

    font-size: 8px !important;
    font-weight: 900 !important;

    line-height: 1 !important;

    white-space: nowrap !important;

    cursor: pointer !important;
}

.rbtv-watch:hover {
    background: #00d979 !important;
    color: #000 !important;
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
        width: 44px !important;
        min-width: 44px !important;

        height: 18px !important;

        font-size: 6px !important;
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
                width: 44px;
                min-width: 44px;

                font-size: 6px;
            }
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

    function getStatus(match) {
        const apiStatus =
            String(match.status || "").toLowerCase();

        const matchTime =
            Number(match.date || 0);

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

        if (matchTime > Date.now()) {
            return {
                className: "upcoming",
                text: "UPCOMING"
            };
        }

        return {
            className: "waiting",
            text: "WAITING"
        };
    }

    async function postAPI(payload) {
        console.log("RBTV REQUEST:", payload);

        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        console.log(
            "RBTV HTTP:",
            response.status,
            payload.action
        );

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status} ${response.statusText}`
            );
        }

        return await response.json();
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

        let matches =
            Array.isArray(result.matches)
                ? result.matches
                : [];

        matches = matches.filter(function (match) {

    if (
        String(match.sportType || SPORT_TYPE) !==
        SPORT_TYPE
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

    /*
     * LIVE tetap tampil walaupun
     * waktu kick-off sudah lewat.
     */
    if (isLive) {
        return true;
    }

    /*
     * Match yang waktu mulai sudah lewat
     * dan bukan LIVE dihapus.
     */
    if (
        matchTime > 0 &&
        matchTime <= Date.now()
    ) {
        return false;
    }

    return true;
});

        const unique = new Map();

        matches.forEach(function (match) {

            const id =
                String(
                    match.id ||
                    (
                        match.homeName +
                        "-" +
                        match.awayName +
                        "-" +
                        match.date
                    )
                );

            if (!unique.has(id)) {
                unique.set(id, match);
            }
        });

        matches =
            Array.from(unique.values());

        matches.sort(function (a, b) {
            return Number(a.date || 0) -
                   Number(b.date || 0);
        });

        return matches;
    }

    async function fetchRBTV(match) {

        if (Array.isArray(match.sources)) {

            const existing =
                match.sources.filter(function (source) {

                    const sourceName =
                        String(
                            source.source || ""
                        ).toLowerCase();

                    const sourceId =
                        String(
                            source.id || ""
                        ).toLowerCase();

                    return (
                        sourceName === "rbtv" ||
                        sourceId.indexOf("rbtv-") === 0
                    );
                });

            if (existing.length) {

                return existing
                    .filter(function (source) {
                        return source.url;
                    })
                    .map(function (source) {

                        return {
                            id: source.id,
                            label:
                                source.label ||
                                "RBTV",
                            url: source.url
                        };

                    });

            }
        }

        const result =
            await postAPI({
                action: "rbtv",
                matchId: match.id,
                sportType:
                    match.sportType ||
                    SPORT_TYPE,
                date: match.date,
                home:
                    match.homeName || "",
                away:
                    match.awayName || ""
            });

        console.log(
            "RBTV STREAM:",
            match.homeName,
            "vs",
            match.awayName,
            result
        );

        return (
            Array.isArray(result.streams)
                ? result.streams
                : []
        )
        .filter(function (stream) {
            return stream &&
                   stream.url;
        })
        .map(function (stream) {

            return {
                id:
                    stream.id ||
                    "",
                label:
                    stream.label ||
                    "RBTV",
                url:
                    stream.url
            };

        });
    }


    function renderRBTVServers(button, streams, matchId) {

        const wrap =
            button.closest(".rbtv-servers");

        if (!wrap) {
            return;
        }

        wrap.innerHTML = "";

        streams.forEach(function (stream, index) {

            const serverButton =
                document.createElement("button");

            serverButton.className =
                "rbtv-watch";

            serverButton.type =
                "button";

            serverButton.textContent =
                stream.label ||
                ("RBTV " + (index + 1));

            serverButton.addEventListener(
                "click",
                async function () {

                    wrap
                        .querySelectorAll(".rbtv-watch")
                        .forEach(function (item) {
                            item.classList.remove("loading");
                        });

                    serverButton.classList.add(
                        "loading"
                    );

                    serverButton.textContent =
                        "PLAY...";

                    try {

                        const played =
                            await playRBTVInTV(
                                stream.url,
                                stream.label ||
                                "RBTV"
                            );

                        window.dispatchEvent(
                            new CustomEvent(
                                "rbtvWatch",
                                {
                                    detail: {
                                        url:
                                            stream.url,

                                        name:
                                            stream.label ||
                                            "RBTV",

                                        match:
                                            allMatches.find(
                                                function (item) {
                                                    return String(item.id) ===
                                                        String(matchId);
                                                }
                                            )
                                    }
                                }
                            )
                        );

                        if (!played &&
                            typeof window.playStream ===
                            "function") {

                            window.playStream(
                                stream.url
                            );
                        }

                        serverButton.classList.remove(
                            "loading"
                        );

                        serverButton.textContent =
                            stream.label ||
                            "RBTV";

                    } catch (error) {

                        console.error(
                            "RBTV PLAYER ERROR:",
                            error
                        );

                        serverButton.classList.remove(
                            "loading"
                        );

                        serverButton.textContent =
                            "ERROR";

                        setTimeout(
                            function () {

                                serverButton.textContent =
                                    stream.label ||
                                    "RBTV";

                            },
                            2000
                        );
                    }
                }
            );

            wrap.appendChild(
                serverButton
            );
        });
    }


    /* ==========================================
       PLAYERJS — MAIN TV #tv
       Stream RBTV dimainkan di TV utama,
       bukan di card jadwal.
    ========================================== */

    let rbtvPlayer = null;

    function loadPlayerJS() {

        return new Promise(function (resolve, reject) {

            if (typeof window.Playerjs === "function") {
                resolve();
                return;
            }

            const oldScript =
                document.querySelector(
                    'script[data-rbtv-playerjs="1"]'
                );

            if (oldScript) {

                oldScript.addEventListener(
                    "load",
                    function () {
                        resolve();
                    },
                    { once: true }
                );

                oldScript.addEventListener(
                    "error",
                    function () {
                        reject(
                            new Error(
                                "PlayerJS gagal dimuat"
                            )
                        );
                    },
                    { once: true }
                );

                return;
            }

            const script =
                document.createElement("script");

            script.src =
                "https://playerjs.com/playerjs.js";

            script.async = true;

            script.setAttribute(
                "data-rbtv-playerjs",
                "1"
            );

            script.onload =
                function () {
                    resolve();
                };

            script.onerror =
                function () {
                    reject(
                        new Error(
                            "PlayerJS gagal dimuat"
                        )
                    );
                };

            document.head.appendChild(
                script
            );
        });
    }

    async function playRBTVInTV(url, title) {

        const tv =
            document.getElementById("tv");

        if (!tv) {

            console.error(
                "RBTV: #tv tidak ditemukan"
            );

            return false;
        }

        try {

            await loadPlayerJS();

            tv.innerHTML = `
                <div
                    id="rbtvPlayer"
                    style="
                        width:100%;
                        height:100%;
                        background:#000;
                    "
                ></div>
            `;

            if (rbtvPlayer) {

                try {
                    rbtvPlayer.api("pause");
                } catch (e) {}

                rbtvPlayer = null;
            }

            rbtvPlayer =
                new Playerjs({
                    id: "rbtvPlayer",
                    file: url,
                    autoplay: 1,
                    title:
                        title ||
                        "RBTV"
                });

            console.log(
                "RBTV PLAY IN #tv:",
                url
            );

            return true;

        } catch (error) {

            console.error(
                "RBTV PLAYER ERROR:",
                error
            );

            return false;
        }
    }

    async function watchRBTV(button, matchId) {

        const match =
            allMatches.find(function (item) {
                return String(item.id) ===
                       String(matchId);
            });

        if (!match) {
            return;
        }

        button.classList.add("loading");
        button.textContent = "LOAD...";

        try {

            const streams =
                await fetchRBTV(match);

            if (!streams.length) {

                button.textContent =
                    "NO STREAM";

                setTimeout(function () {

                    button.textContent =
                        "RBTV";

                    button.classList.remove(
                        "loading"
                    );

                }, 2000);

                return;
            }

            console.log(
                "========== RBTV PLAY =========="
            );

            console.log(
                "RBTV SERVERS:",
                streams
            );

            /*
             * Tampilkan SEMUA server yang dikembalikan
             * action:"rbtv".
             */
            renderRBTVServers(
                button,
                streams,
                matchId
            );

            /*
             * Server pertama langsung dimainkan
             * ke TV utama #tv.
             */
            const stream =
                streams[0];

            const played =
                await playRBTVInTV(
                    stream.url,
                    stream.label ||
                    "RBTV"
                );

            window.dispatchEvent(
                new CustomEvent(
                    "rbtvWatch",
                    {
                        detail: {
                            url:
                                stream.url,

                            name:
                                stream.label ||
                                "RBTV",

                            match:
                                match
                        }
                    }
                )
            );

            if (!played &&
                typeof window.playStream ===
                "function") {

                window.playStream(
                    stream.url
                );
            }

        } catch (error) {

            console.error(
                "RBTV STREAM ERROR:",
                error
            );

            button.textContent =
                "ERROR";

            setTimeout(function () {

                button.classList.remove(
                    "loading"
                );

                button.textContent =
                    "RBTV";

            }, 2000);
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
    function renderMatch(match) {

        const status =
            getStatus(match);

        const league =
            match.league ||
            match.category ||
            "Football";

        const home =
            match.homeName ||
            "Home";

        const away =
            match.awayName ||
            "Away";

        const score =
            match.score ||
            "";

        const id =
            String(match.id || "")
                .replace(/\\/g, "\\\\")
                .replace(/'/g, "\\'");

        return `

            <div
                class="rbtv-card ${status.className}"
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
                        WIB
                    </span>

                    <span
                        class="rbtv-status ${status.className}"
                    >
                        ${status.text}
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

                <div class="rbtv-servers">

                    <button
                        class="rbtv-watch"
                        onclick="RBTVWatch(this,'${id}')"
                    >
                        RBTV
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
                        match.homeName +
                        " " +
                        match.awayName +
                        " " +
                        (
                            match.league ||
                            match.category ||
                            ""
                        )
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

            const cards =
                box.querySelectorAll(".rbtv-card");

            cards.forEach(function (card) {

                const text =
                    String(
                        card.getAttribute(
                            "data-search"
                        ) || ""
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

                loadSchedule();

            }
        );
    }
}

    async function loadSchedule() {

        box.innerHTML = `
            <div class="rbtv-loading">
                Loading RBTV schedule...
            </div>
        `;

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

        } catch (error) {

            console.error(
                "RBTV SCHEDULE ERROR:",
                error
            );

            box.innerHTML = `
                <div class="rbtv-error">

                    <b>
                        RBTV schedule gagal dimuat
                    </b>

                    <br><br>

                    ${esc(
                        error.message
                    )}

                </div>
            `;
        }
    }

    loadSchedule();

})();
