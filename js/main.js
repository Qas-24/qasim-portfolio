/* =========================================================
   ملف السكربت المشترك لموقع قاسم
   يضم:
   1) شاشة الترحيب باسم قاسم عند فتح الموقع
   2) شاشة الانتقال بين الصفحات باسم الصفحة ووصفها
   3) تأثير الكتابة المتغيرة في الصفحة الرئيسية
   4) نافذة معاينة السيرة الذاتية (صورة واحدة أو عربي / إنجليزي)
   5) نافذة تكبير صور الشهادات والمشاريع
   6) نموذج التواصل عبر البريد الإلكتروني أو الواتساب
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    // 1) تهيئة حركات التمرير AOS
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 750,
            once: true,
            offset: 60
        });
    }

    // 2) شاشة الترحيب باسم قاسم (تظهر عند فتح الصفحة الرئيسية في بداية الجلسة)
    const introLoader = document.getElementById("introLoader");
    if (introLoader) {
        const alreadyShown = sessionStorage.getItem("qasim_intro_shown");
        const delay = alreadyShown ? 250 : 1250;
        setTimeout(() => {
            introLoader.classList.add("is-hidden");
            sessionStorage.setItem("qasim_intro_shown", "1");
        }, delay);
    }

    // 3) أنميشن الانتقال بين الصفحات مع اسم الصفحة ووصفها المختصر
    const transitionEl = document.getElementById("pageTransition");
    const transitionTitle = document.getElementById("transitionTitle");
    const transitionDesc = document.getElementById("transitionDesc");

    document.querySelectorAll("a[data-transition-title]").forEach((link) => {
        link.addEventListener("click", (event) => {
            const href = link.getAttribute("href");
            if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("http")) {
                return;
            }
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                return;
            }
            event.preventDefault();

            if (transitionEl && transitionTitle && transitionDesc) {
                transitionTitle.textContent = link.dataset.transitionTitle || "جاري الانتقال";
                transitionDesc.textContent = link.dataset.transitionDesc || "";
                transitionEl.classList.add("is-active");
                setTimeout(() => {
                    window.location.href = href;
                }, 680);
            } else {
                window.location.href = href;
            }
        });
    });

    // 4) تأثير الكتابة التلقائية في الصفحة الرئيسية فقط
    const typingEl = document.getElementById("typing");
    if (typingEl) {
        const phrases = [
            "مطور تطبيقات Flutter ولغة Dart",
            "مطور مواقع ويب متجاوبة",
            "مهتم بالتقنية والمهارات التطبيقية",
            "تواصل شامل ولغة إشارة"
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        const runTyping = () => {
            const current = phrases[phraseIndex];
            if (!isDeleting) {
                typingEl.textContent = current.slice(0, charIndex + 1);
                charIndex += 1;
                if (charIndex === current.length) {
                    isDeleting = true;
                    setTimeout(runTyping, 1400);
                    return;
                }
            } else {
                typingEl.textContent = current.slice(0, charIndex - 1);
                charIndex -= 1;
                if (charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                }
            }
            setTimeout(runTyping, isDeleting ? 45 : 90);
        };
        runTyping();
    }

    // 5) نافذة معاينة السيرة الذاتية (صورة واحدة أو صورتان عربي / إنجليزي)
    const cvModal = document.getElementById("cvModal");
    const openCvBtn = document.getElementById("openCvBtn");
    const cvPreviewImg = document.getElementById("cvPreviewImg");
    const cvDownloadLink = document.getElementById("cvDownloadLink");

    if (cvModal && openCvBtn) {
        openCvBtn.addEventListener("click", () => {
            cvModal.hidden = false;
        });

        cvModal.querySelectorAll(".cv-tab").forEach((tab) => {
            tab.addEventListener("click", () => {
                cvModal.querySelectorAll(".cv-tab").forEach((t) => {
                    t.classList.remove("active");
                    t.setAttribute("aria-selected", "false");
                });
                tab.classList.add("active");
                tab.setAttribute("aria-selected", "true");

                if (cvPreviewImg) {
                    cvPreviewImg.src = tab.dataset.cvSrc;
                    cvPreviewImg.alt = tab.dataset.cvAlt || "السيرة الذاتية";
                }
                if (cvDownloadLink) {
                    cvDownloadLink.href = tab.dataset.cvDownload || tab.dataset.cvSrc;
                }
            });
        });
    }

    // 6) نافذة تكبير صور الشهادات والمشاريع (Lightbox)
    const lightbox = document.getElementById("imageLightbox");
    const lightboxImg = document.getElementById("lightboxImage");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCaption = document.getElementById("lightboxCaption");

    const openLightbox = (trigger) => {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = trigger.dataset.img || "";
        lightboxImg.alt = trigger.dataset.title || "";
        if (lightboxTitle) lightboxTitle.textContent = trigger.dataset.title || "";
        if (lightboxCaption) lightboxCaption.textContent = trigger.dataset.caption || "";
        lightbox.hidden = false;
    };

    document.querySelectorAll(".lightbox-trigger").forEach((el) => {
        el.addEventListener("click", () => openLightbox(el));
        el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox(el);
            }
        });
    });

    // إغلاق النوافذ المنبثقة بالزر أو الخلفية أو مفتاح Escape
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const modal = btn.closest(".custom-modal");
            if (modal) modal.hidden = true;
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            document.querySelectorAll(".custom-modal").forEach((m) => {
                m.hidden = true;
            });
        }
    });

    // 7) زر العودة إلى أعلى الصفحة
    const topBtn = document.getElementById("topBtn");
    if (topBtn) {
        window.addEventListener("scroll", () => {
            topBtn.style.display = window.scrollY > 360 ? "block" : "none";
        });
        topBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 8) إغلاق قائمة الجوال عند النقر على رابط
    document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            const menu = document.getElementById("mainNav");
            if (menu && typeof bootstrap !== "undefined") {
                const instance = bootstrap.Collapse.getInstance(menu);
                if (instance) instance.hide();
            }
        });
    });

    // 9) نموذج التواصل: إرسال عبر البريد الإلكتروني أو عبر الواتساب
    const contactForm = document.getElementById("contactForm");
    const sendWhatsappBtn = document.getElementById("sendWhatsappBtn");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const recipient = contactForm.dataset.email || "your@email.com";
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            const body = `الاسم: ${name}\nالبريد: ${email}\n\n${message}`;
            window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });

        if (sendWhatsappBtn) {
            sendWhatsappBtn.addEventListener("click", () => {
                const phone = (contactForm.dataset.whatsapp || "9665XXXXXXXX").replace(/\D/g, "");
                const name = document.getElementById("name").value.trim();
                const subject = document.getElementById("subject").value.trim();
                const message = document.getElementById("message").value.trim();
                const text = `مرحباً قاسم، أنا ${name || "زائر لموقعك"}.\nالموضوع: ${subject || "استفسار عام"}\n${message}`;
                window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
            });
        }
    }
});
