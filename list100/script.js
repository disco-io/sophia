fetch("list100.txt")
    .then(res => res.text())
    .then(data => {
        const list = document.getElementById("list100");
        const lines = data.split("\n").map(l => l.trim()).filter(Boolean);
        let n = 0;

        lines.forEach(line => {
            const li = document.createElement("li");

            if (line.startsWith("...")) {
                li.className = "pl-more";
                li.textContent = line;
                list.appendChild(li);
                return;
            }

            n++;
            const done = line.startsWith("✓");
            let text = line.replace(/^✓\s*/, "");
            let note = "";
            const m = done && text.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
            if (m) {
                text = m[1];
                note = m[2];
            }

            li.className = "pl-item" + (done ? " done" : "");
            li.innerHTML = `<span class="pl-num">${n}</span><span class="pl-text"></span>`;
            if (done) li.setAttribute("aria-label", "Done: " + text);
            const span = li.querySelector(".pl-text");
            span.textContent = text;
            if (note) {
                const em = document.createElement("em");
                em.textContent = ` (${note})`;
                span.appendChild(em);
            }
            list.appendChild(li);

            if (n % 5 === 0 && lines.length - 1 > n) {
                const sep = document.createElement("li");
                sep.className = "pl-fern";
                sep.setAttribute("aria-hidden", "true");
                sep.innerHTML = '<svg data-svg="fern"></svg>';
                list.appendChild(sep);
            }
        });

        Site.fill(list);
        Site.spirals(document.querySelector(".pl-main"), [...document.querySelectorAll(".pl-frame .tg-col")]);
    });