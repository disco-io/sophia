Site.md("thoughts.md", document.getElementById("blog")).then(root => {
    posts(root);
    Site.spirals(root);
});

function posts(root) {
    const els = [...root.children];
    root.innerHTML = "";
    let post = null;

    els.forEach(el => {
        if (el.tagName === "H1") {
            post = head(el);
            root.appendChild(post);
            return;
        }
        if (!post) return;

        const body = post.querySelector(".tg-body");

        if (!post.dataset.dated && el.tagName === "P" && el.firstElementChild
            && el.firstElementChild.tagName === "EM" && el.firstChild === el.firstElementChild) {
            const date = el.firstElementChild;
            post.querySelector(".tg-date").textContent = date.textContent.trim();
            post.dataset.dated = "1";
            date.remove();
            const br = el.querySelector("br");
            if (br && el.firstChild === br) br.remove();
            if (!el.textContent.trim()) return;
        }

        if (el.tagName === "P" && poem(el)) el.classList.add("tg-poem");
        if (el.tagName === "BLOCKQUOTE") el.classList.add("tg-quote");
        body.appendChild(el);
    });
}

function poem(p) {
    if (!p.querySelector("br")) return false;
    const lines = p.innerHTML.split(/<br\s*\/?>/i)
        .map(s => s.replace(/<[^>]+>/g, "").trim());
    const real = lines.filter(Boolean);
    return real.length >= 2 && real.length === lines.length && real.every(s => s.length < 70);
}

function head(h1) {
    const { pinned, text: title } = Site.title(h1);

    const post = document.createElement("article");
    post.className = "tg-post" + (pinned ? " pinned" : "");
    post.innerHTML = `
        <div class="tg-jewel" aria-hidden="true"></div>
        <div class="tg-card">
            <header>
                <h2>${title}</h2>
                <p class="tg-date"></p>
            </header>
            <div class="tg-body"></div>
        </div>`;
    return post;
}