window.App = (() => {

    const state = { i: 0, int: null, total: 0, time: 5000 };

    const sections = {
        instalacion: {
            title: "GUÍA DE INSTALACIÓN",
            images: [
                "assets/instalacion1.png",
                "assets/instalacion2.png"
            ],
            videos: ["https://www.youtube.com/embed/w2vpSiq_0wg"],
            time: 5000
        },
        conectividad: {
            title: "MANUAL DE CONEXIÓN",
            images: [
                "assets/conectividad1.png",
                "assets/conectividad2.png",
                "assets/conectividad3.png",
                "assets/conectividad5.png"
            ],
            videos: [
                "https://www.youtube.com/embed/ooWcwz7SzjY",
                "https://www.youtube.com/embed/cRLE9cztoGI",
                "https://www.youtube.com/embed/NbfgQaY5-D8"
            ],
            time: 5000
        },
        aplicaciones: {
            title: "ECOSISTEMA DE APLICACIONES",
            images: [
                "assets/app1.png",
                "assets/app3.png",
                "assets/app4.png",
                "assets/app5.png",
                "assets/app6.png",
                "assets/app7.png"
            ],
            videos: ["https://www.youtube.com/embed/jsWYlU9T_bY"],
            time: 5000
        }
    };

    const renderSection = key => {
        const s = sections[key];
        if (!s) return;

        clearInterval(state.int);
        state.i = 0;
        state.total = s.images.length;
        state.time = s.time;

        const content = document.getElementById("content-area");

        // 🔥 BOTONES DE DESCARGA SOLO EN APLICACIONES
        const downloads = key === "aplicaciones" ? `
            <div class="downloads">
                <h4 class="download-title">CENTRO DE DESCARGAS</h4>
                <div class="download-buttons">
                    <a href="https://quizwiz.onescreensolutions.com/" target="_blank" class="download-btn quizwiz">
                        QUIZWIZ
                    </a>
                    <a href="https://class.onescreensolutions.com/entrance" target="_blank" class="download-btn class">
                        ONESCREEN CLASS
                    </a>
                </div>
            </div>
        ` : "";

        content.innerHTML = `
            <h2 class="title">${s.title}</h2>

            <!-- SLIDER -->
            <div class="slider">
                <div class="slider-viewport">
                    <div class="slider-track" id="slider-track">
                        ${s.images.map(img => `
                            <div class="slide">
                                <img src="${img}" alt="imagen">
                            </div>
                        `).join("")}
                    </div>
                </div>

                ${state.total > 1 ? `
                    <button class="nav prev">❮</button>
                    <button class="nav next">❯</button>
                ` : ""}
            </div>

            <!-- VIDEOS -->
            <div class="videos">
                ${s.videos.map((v, i) => `
                    <div class="video">

                        <div class="video-header">
                            <span class="video-module">MÓDULO ${i + 1}</span>
                            <h3 class="video-title">Video Tutorial Interactivo</h3>
                        </div>

                        <iframe src="${v}" allowfullscreen></iframe>
                    </div>
                `).join("")}
            </div>

            ${downloads}
        `;

        // Eventos slider
        const prev = document.querySelector(".prev");
        const next = document.querySelector(".next");

        if (prev) prev.onclick = () => move(-1);
        if (next) next.onclick = () => move(1);

        // Lightbox
        document.querySelectorAll(".slide img").forEach(img => {
            img.onclick = () => open(img.src);
        });

        update();
        if (state.total > 1) auto();
    };

    const move = d => {
        clearInterval(state.int);
        state.i = (state.i + d + state.total) % state.total;
        update();
        auto();
    };

    const update = () => {
        const t = document.getElementById("slider-track");
        if (t) {
            t.style.transform = `translateX(-${state.i * 100}%)`;
        }
    };

    const auto = () => {
        state.int = setInterval(() => {
            state.i = (state.i + 1) % state.total;
            update();
        }, state.time);
    };

    const open = src => {
        const img = document.getElementById("lightbox-img");
        const box = document.getElementById("lightbox");

        if (img && box) {
            img.src = src;
            box.classList.add("active");
        }
    };

    const closeLightbox = () => {
        document.getElementById("lightbox").classList.remove("active");
    };

    return { renderSection, closeLightbox };

})();


// EVENTOS
document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".nav-btn").forEach(b => {
        b.addEventListener("click", () => {
            App.renderSection(b.dataset.section);
        });
    });

    document.getElementById("lightbox")
        ?.addEventListener("click", App.closeLightbox);

});