<div id="rbtvSchedule">
    <div style="color:#00d979;font-family:monospace;padding:15px">
        Loading RBTV...
    </div>
</div>

<script>
(async function () {

    const API = "https://www.rakettv.win/api/sports-stream";
    const box = document.getElementById("rbtvSchedule");

    try {

        console.log("RBTV: START");

        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                action: "live",
                sportType: "1",
                date: Date.now()
            })
        });

        console.log("RBTV HTTP:", response.status);

        const result = await response.json();

        console.log("RBTV RESULT:", result);
        console.log("RBTV MATCHES:", result.matches);

        const matches = Array.isArray(result.matches)
            ? result.matches
            : [];

        box.innerHTML = `
            <div style="
                color:#00d979;
                background:#111;
                padding:15px;
                font-family:monospace;
                border:1px solid #333;
                border-radius:6px;
            ">
                <b>RBTV API BERHASIL</b><br><br>

                HTTP: ${response.status}<br>
                TOTAL MATCH: ${matches.length}<br><br>

                ${
                    matches.length
                    ? "Data pertandingan berhasil diterima."
                    : "API berhasil tetapi matches kosong."
                }
            </div>
        `;

    } catch (error) {

        console.error("RBTV ERROR:", error);

        box.innerHTML = `
            <div style="
                color:#ff6666;
                background:#111;
                padding:15px;
                font-family:monospace;
                border:1px solid #633;
                border-radius:6px;
            ">
                <b>RBTV ERROR</b><br><br>
                ${error.message}
            </div>
        `;
    }

})();
</script>
