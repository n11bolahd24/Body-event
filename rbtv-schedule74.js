<style>
/* =========================
   RBTV AUTO SCHEDULE
========================= */

#rbtvSchedule {
    font-family: "Courier New", monospace;
    color: #fff;
    width: 100%;
    box-sizing: border-box;
}

#rbtvSchedule * {
    box-sizing: border-box;
}

.rbtv-topbar {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
    position: sticky;
    top: 0;
    z-index: 20;
    background: #050505;
    padding: 8px 0;
}

.rbtv-update-btn {
    background: #00d979;
    color: #000;
    border: 0;
    padding: 9px 14px;
    border-radius: 5px;
    cursor: pointer;
    font-family: inherit;
    font-weight: bold;
}

.rbtv-update-btn:hover {
    opacity: .85;
}

.rbtv-search-input {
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

.rbtv-search-input:focus {
    border-color: #00d979;
}

.rbtv-loading {
    text-align: center;
    padding: 25px 10px;
    color: #00d979;
}

.rbtv-error {
    background: #190707;
    border: 1px solid #6d2222;
    color: #ff8d8d;
    padding: 12px;
    border-radius: 6px;
    margin: 10px 0;
    font-size: 13px;
    word-break: break-word;
}

.rbtv-date {
    position: sticky;
    top: 50px;
    z-index: 10;
    background: #0b0b0b;
    border-left: 4px solid #00d979;
    color: #00d979;
    padding: 9px 12px;
    margin: 14px 0 8px;
    font-size: 14px;
    font-weight: bold;
}

.rbtv-card {
    background: #0d0d0d;
    border: 1px solid #222;
    border-radius: 7px;
    padding: 12px;
    margin-bottom: 9px;
    transition: .15s;
}

.rbtv-card:hover {
    border-color: #00d979;
}

.rbtv-card.live {
    border-left: 4px solid #00d979;
}

.rbtv-card.upcoming {
    border-left: 4px solid #e0b000;
}

.rbtv-card.waiting {
    border-left: 4px solid #777;
}

.rbtv-info {
    font-size: 11px;
    color: #999;
    margin-bottom: 8px;
    line-height: 1.6;
}

.rbtv-league {
    color: #00d979;
    font-weight: bold;
}

.rbtv-status {
    float: right;
    font-weight: bold;
}

.rbtv-status.live {
    color: #00d979;
}

.rbtv-status.upcoming {
    color: #e0b000;
}

.rbtv-status.waiting {
    color: #888;
}

.rbtv-match {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.rbtv-team {
    width: 38%;
    text-align: center;
    font-weight: bold;
    font-size: 13px;
}

.rbtv-team img {
    width: 38px;
    height: 38px;
    object-fit: contain;
    display: block;
    margin: 0 auto 6px;
}

.rbtv-vs {
    width: 24%;
    text-align: center;
    color: #777;
    font-size: 12px;
}

.rbtv-time {
    color: #00d979;
    font-weight: bold;
    font-size: 15px;
}

.rbtv-score {
    color: #fff;
    font-weight: bold;
    margin-top: 3px;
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
    font-size: 11px;
    font-weight: bold;
}

.rbtv-watch:hover {
    background: #00d979;
    color: #000;
}

.rbtv-watch.disabled {
    color: #555;
    border-color: #333;
    cursor: not-allowed;
}

.rbtv-noserver {
    color: #666;
    font-size: 10px;
    margin-top: 9px;
}

.rbtv-count {
    color: #777;
    font-size: 10px;
    margin: 8px 0;
}

@media (max-width: 600px) {
    .rbtv-team {
        width: 35%;
        font-size: 11px;
    }

    .rbtv-vs {
        width: 30%;
    }

    .rbtv-team img {
        width: 32px;
        height: 32px;
    }

    .rbtv-card {
        padding: 10px;
    }
}
</style>

<div id="rbtvSchedule">
    <div class="rbtv-topbar">
        <button class="rbtv-update-btn" onclick="RBTVSchedule.update()">
            UPDATE
        </button>

        <input
            id="rbtvSearch"
            class="rbtv-search-input"
            type="text"
            placeholder="Search team / league..."
            autocomplete="off"
        >
    </div>

    <div id="rbtvContent">
        <div class="rbtv-loading">
            Loading RBTV schedule...
        </div>
    </div>
</div>


(function () {
    "use strict";

    /* =========================================================
       CONFIG
    ========================================================= */

    const API = "https://www.rakettv.win/api/sports-stream";

    const SPORT_TYPE = "1";

    const TZ = "Asia/Jakarta";

    const container = document.getElementById("rbtvContent");
    const searchInput = document.getElementById("rbtvSearch");

    let allMatches = [];

    /* =========================================================
       WIB FORMAT
    ========================================================= */

    function formatDate(timestamp) {
        const d = new Date(Number(timestamp));

        return new Intl.DateTimeFormat("id-ID", {
            timeZone: TZ,
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        }).format(d);
    }

    function formatTime(timestamp) {
        const d = new Date(Number(timestamp));

        return new Intl.DateTimeFormat("id-ID", {
            timeZone: TZ,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }).format(d);
    }

    function getDateKey(timestamp) {
        const parts = new Intl.DateTimeFormat("en-CA", {
            timeZone: TZ,
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).formatToParts(new Date(Number(timestamp)));

        const obj = {};

        parts.forEach(p => {
            if (p.type !== "literal") {
                obj[p.type] = p.value;
            }
        });

        return `${obj.year}-${obj.month}-${obj.day}`;
    }

    /* =========================================================
       API POST
    ========================================================= */

    async function postAPI(payload) {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status} ${response.statusText}`
            );
        }

        return await response.json();
    }

    /* =========================================================
       GET LIVE MATCH LIST
    ========================================================= */

    async function fetchMatches() {

        const result = await postAPI({
            action: "live",
            sportType: SPORT_TYPE,
            date: Date.now()
        });

        console.log("========== RBTV LIVE RESULT ==========");
        console.log(result);

        let matches = Array.isArray(result.matches)
            ? result.matches
            : [];

        /*
         * Hanya sepakbola
         */
        matches = matches.filter(match =>
            String(match.sportType || SPORT_TYPE) === SPORT_TYPE
        );

        return matches;
    }

    /* =========================================================
       GET RBTV STREAM
    ========================================================= */

    async function fetchRBTVStreams(match) {

        /*
         * Kalau dari action live sudah ada source RBTV,
         * langsung pakai.
         */
        let rbtvSources = Array.isArray(match.sources)
            ? match.sources.filter(src =>
                String(src.source || "").toLowerCase() === "rbtv"
                ||
                String(src.id || "").toLowerCase().startsWith("rbtv-")
            )
            : [];

        if (rbtvSources.length) {
            return rbtvSources.map(src => ({
                id: src.id,
                name: src.label || "RBTV",
                url: src.url
            }));
        }

        /*
         * Kalau action live belum memberikan source RBTV,
         * panggil action rbtv khusus pertandingan tersebut.
         */
        try {

            const result = await postAPI({
                action: "rbtv",
                matchId: match.id,
                sportType: match.sportType || SPORT_TYPE,
                date: match.date
            });

            console.log(
                "========== RBTV STREAM ==========",
                match.homeName,
                "vs",
                match.awayName
            );

            console.log(result);

            const streams = Array.isArray(result.streams)
                ? result.streams
                : [];

            return streams
                .filter(stream => stream && stream.url)
                .map(stream => ({
                    id: stream.id,
                    name: stream.label || "RBTV",
                    url: stream.url
                }));

        } catch (error) {

            console.warn(
                "RBTV stream gagal:",
                match.homeName,
                "vs",
                match.awayName,
                error
            );

            return [];
        }
    }

    /* =========================================================
       LOAD ALL MATCHES + RBTV STREAM
    ========================================================= */

    async function loadSchedule() {

        container.innerHTML = `
            <div class="rbtv-loading">
                Loading RBTV schedule...
            </div>
        `;

        try {

            const matches = await fetchMatches();

            console.log(
                "RBTV MATCH TOTAL:",
                matches.length
            );

            /*
             * Ambil RBTV stream masing-masing pertandingan.
             * Dibuat berurutan supaya tidak membebani endpoint.
             */
            const processed = [];

            for (let i = 0; i < matches.length; i++) {

                const match = matches[i];

                const streams = await fetchRBTVStreams(match);

                processed.push({
                    ...match,
                    rbtvStreams: streams
                });
            }

            allMatches = processed;

            console.log(
                "RBTV MATCH WITH STREAM:",
                allMatches.filter(m =>
                    m.rbtvStreams &&
                    m.rbtvStreams.length
                ).length
            );

            renderSchedule();

        } catch (error) {

            console.error("RBTV schedule error:", error);

            container.innerHTML = `
                <div class="rbtv-error">
                    <b>Gagal mengambil jadwal RBTV</b><br><br>
                    ${escapeHTML(error.message)}
                </div>
            `;
        }
    }

    /* =========================================================
       STATUS
    ========================================================= */

    function getStatus(match) {

        const now = Date.now();
        const matchTime = Number(match.date || 0);

        const apiStatus =
            String(match.status || "").toLowerCase();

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

        if (matchTime > now) {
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

    /* =========================================================
       ESCAPE HTML
    ========================================================= */

    function escapeHTML(str) {

        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    /* =========================================================
       LOGO
    ========================================================= */

    function logo(url) {

        if (!url) {
            return "";
        }

        return `
            <img
                src="${escapeHTML(url)}"
                loading="lazy"
                onerror="this.style.display='none'"
            >
        `;
    }

    /* =========================================================
       WATCH
    ========================================================= */

    window.RBTVSchedule = {

        watch: function (url, name) {

            if (!url) {
                return;
            }

            /*
             * Simpan stream yang dipilih.
             * Ganti bagian ini kalau player kamu ingin
             * langsung menerima URL lewat fungsi lain.
             */
            window.dispatchEvent(
                new CustomEvent("rbtvWatch", {
                    detail: {
                        url: url,
                        name: name
                    }
                })
            );

            /*
             * Kalau kamu sudah punya player dengan fungsi:
             *
             * playStream(url)
             *
             * bisa aktifkan:
             *
             * if (typeof playStream === "function") {
             *     playStream(url);
             * }
             */

            console.log("RBTV STREAM:", name, url);

            /*
             * Default:
             * buka stream di tab baru.
             *
             * Hapus bagian ini jika nanti tombol Watch
             * disambungkan ke player kamu.
             */
            window.open(url, "_blank");
        },

        update: function () {
            loadSchedule();
        }
    };

    /* =========================================================
       RENDER MATCH
    ========================================================= */

    function renderMatch(match, no) {

        const status = getStatus(match);

        const home = escapeHTML(
            match.homeName || "Home"
        );

        const away = escapeHTML(
            match.awayName || "Away"
        );

        const league = escapeHTML(
            match.league ||
            match.category ||
            "Football"
        );

        const score =
            match.score ||
            (
                match.stats &&
                Array.isArray(match.stats.score)
                    ? match.stats.score.join(" - ")
                    : ""
            );

        let serverHTML = "";

        const streams = Array.isArray(match.rbtvStreams)
            ? match.rbtvStreams
            : [];

        if (streams.length) {

            serverHTML = streams
                .map((stream, index) => {

                    const streamName =
                        stream.name ||
                        `RBTV ${index + 1}`;

                    const safeUrl =
                        String(stream.url || "")
                            .replace(/\\/g, "\\\\")
                            .replace(/'/g, "\\'");

                    const safeName =
                        String(streamName)
                            .replace(/\\/g, "\\\\")
                            .replace(/'/g, "\\'");

                    return `
                        <button
                            class="rbtv-watch"
                            onclick="RBTVSchedule.watch('${safeUrl}','${safeName}')"
                        >
                            ${escapeHTML(streamName)}
                        </button>
                    `;
                })
                .join("");

        } else {

            serverHTML = `
                <div class="rbtv-noserver">
                    RBTV stream belum tersedia
                </div>
            `;
        }

        return `
            <div
                class="rbtv-card ${status.className}"
                data-search="${escapeHTML(
                    (
                        home +
                        " " +
                        away +
                        " " +
                        league
                    ).toLowerCase()
                )}"
            >

                <div class="rbtv-info">

                    <span class="rbtv-league">
                        ${league}
                    </span>

                    <span class="rbtv-status ${status.className}">
                        ${status.text}
                    </span>

                    <br>

                    NO. ${no}
                    &nbsp;|&nbsp;
                    ${formatTime(match.date)} WIB

                    ${
                        score
                            ? `&nbsp;|&nbsp; SCORE ${escapeHTML(score)}`
                            : ""
                    }

                </div>

                <div class="rbtv-match">

                    <div class="rbtv-team">
                        ${logo(match.homeBadge)}
                        <div>${home}</div>
                    </div>

                    <div class="rbtv-vs">

                        <div class="rbtv-time">
                            ${formatTime(match.date)}
                        </div>

                        ${
                            score
                                ? `<div class="rbtv-score">${escapeHTML(score)}</div>`
                                : `<div>VS</div>`
                        }

                    </div>

                    <div class="rbtv-team">
                        ${logo(match.awayBadge)}
                        <div>${away}</div>
                    </div>

                </div>

                <div class="rbtv-servers">
                    ${serverHTML}
                </div>

            </div>
        `;
    }

    /* =========================================================
       RENDER SCHEDULE
    ========================================================= */

    function renderSchedule() {

        if (!allMatches.length) {

            container.innerHTML = `
                <div class="rbtv-loading">
                    Tidak ada pertandingan RBTV.
                </div>
            `;

            return;
        }

        const sorted = [...allMatches]
            .sort((a, b) =>
                Number(a.date || 0) -
                Number(b.date || 0)
            );

        let html = "";

        let currentDate = "";

        let no = 1;

        sorted.forEach(match => {

            const dateKey = getDateKey(match.date);

            if (dateKey !== currentDate) {

                currentDate = dateKey;

                html += `
                    <div class="rbtv-date">
                        ${formatDate(match.date)}
                    </div>
                `;
            }

            html += renderMatch(match, no);

            no++;
        });

        html += `
            <div class="rbtv-count">
                Total pertandingan: ${sorted.length}
            </div>
        `;

        container.innerHTML = html;
    }

    /* =========================================================
       SEARCH
    ========================================================= */

    searchInput.addEventListener("input", function () {

        const keyword =
            this.value
                .trim()
                .toLowerCase();

        const cards =
            container.querySelectorAll(".rbtv-card");

        cards.forEach(card => {

            const data =
                card.getAttribute("data-search") || "";

            card.style.display =
                !keyword || data.includes(keyword)
                    ? ""
                    : "none";
        });

        /*
         * Sembunyikan heading tanggal kalau
         * tidak ada pertandingan yang terlihat
         */
        const dates =
            container.querySelectorAll(".rbtv-date");

        dates.forEach(dateHeader => {

            let next = dateHeader.nextElementSibling;

            let found = false;

            while (next && !next.classList.contains("rbtv-date")) {

                if (
                    next.classList.contains("rbtv-card") &&
                    next.style.display !== "none"
                ) {
                    found = true;
                    break;
                }

                next = next.nextElementSibling;
            }

            dateHeader.style.display =
                found ? "" : "none";
        });
    });

    /* =========================================================
       FIRST LOAD
    ========================================================= */

    loadSchedule();

})();
