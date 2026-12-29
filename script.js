const PROJECTS = [
      {
        title: "StudentHub",
        description: "An all-in-one student planner web app to help keep school life, assignments, and plans in one place.",
        tags: ["Web app", "Student life", "HTML", "CSS", "JavaScript", "Firebase"],
        link: "https://sites.google.com/view/studenthub-planner/studenthub-planner",
        featured: true
      }
    ];

    (function () {
      "use strict";

      const views = Array.from(document.querySelectorAll(".view"));
      const navButtons = Array.from(document.querySelectorAll("[data-view-target]"));
      const projectGrid = document.getElementById("project-grid");
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let activeView = "home";

      function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
        });
      }

      function renderProjects() {
        const cards = PROJECTS.filter(function (project) { return !project.featured; }).map(function (project, index) {
          const tags = Array.isArray(project.tags) ? project.tags : [];
          const tagMarkup = tags.map(function (tag) {
            return "<span>" + escapeHTML(tag) + "</span>";
          }).join("");
          const cardContent = '<span class="card-index">' + String(index + 1).padStart(2, "0") +
            ' / PROJECT</span><span class="card-orbit" aria-hidden="true"></span><span class="card-bottom">' +
            '<h3>' + escapeHTML(project.title) + '</h3><p class="project-description">' +
            escapeHTML(project.description) + '</p><span class="tag-list">' + tagMarkup +
            '</span><span class="tap-link">' + (project.link ? "Tap to view" : "In progress") + '</span></span>';
          if (project.link) {
            return '<a class="tilt-card project-card" data-tone="lime" href="' + escapeHTML(project.link) +
              '" target="_blank" rel="noopener noreferrer">' + cardContent + '</a>';
          }
          return '<article class="tilt-card project-card" data-tone="lime">' + cardContent + '</article>';
        }).join("");
        projectGrid.innerHTML = cards +
          '<article class="tilt-card project-card coming-card" data-tone="paper"><span class="card-index">NEXT / SOON</span>' +
          '<span class="card-orbit" aria-hidden="true"></span><span class="card-bottom"><h3>More Projects Coming Soon</h3>' +
          '<p class="project-description">I’m always learning and making. Check back to see what comes next.</p>' +
          '<span class="tap-link">Stay tuned</span></span></article>';
      }

      function animateWords(container) {
        if (!container || container.dataset.wordsReady) return;
        const text = container.innerHTML;
        container.innerHTML = text.replace(/(<[^>]+>)|([^\s<]+)/g, function (match, tag, word) {
          return tag || '<span class="reveal-word">' + word + '</span> ';
        });
        container.dataset.wordsReady = "true";
        if (!reduceMotion && window.gsap && window.ScrollTrigger) {
          gsap.fromTo(container.querySelectorAll(".reveal-word"),
            { yPercent: 70, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: .65, stagger: .035, ease: "power3.out",
              scrollTrigger: { trigger: container, start: "top 82%", once: true } });
        }
      }

      function showView(name) {
        const destination = views.find(function (view) { return view.dataset.view === name; });
        if (!destination) return;
        activeView = name;
        views.forEach(function (view) {
          const selected = view === destination;
          view.classList.toggle("is-active", selected);
          view.setAttribute("aria-hidden", selected ? "false" : "true");
          if ("inert" in view) view.inert = !selected;
        });
        document.querySelectorAll(".nav-button").forEach(function (button) {
          if (button.dataset.viewTarget === name) button.setAttribute("aria-current", "page");
          else button.removeAttribute("aria-current");
        });
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        if (name === "home") {
          animateWords(document.querySelector(".reveal-copy"));
          if (window.ScrollTrigger) window.setTimeout(function () { ScrollTrigger.refresh(); }, 80);
        }
        const heading = destination.querySelector("h1");
        if (!reduceMotion && window.gsap && heading) {
          gsap.fromTo(heading, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .65, ease: "power3.out" });
        }
      }

      navButtons.forEach(function (button) {
        button.addEventListener("click", function () { showView(button.dataset.viewTarget); });
      });

      renderProjects();
      if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
      }
      animateWords(document.querySelector(".reveal-copy"));
      if (window.ScrollTrigger) ScrollTrigger.refresh();

      document.querySelectorAll(".tilt-card").forEach(function (card) {
        card.addEventListener("pointermove", function (event) {
          if (reduceMotion || event.pointerType === "touch") return;
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - .5;
          const y = (event.clientY - bounds.top) / bounds.height - .5;
          card.style.transform = "perspective(900px) rotateX(" + (-y * 5).toFixed(2) +
            "deg) rotateY(" + (x * 5).toFixed(2) + "deg) translateY(-3px)";
        });
        card.addEventListener("pointerleave", function () { card.style.transform = ""; });
        if (card.classList.contains("hobby-card")) {
          card.addEventListener("click", function () {
            const expanded = card.classList.toggle("is-expanded");
            card.setAttribute("aria-expanded", String(expanded));
          });
        }
      });

      const STUDENTHUB_SCREENS = [
        { name: "Login", src: "assets/images/studenthub-login.png" },
        { name: "Dashboard", src: "assets/images/studenthub-dashboard.png" },
        { name: "Notes", src: "assets/images/studenthub-notes.png" },
        { name: "Schedule", src: "assets/images/studenthub-schedule.png" },
        { name: "Calendar", src: "assets/images/studenthub-calendar.png" },
        { name: "Homework", src: "assets/images/studenthub-homework.png" }
      ];
      const galleryTabs = document.getElementById("gallery-tabs");
      const galleryThumbs = document.getElementById("gallery-thumbnails");
      const galleryMain = document.getElementById("gallery-main");
      const galleryStage = document.getElementById("gallery-stage");
      const lightbox = document.getElementById("lightbox");
      const lightboxImage = document.getElementById("lightbox-image");
      const lightboxClose = document.getElementById("lightbox-close");
      let selectedScreen = 0;

      galleryTabs.innerHTML = STUDENTHUB_SCREENS.map(function (screen, index) {
        return '<button class="gallery-tab' + (index === 0 ? ' is-active' : '') +
          '" type="button" role="tab" aria-selected="' + (index === 0) +
          '" data-screen="' + index + '">' + screen.name + '</button>';
      }).join("");
      galleryThumbs.innerHTML = STUDENTHUB_SCREENS.map(function (screen, index) {
        return '<button class="gallery-thumb' + (index === 0 ? ' is-active' : '') +
          '" type="button" data-screen="' + index + '" aria-label="View ' + screen.name + ' screenshot">' +
          '<img src="' + screen.src + '" alt="StudentHub ' + screen.name + ' screenshot"></button>';
      }).join("");

      function showScreen(index) {
        if (index < 0 || index >= STUDENTHUB_SCREENS.length) return;
        selectedScreen = index;
        const screen = STUDENTHUB_SCREENS[index];
        document.querySelectorAll(".gallery-tab").forEach(function (tab, tabIndex) {
          const active = tabIndex === index;
          tab.classList.toggle("is-active", active);
          tab.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".gallery-thumb").forEach(function (thumb, thumbIndex) {
          thumb.classList.toggle("is-active", thumbIndex === index);
        });
        if (window.gsap && !reduceMotion) {
          gsap.to(galleryMain, {
            opacity: 0,
            x: 18,
            duration: .18,
            ease: "power2.in",
            onComplete: function () {
              galleryMain.src = screen.src;
              galleryMain.alt = "StudentHub " + screen.name + " screen";
              gsap.fromTo(galleryMain, { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: .35, ease: "power3.out" });
            }
          });
        } else {
          galleryMain.src = screen.src;
          galleryMain.alt = "StudentHub " + screen.name + " screen";
        }
        if (lightbox.classList.contains("is-open")) {
          lightboxImage.src = screen.src;
          lightboxImage.alt = "Expanded StudentHub " + screen.name + " screenshot";
        }
      }

      document.querySelectorAll("[data-screen]").forEach(function (control) {
        control.addEventListener("click", function () {
          showScreen(Number(control.dataset.screen));
        });
      });
      galleryStage.addEventListener("click", function () {
        const screen = STUDENTHUB_SCREENS[selectedScreen];
        lightboxImage.src = screen.src;
        lightboxImage.alt = "Expanded StudentHub " + screen.name + " screenshot";
        lightbox.classList.add("is-open");
        document.body.style.overflow = "hidden";
        if (window.gsap && !reduceMotion) {
          gsap.fromTo(".lightbox-inner", { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .35, ease: "power3.out" });
        }
      });
      function closeLightbox() {
        lightbox.classList.remove("is-open");
        document.body.style.overflow = "";
      }
      lightboxClose.addEventListener("click", closeLightbox);
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
        if (lightbox.classList.contains("is-open") && event.key === "ArrowRight") showScreen((selectedScreen + 1) % STUDENTHUB_SCREENS.length);
        if (lightbox.classList.contains("is-open") && event.key === "ArrowLeft") showScreen((selectedScreen - 1 + STUDENTHUB_SCREENS.length) % STUDENTHUB_SCREENS.length);
      });

      const copyButton = document.getElementById("copy-email");
      copyButton.addEventListener("click", function (event) {
        event.stopPropagation();
        event.preventDefault();
        const email = "sirachpraise55@gmail.com";
        if (!navigator.clipboard || !navigator.clipboard.writeText) {
          return;
        }
        navigator.clipboard.writeText(email).then(function () {
          copyButton.textContent = "Copied!";
          window.setTimeout(function () {
            copyButton.textContent = "Copy";
          }, 2200);
        });
      });

      const pythonEmblem = document.getElementById("python-emblem");
      if (!reduceMotion && window.gsap && pythonEmblem) {
        gsap.fromTo(pythonEmblem, { y: 24, opacity: 0, scale: .92 }, {
          y: 0, opacity: 1, scale: 1, duration: .9, ease: "power3.out", delay: .12
        });
        gsap.to(pythonEmblem, {
          y: -10,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
        if (window.ScrollTrigger) {
          gsap.to(pythonEmblem.querySelector("img"), {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: pythonEmblem,
              start: "top 85%",
              end: "bottom 15%",
              scrub: 1
            }
          });
        }
        pythonEmblem.addEventListener("pointermove", function (event) {
          if (event.pointerType === "touch") return;
          const bounds = pythonEmblem.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - .5;
          const y = (event.clientY - bounds.top) / bounds.height - .5;
          gsap.to(pythonEmblem, { x: x * 14, y: y * 14 - 10, rotation: x * 5, duration: .35, ease: "power2.out" });
        });
        pythonEmblem.addEventListener("pointerleave", function () {
          gsap.to(pythonEmblem, { x: 0, y: 0, rotation: 0, duration: .55, ease: "power2.out" });
        });
      }
    }());
