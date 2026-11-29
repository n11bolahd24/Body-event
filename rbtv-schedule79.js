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
            font-family: inherit;
            box-sizing: border-box;
        }

        #rbtvSchedule * {
            box-sizing: border-box;
        }

        /* ==============================
           TOOLBAR
        ============================== */

        .rbtv-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 5px;
            margin: 10px 0 7px;
            padding: 0;
        }

        .rbtv-update {
            display: inline-flex;
            align-items: center;
            justify-content: center;

            min-width: 72px;
            width: auto;
            height: 28px;

            padding: 0 8px;

            border: 1px solid #00d979;
            border-radius: 7px;

            background: #00d979;
            color: #001b0f;

            cursor: pointer;

            font-family: "Courier New", monospace;
            font-size: 8px;
            font-weight: 900;

            white-space: nowrap;
        }

        .rbtv-update:hover {
            opacity: .88;
        }

        .rbtv-search {
            width: 105px;
            height: 28px;

            padding: 0 7px;

            border: 1px solid rgba(255,255,255,.12);
            border-radius: 7px;

            background: rgba(0,0,0,.45);
            color: #fff;

            outline: none;

            font-family: "Courier New", monospace;
            font-size: 10px;
        }

        .rbtv-search::placeholder {
            color: rgba(255,255,255,.55);
        }

        .rbtv-search:focus {
            border-color: #00d979;
        }

        /* ==============================
           DATE
        ============================== */

        .rbtv-date {
            min-height: 0;
            height: auto;

            margin: 10px 0 7px;
            padding: 6px 10px;

            background: linear-gradient(
                90deg,
                #111,
                #171717
            );

            border: 1px solid rgba(255,255,255,.07);
            border-left: 3px solid #00d979;
            border-radius: 6px;

            color: #00d979;

            font-family: "Courier New", monospace;
            font-size: 10px;
            font-weight: 900;

            line-height: 1.2;
        }

        /* ==============================
           CARD
        ============================== */

        .rbtv-card {
            position: relative;

            width: 100%;

            margin: 7px 0;
            padding: 10px 12px;

            background:
                linear-gradient(
                    135deg,
                    #0d0d0d 0%,
                    #151515 50%,
                    #101010 100%
                );

            border: 1px solid rgba(255,255,255,.07);
            border-radius: 9px;

            color: #fff;

            transition:
                background .2s ease,
                border-color .2s ease;

            box-sizing: border-box;
        }

        .rbtv-card:hover {
            background:
                linear-gradient(
                    135deg,
                    #111b17 0%,
                    #17231e 50%,
                    #111b17 100%
                );

            border-color: rgba(0,217,121,.35);
        }

        .rbtv-card.live {
            border-color: rgba(0,217,121,.18);
        }

        /* ==============================
           META / COMPETITION
        ============================== */

        .rbtv-meta {
            display: flex;
            align-items: center;
            justify-content: space-between;

            width: 100%;

            margin-bottom: 8px;
            padding-bottom: 6px;

            border-bottom: 1px solid rgba(255,255,255,.06);

            color: #777;

            font-family: "Courier New", monospace;
            font-size: 9px;

            line-height: 1.2;
        }

        .rbtv-league {
            color: #00d979;
            font-weight: 700;

            text-transform: none;
        }

        .rbtv-status {
            display: inline-flex;
            align-items: center;
            justify-content: center;

            width: 50px;
            min-width: 50px;
            height: 18px;

            margin: 0;
            padding: 0;

            border-radius: 5px;

            font-family: "Courier New", monospace;
            font-size: 7px;
            font-weight: 900;

            line-height: 1;
            letter-spacing: .3px;

            white-space: nowrap;
        }

        .rbtv-status.upcoming,
        .rbtv-status.waiting {
            background: #525050;
            color: #fff;
        }

        .rbtv-status.live {
            background: #e50914;
            color: #fff;

            animation: rbtvLivePulse 1s infinite;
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

        /* ==============================
           MATCH GRID
        ============================== */

        .rbtv-match {
            display: grid;

            grid-template-columns:
                minmax(0, 1fr)
                58px
                minmax(0, 1fr);

            align-items: center;

            gap: 8px;

            width: 100%;
        }

        /* ==============================
           TEAM
        ============================== */

        .rbtv-team {
            display: flex;
            align-items: center;

            min-width: 0;

            gap: 6px;

            font-family: inherit;
            font-size: 11px;
            font-weight: 700;

            line-height: 1.15;
        }

        .rbtv-team.home {
            justify-content: flex-end;
            text-align: right;
        }

        .rbtv-team.away {
            justify-content: flex-start;
            text-align: left;
        }

        .rbtv-team img {
            width: 36px;
            height: 36px;

            padding: 3px;

            object-fit: contain;

            background: rgba(255,255,255,.03);
            border-radius: 8px;

            flex: 0 0 36px;
        }

        .rbtv-team-name {
            overflow-wrap: anywhere;
        }

        /* ==============================
           CENTER
        ============================== */

        .rbtv-center {
            display: flex;
            flex-direction: column;

            align-items: center;
            justify-content: center;

            text-align: center;

            min-width: 0;
        }

        .rbtv-time {
            color: #00d979;

            font-family: "Courier New", monospace;

            font-size: 13px;
            font-weight: 900;

            line-height: 1;

            white-space: nowrap;
        }

        .rbtv-score {
            margin-top: 4px;

            color: #fff;

            font-family: "Courier New", monospace;

            font-size: 10px;
            font-weight: 900;

            line-height: 1;
        }

        .rbtv-vs {
            margin-top: 3px;

            color: #fff;

            font-family: "Courier New", monospace;

            font-size: 6px;
            font-weight: 700;

            letter-spacing: 1px;
        }

        /* ==============================
           BUTTON
        ============================== */

        .rbtv-servers {
            display: flex;
            flex-wrap: wrap;

            gap: 5px;

            width: 100%;

            margin-top: 9px;
        }

        .rbtv-watch {
            display: block;

            width: fit-content;
            min-width: 0;
            max-width: 100%;

            margin: 0 auto;

            padding: 7px 8px;

            border: 1px solid #00d979;
            border-radius: 6px;

            background: transparent;
            color: #00d979;

            cursor: pointer;

            font-family: "Courier New", monospace;
            font-size: 8px;
            font-weight: 900;

            white-space: nowrap;
        }

        .rbtv-watch:hover {
            background: #00d979;
            color: #001b0f;
        }

        .rbtv-watch.loading {
            opacity: .6;
            cursor: wait;
        }

        /* ==============================
           TOTAL / EMPTY / ERROR
        ============================== */

        .rbtv-total {
            color: #777;

            padding: 8px 0 15px;

            font-family: "Courier New", monospace;
            font-size: 9px;
        }

        .rbtv-empty {
            text-align: center;

            padding: 20px 10px;

            color: #777;

            font-family: "Courier New", monospace;
            font-size: 10px;
        }

        .rbtv-loading {
            padding: 20px 10px;

            color: #00d979;

            text-align: center;

            font-family: "Courier New", monospace;
            font-size: 10px;
        }

        .rbtv-error {
            padding: 15px;

            background: #111;

            border: 1px solid rgba(255,255,255,.07);
            border-radius: 8px;

            color: #ff7777;

            font-family: "Courier New", monospace;
            font-size: 10px;
        }

        /* ==============================
           MOBILE
        ============================== */

        @media (max-width: 600px) {

            .rbtv-card {
                padding: 9px 8px;
            }

            .rbtv-match {
                grid-template-columns:
                    minmax(0, 1fr)
                    58px
                    minmax(0, 1fr);

                gap: 8px;
            }

            .rbtv-team {
                gap: 4px;
                font-size: 10px;
            }

            .rbtv-team img {
                width: 26px;
                height: 26px;

                flex: 0 0 26px;
            }

            .rbtv-time {
                font-size: 13px;
            }

            .rbtv-vs {
                font-size: 6px;
            }

            .rbtv-status {
                width: 50px;
                min-width: 50px;

                height: 18px;

                font-size: 7px;
            }

            .rbtv-watch {
                padding: 7px 8px;
                font-size: 8px;
            }

            .rbtv-date {
                margin: 10px 0 7px;
                padding: 6px 10px;

                font-size: 10px;
            }

            .rbtv-search {
                width: 105px;
                height: 28px;

                font-size: 10px;
            }

            .rbtv-update {
                min-width: 72px;
                height: 28px;

                font-size: 8px;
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
            return String(
                match.sportType || SPORT_TYPE
            ) === SPORT_TYPE;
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

            const stream =
                streams[0];

            console.log(
                "========== RBTV PLAY =========="
            );

            console.log(stream);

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

            if (
                typeof window.playStream ===
                "function"
            ) {

                window.playStream(
                    stream.url
                );

                button.classList.remove(
                    "loading"
                );

                button.textContent =
                    stream.label ||
                    "RBTV";

                return;
            }

            window.open(
                stream.url,
                "_blank"
            );

            button.classList.remove(
                "loading"
            );

            button.textContent =
                stream.label ||
                "RBTV";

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

        return `
            <div class="rbtv-toolbar">

                <button
                    id="rbtvUpdate"
                    class="rbtv-update"
                    type="button"
                >
                    UPDATE
                </button>

                <input
                    id="rbtvSearch"
                    class="rbtv-search"
                    type="text"
                    placeholder="Search team / league..."
                    autocomplete="off"
                    value="${esc(searchKeyword)}"
                >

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

            const key =
                getDateKey(match.date);

            if (key !== currentDate) {

                currentDate =
                    key;

                html += `
                    <div class="rbtv-date">
                        ${esc(
                            formatDate(
                                match.date
                            )
                        )}
                    </div>
                `;
            }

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
            document.getElementById(
                "rbtvSearch"
            );

        const update =
            document.getElementById(
                "rbtvUpdate"
            );

        if (search) {

            search.addEventListener(
                "input",
                function () {

                    searchKeyword =
                        this.value
                            .trim()
                            .toLowerCase();

                    render();
                }
            );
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
