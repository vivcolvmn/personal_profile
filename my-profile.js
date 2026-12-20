document.addEventListener("DOMContentLoaded", () => {

    const content = document.getElementById("content");
    const tabs = document.querySelectorAll(".nav button");
    document.getElementById("year").textContent = new Date().getFullYear();

    /* ---------- Your content: edit here ---------- */

    const bio = [
        "I'm a full stack software engineer who builds and deploys web " +
        "applications. I'm most experienced with the PERN stack (PostgreSQL, " +
        "Express, React, and Node.js), and I pick up new tools quickly. I trained " +
        "in full-stack JavaScript at Techtonica and have built and deployed " +
        "multiple applications end to end.",

        "I came to software after working in the medical field, finance, and " +
        "sales. In healthcare, I developed precision and attention to detail. In " +
        "finance, I gained experience with financial record keeping using " +
        "QuickBooks, Excel, and the Microsoft Office suite. In sales, I built " +
        "strong customer communication, relationship-building, and problem-solving " +
        "skills.",

        "I'm currently building two projects with a social mission. The first is a " +
        "business-to-business food sharing app that connects grocery stores and " +
        "restaurants with shelters and food pantries to reduce food waste. The " +
        "second is a crowdfunding app that raises funds for people experiencing " +
        "homelessness, immigrants, refugees, and people living in war zones.",

        "I'm driven by curiosity, enjoy breaking complex problems into clear, " +
        "workable pieces, and I'm especially interested in how artificial " +
        "intelligence can be applied to them. I'm looking for a software " +
        "engineering role where I can keep growing, collaborate with a team, and " +
        "build products that address economic inequity and promote social growth."
    ];

    const photo = "resources/profile.jpg"; // add your picture at this path
    const resume = "resources/resume.pdf";            // add your resume at this path

    const projects = [
        { name: "Netflix Wireframe", note: "HTML/CSS only", url: "https://netflix-wireframe-project.onrender.com/" },
        { name: "Catstagram", url: "https://catstagram-project.onrender.com/" },
        { name: "Tic-Tac-Toe", url: "https://tic-tac-toe-project-pz0g.onrender.com/" },
        { name: "Guess the Secret Number", url: "https://gameproject-fe4h.onrender.com/" },
        { name: "Study Buddy App", url: "https://study-planner-2ngx.onrender.com/login" }
    ];

    const contacts = [
        { name: "E-mail", url: "mailto:vivcolvmn@gmail.com", sameTab: true },
        { name: "GitHub", url: "https://github.com/vivcolvmn" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/vivian-villanueva-13a4b130b/" }
    ];

    /* ---------- Helpers ---------- */

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function makeLink(item, className) {
        const a = el("a", className, item.name);
        a.href = item.url;
        if (!item.sameTab) {
            a.target = "_blank";
            a.rel = "noopener";
        }
        return a;
    }

    function makeLinkList(items) {
        const ul = el("ul", "link-list");
        items.forEach(item => {
            const li = el("li");
            const a = makeLink(item);
            if (item.note) a.appendChild(el("span", "", item.note));
            li.appendChild(a);
            ul.appendChild(li);
        });
        return ul;
    }

    /* ---------- Views (each returns the section to inject) ---------- */

    const views = {
        about() {
            const section = el("section", "view");
            section.appendChild(el("h2", "", "About Me"));

            const avatar = el("div", "avatar");
            avatar.appendChild(el("span", "avatar-fallback", "V"));
            const img = el("img");
            img.src = photo;
            img.alt = "Portrait of Vivian";
            img.addEventListener("error", () => img.remove()); // keep the "V" if no photo yet
            avatar.appendChild(img);
            section.appendChild(avatar);

            const bioBox = el("div", "bio");
            bio.forEach(paragraph => bioBox.appendChild(el("p", "", paragraph)));
            section.appendChild(bioBox);

            const resumeLink = makeLink({ name: "View Resume", url: resume }, "btn");
            section.appendChild(resumeLink);
            return section;
        },

        projects() {
            const section = el("section", "view");
            section.appendChild(el("h2", "", "Projects"));
            section.appendChild(makeLinkList(projects));
            return section;
        },

        contact() {
            const section = el("section", "view");
            section.appendChild(el("h2", "", "Contact"));
            section.appendChild(makeLinkList(contacts));
            return section;
        }
    };

    /* ---------- Switching between views ---------- */

    function show(name) {
        if (!views[name]) name = "about";

        tabs.forEach(tab => {
            const active = tab.dataset.view === name;
            tab.classList.toggle("active", active);
            if (active) tab.setAttribute("aria-current", "page");
            else tab.removeAttribute("aria-current");
        });

        content.replaceChildren(views[name]()); // the "view" class plays the fade-in
        history.replaceState(null, "", "#" + name);
    }

    tabs.forEach(tab => {
        tab.addEventListener("click", () => show(tab.dataset.view));
    });

    // Open the page named in the URL (#projects), otherwise start on About
    show(location.hash.slice(1) || "about");
});