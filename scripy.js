window.addEventListener("load", () => {
    const overlay = document.getElementById("welcomeOverlay");
    if (overlay) {
        setTimeout(() => overlay.classList.add("hide"), 800);
    }
});

const shapes = ["shape-star", "shape-heart", "shape-triangle", "shape-circle"];
let lastTime = 0;

document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastTime < 45) return;
    lastTime = now;

    const el = document.createElement("span");
    const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
    el.className = `cursor-shape ${randomShape}`;
    el.style.left = e.clientX + "px";
    el.style.top = e.clientY + "px";
    document.body.appendChild(el);

    requestAnimationFrame(() => el.classList.add("fade-out"));
    setTimeout(() => el.remove(), 600);
});

const projectsData = [
    { id: "01", title: "Loyiha 1", category: "web", catLabel: "Veb-sayt", desc: "HTML va CSS yordamida yaratilgan zamonaviy veb-sahifa.", tech: ["HTML5", "CSS3"], link: "#" },
    { id: "02", title: "Loyiha 2", category: "web", catLabel: "Veb-sayt", desc: "Kreativ dizayn va responsiv tuzilmaga ega veb-loyiha.", tech: ["HTML", "CSS", "Flexbox"], link: "#" },
    { id: "03", title: "Loyiha 3", category: "design", catLabel: "Dizayn & Art", desc: "Qog'ozda chizilgan va raqamlashtirilgan mualliflik illyustratsiyalari.", tech: ["Illyustratsiya", "Dizayn"], link: "#" },
    { id: "04", title: "Loyiha 4", category: "web", catLabel: "Veb-sayt", desc: "Zamonaviy interfeysga ega interaktiv veb-ilova.", tech: ["HTML", "CSS", "JS"], link: "#" },
    { id: "05", title: "Loyiha 5", category: "web", catLabel: "Veb-sayt", desc: "CSS Grid asosida qurilgan chiroyli galereya sahifasi.", tech: ["HTML5", "CSS Grid"], link: "#" },
    { id: "06", title: "Loyiha 6", category: "design", catLabel: "Dizayn & Art", desc: "Kreativ poster va grafik dizayn ishlari to'plami.", tech: ["Grafik Dizayn", "Tipografika"], link: "#" },
    { id: "07", title: "Loyiha 7", category: "web", catLabel: "Veb-sayt", desc: "JavaScript orqali ishlaydigan qulay veb-vosita.", tech: ["HTML", "CSS", "JavaScript"], link: "#" },
    { id: "08", title: "Loyiha 8", category: "design", catLabel: "Dizayn & Art", desc: "Daftar varaqlarida yaratilgan personajlar eskizlari.", tech: ["Sketching", "Art"], link: "#" },
    { id: "09", title: "Loyiha 9", category: "web", catLabel: "Veb-sayt", desc: "Kundalik vazifalarni rejalashtirish uchun veb-sahifa.", tech: ["JavaScript", "CSS3"], link: "#" },
    { id: "10", title: "Loyiha 10", category: "design", catLabel: "Dizayn & Art", desc: "Scrapbook uslubidagi shaxsiy dizayn konsepti.", tech: ["UI/UX", "HTML/CSS"], link: "#" }
];

const projectsGrid = document.getElementById("projectsGrid");

if (projectsGrid) {
    function renderProjects(filter = "all") {
        projectsGrid.innerHTML = "";
        const filtered = filter === "all"
            ? projectsData
            : projectsData.filter(item => item.category === filter);

        filtered.forEach(project => {
            const card = document.createElement("div");
            card.className = "project-card";
            card.innerHTML = `
                <div>
                    <div class="project-top">
                        <span class="project-num">#${project.id}</span>
                        <span class="project-cat">${project.catLabel}</span>
                    </div>
                    <h3>${project.title}</h3>
                    <p>${project.desc}</p>
                </div>
                <span class="project-more">Batafsil ko'rish →</span>
            `;
            card.addEventListener("click", () => openModal(project));
            projectsGrid.appendChild(card);
        });
    }

    renderProjects();

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderProjects(btn.dataset.filter);
        });
    });
}

const modal = document.getElementById("projectModal");
function openModal(project) {
    if (!modal) return;
    document.getElementById("modalCategory").textContent = project.catLabel;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalDesc").textContent = project.desc;
    document.getElementById("modalLink").href = project.link;

    const techBox = document.getElementById("modalTech");
    techBox.innerHTML = project.tech.map(t => `<span>${t}</span>`).join("");

    modal.classList.add("open");
}

const closeModalBtn = document.getElementById("closeModal");
if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => modal.classList.remove("open"));
}
if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
    });
}

function copyText(text, btn) {
    navigator.clipboard.writeText(text);
    const original = btn.textContent;
    btn.textContent = "Nusxalandi ✓";
    setTimeout(() => btn.textContent = original, 2000);
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("senderName").value;
        const status = document.getElementById("formStatus");
        status.textContent = `Rahmat, ${name}! Xabaringiz qabul qilindi ✨`;
        e.target.reset();
    });
}
