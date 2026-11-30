const Site = (() => {
    const NS = "http://www.w3.org/2000/svg";
    let sheet;

    const load = () => sheet ??= fetch("/assets/ornaments.svg")
        .then(res => res.text())
        .then(text => new DOMParser().parseFromString(text, "image/svg+xml"));

    const build = (doc, name, cls) => {
        const sym = doc.getElementById(name);
        const svg = document.createElementNS(NS, "svg");
        for (const a of sym.attributes) {
            if (a.name !== "id") svg.setAttribute(a.name, a.value);
        }
        svg.setAttribute("aria-hidden", "true");
        svg.append(...[...sym.childNodes].map(n => document.importNode(n, true)));
        if (cls) svg.classList.add(...cls.split(/\s+/).filter(Boolean));
        return svg;
    };

    async function fill(root = document) {
        const doc = await load();
        root.querySelectorAll("svg[data-svg]").forEach(el => {
            const svg = build(doc, el.dataset.svg, el.getAttribute("class"));
            if (el.style.cssText) svg.style.cssText = el.style.cssText;
            el.replaceWith(svg);
        });
    }

    async function spirals(host, cols) {
        const doc = await load();
        const watch = new IntersectionObserver(items => {
            items.forEach(it => {
                if (it.isIntersecting) {
                    it.target.classList.add("in");
                    watch.unobserve(it.target);
                }
            });
        }, { threshold: 0.2 });

        const add = (box, flip) => {
            const tile = build(doc, "tile", flip ? "flip" : "");
            box.append(tile);
            watch.observe(tile);
        };

        document.querySelectorAll(".tg-mini").forEach(box => add(box));

        cols ??= ["left", "right"].map(side => {
            const col = document.createElement("div");
            col.className = "tg-col tg-side " + side;
            col.setAttribute("aria-hidden", "true");
            host.append(col);
            return col;
        });

        const lay = () => {
            cols.forEach(col => col.replaceChildren());
            const w = cols[0].offsetWidth;
            if (!w) return;
            const n = Math.max(1, Math.floor(host.offsetHeight / (w * 401 / 257 + 40)));
            for (let i = 0; i < n; i++) cols.forEach(col => add(col, i % 2));
        };

        lay();
        let last = window.innerWidth;
        window.addEventListener("resize", () => {
            if (Math.abs(window.innerWidth - last) > 40) {
                last = window.innerWidth;
                lay();
            }
        });
    }

    const md = (url, root) => fetch(url)
        .then(res => res.text())
        .then(text => {
            root.innerHTML = marked.parse(text);
            return root;
        });

    const title = h1 => {
        const raw = h1.innerHTML.trim();
        return { pinned: raw.startsWith("⚲"), text: raw.replace(/^(⚲|▷)\s*/, "") };
    };

    const nav = document.getElementById("navbar");
    if (nav) {
        fetch("/nav.html")
            .then(res => res.text())
            .then(html => {
                nav.innerHTML = html;
                if (nav.dataset.home) nav.querySelector('a[href="/"]').textContent = nav.dataset.home;
                nav.classList.remove("hidden");
            });
    }

    fill();

    return { fill, spirals, md, title };
})();