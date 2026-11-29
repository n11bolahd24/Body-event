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
       STYLE
    ============================== */

    const style = document.createElement("style");

    style.textContent = `
        #rbtvSchedule {
            width: 100%;
            color: #fff;
            font-family: "Courier New", monospace;
        }

        #rbtvSchedule * {
            box-sizing: border-box;
        }

        .rbtv-toolbar {
            display: flex;
            gap: 8px;
            margin-bottom: 12px;
        }

        .rbtv-update {
            background: #00d979;
            color: #000;
            border: 0;
            border-radius: 5px;
            padding: 9px 14px;
            cursor: pointer;
            font-family: inherit;
            font-weight: bold;
        }

        .rbtv-search {
            flex: 1;
            min-width: 0;
            background: #111;
            color: #fff;
            border: 1px solid #333;
            border-radius: 5px;
            padding: 9px 12px;
            font-family: inherit;
            outline: none;
        }

        .rbtv-search:focus {
            border-color: #00d979;
        }

        .rbtv-loading {
            color: #00d979;
            text-align: center;
            padding: 20px;
            font-size: 13px;
        }

        .rbtv-error {
            color: #ff7777;
            background: #160808;
            border: 1px solid #5c2222;
            padding: 14px;
            border-radius: 6px;
            font-size: 12px;
        }

        .rbtv-date {
            color: #00d979;
            background: #0b0b0b;
            border-left: 4px solid #00d979;
            padding: 9px 12px;
            margin: 14px 0 8px;
            font-size: 13px;
            font-weight: bold;
        }

        .rbtv-card {
            background: #0d0d0d;
            border: 1px solid #222;
            border-left: 4px solid #555;
            border-radius: 6px;
            padding: 11px;
            margin-bottom: 9px;
        }

        .rbtv-card.live {
            border-left-color: #00d979;
        }

        .rbtv-card.upcoming {
            border-left-color: #e0b000;
        }

        .rbtv-meta {
            display: flex;
            justify-content: space-between;
            gap: 8px;
            color: #888;
            font-size: 10px;
            margin-bottom: 10px;
        }

        .rbtv-league {
            color: #00d979;
            font-weight: bold;
        }

        .rbtv-status.live {
            color: #00d979;
            font-weight: bold;
        }

        .rbtv-status.upcoming {
            color: #e0b000;
            font-weight: bold;
        }

        .rbtv-status.waiting {
            color: #777;
            font-weight: bold;
        }

        .rbtv-match {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }

        .rbtv-team {
            width: 40%;
            text-align: center;
            font-size: 12px;
            font-weight: bold;
            line-height: 1.35;
        }

        .rbtv-team img {
            width: 40px;
            height: 40px;
            object-fit: contain;
            display: block;
            margin: 0 auto 6px;
        }

        .rbtv-center {
            width: 20%;
            text-align: center;
        }

        .rbtv-time {
            color: #00d979;
            font-size: 14px;
            font-weight: bold;
        }

        .rbtv-score {
            color: #fff;
            font-weight: bold;
            font-size: 12px;
            margin-top: 3px;
        }

        .rbtv-vs {
            color: #777;
            font-size: 10px;
        }

        .rbtv-servers {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 11px;
        }

        .rbtv-watch {
            background: #111;
            color: #00d979;
            border: 1px solid #00d979;
            border-radius: 4px;
            padding: 6px 9px;
            cursor: pointer;
            font-family: inherit;
            font-size: 10px;
            font-weight: bold;
        }

        .rbtv-watch:hover {
            background: #00d979;
            color: #000;
        }

        .rbtv-watch.loading {
            opacity: .6;
            cursor: wait;
        }

        .rbtv-total {
            color: #777;
            font-size: 10px;
            padding: 8px 0 15px;
        }

        .rbtv-empty {
            text-align: center;
            color: #777;
            padding: 25px 10px;
        }

        @media (max-width: 600px) {
            .rbtv-team {
                font-size: 10px;
            }

            .rbtv-team img {
                width: 32px;
                height: 32px;
            }

            .rbtv-time {
                font-size: 12px;
            }
        }
    `;

    document.head.appendChild(style);

    let allMatches = [];
    let searchKeyword = "";

    /* ==============================
       UTILITY
    ============================== */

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

    /* ==============================
       API POST
    ============================== */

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

    /* ==============================
       GET MATCHES
    ============================== */

    async function fetchMatches() {

        const result = await postAPI({
            action: "live",
            sportType: SPORT_TYPE,
            date: Date.now()
        });

        console.log("========== RBTV RESULT ==========");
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

        /*
         * Hilangkan duplicate ID
         */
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

    /* ==============================
       GET RBTV STREAM
    ============================== */

    async function fetchRBTV(match) {

        /*
         * Cek source RBTV jika sudah tersedia
         * pada response live.
         */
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

        /*
         * Jika belum ada RBTV source,
         * ambil melalui action rbtv.
         */
        const result = await postAPI({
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

    /* ==============================
       PLAY STREAM
    ============================== */

    async function watchRBTV(
        button,
        matchId
    ) {

        const match =
            allMatches.find(function (item) {
                return String(item.id) ===
                       String(matchId);
            });

        if (!match) {
            return;
        }

        button.classList.add("loading");
        button.textContent = "LOADING...";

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

            /*
             * Event untuk player eksternal.
             */
            window.dispatchEvent(
                new CustomEvent(
                    "rbtvWatch",
                    {
                        detail: {
                            url: stream.url,
                            name:
                                stream.label ||
                                "RBTV",
                            match: match
                        }
                    }
                )
            );

            /*
             * Jika kamu sudah punya fungsi player
             * playStream(url), otomatis gunakan.
             */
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

            /*
             * Fallback:
             * buka stream.
             */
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

    /* ==============================
       TOOLBAR
    ============================== */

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

    /* ==============================
       RENDER MATCH
    ============================== */

    function renderMatch(
        match,
        number
    ) {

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

                    <div class="rbtv-team">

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

                        <div>
                            ${esc(home)}
                        </div>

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

                    <div class="rbtv-team">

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

                        <div>
                            ${esc(away)}
                        </div>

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

    /* ==============================
       RENDER
    ============================== */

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
        let number = 1;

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
                renderMatch(
                    match,
                    number
                );

            number++;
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

    /* ==============================
       TOOLBAR EVENTS
    ============================== */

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

    /* ==============================
       LOAD
    ============================== */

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

    /* ==============================
       START
    ============================== */

    loadSchedule();

})();
