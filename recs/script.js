Site.md("recs.md", document.getElementById("recs")).then(root => {
    cards(root);
    Site.fill(root);
    Site.spirals(root);
});

function cards(root) {
    const els = [...root.children];
    root.innerHTML = "";
    let card = null;

    els.forEach(el => {
        if (el.tagName === "H1") {
            card = head(el);
            root.appendChild(card);
            return;
        }
        if (!card) return;

        const body = card.querySelector(".rec-body");
        const text = card.querySelector(".rec-text");

        if (el.tagName === "P" && el.children.length === 1 && el.firstElementChild.tagName === "EM"
            && el.textContent.trim() === el.firstElementChild.textContent.trim()) {
            card.querySelector(".rec-tag").textContent = el.textContent.trim();
            return;
        }

        const img = el.tagName === "P" && el.querySelector("img");
        if (img) {
            const fig = document.createElement("figure");
            fig.className = "rec-img";
            fig.appendChild(img);
            body.insertBefore(fig, text);
            if (el.textContent.trim()) text.appendChild(el);
            return;
        }

        if (el.tagName === "BLOCKQUOTE") {
            el.className = "rec-quote";
            card.appendChild(el);
            return;
        }

        text.appendChild(el);
    });
}

function head(h1) {
    const { pinned, text } = Site.title(h1);
    const [title, by] = text.split("·").map(s => s.trim());

    const card = document.createElement("article");
    card.className = "rec" + (pinned ? " pinned" : "");
    card.innerHTML = `
        <header class="rec-head">
            <h2 class="rec-title">${title}${by ? ` <span class="rec-by">${by}</span>` : ""}</h2>
            <div class="rec-meta">
                ${pinned ? `<span class="rec-pin" title="Pinned" aria-label="Pinned"><svg data-svg="pin"></svg></span>` : ""}
                <span class="rec-tag"></span>
            </div>
        </header>
        <div class="rec-body"><div class="rec-text"></div></div>`;
    return card;
}