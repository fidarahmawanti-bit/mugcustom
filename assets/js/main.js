/**
 * MugKu Main JavaScript (Vanilla JS + Bootstrap 5.3.9)
 * Handles header scroll state, back-to-top button, portfolio filter & lightbox,
 * blog filter/search, and honest WhatsApp brief builder.
 */
(function () {
  "use strict";

  const WA_BASE_URL = "https://wa.me/6282131087971";

  /* ------------------------------------------------------------------------
     1. Sticky Header Shadow & Back-to-Top Visibility
     ------------------------------------------------------------------------ */
  function initScrollUI() {
    const header = document.querySelector(".site-header");
    const backToTopBtn = document.getElementById("backToTopBtn");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle("is-scrolled", y > 12);
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle("is-visible", y > 420);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", function () {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Portfolio Filter & Accessible Lightbox Modal
     ------------------------------------------------------------------------ */
  function initPortfolio() {
    const filterButtons = document.querySelectorAll("[data-portfolio-filter]");
    const portfolioItems = document.querySelectorAll("[data-portfolio-item]");
    const statusLive = document.getElementById("portfolioFilterStatus");
    const emptyState = document.getElementById("portfolioEmptyState");

    if (filterButtons.length && portfolioItems.length) {
      filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const selected = btn.getAttribute("data-portfolio-filter");

          filterButtons.forEach(function (other) {
            const isCurrent = other === btn;
            other.classList.toggle("is-active", isCurrent);
            other.setAttribute("aria-pressed", isCurrent ? "true" : "false");
          });

          let visibleCount = 0;
          portfolioItems.forEach(function (item) {
            const category = item.getAttribute("data-category");
            const show = selected === "all" || category === selected;
            item.classList.toggle("d-none", !show);
            if (show) {
              visibleCount += 1;
            }
          });

          if (emptyState) {
            emptyState.classList.toggle("d-none", visibleCount > 0);
          }

          if (statusLive) {
            statusLive.textContent =
              "Menampilkan " + visibleCount + " contoh karya untuk kategori " + btn.textContent.trim() + ".";
          }
        });
      });
    }

    const modalEl = document.getElementById("portfolioLightboxModal");
    if (!modalEl || typeof bootstrap === "undefined") {
      return;
    }

    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    const modalImg = document.getElementById("lightboxImage");
    const modalTitle = document.getElementById("lightboxTitle");
    const modalCategory = document.getElementById("lightboxCategory");
    const modalDesc = document.getElementById("lightboxDescription");
    const modalSpecMug = document.getElementById("lightboxSpecMug");
    const modalSpecPrint = document.getElementById("lightboxSpecPrint");
    const modalSpecPurpose = document.getElementById("lightboxSpecPurpose");
    const modalWaLink = document.getElementById("lightboxWaLink");

    document.querySelectorAll("[data-lightbox-trigger]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const title = trigger.getAttribute("data-title") || "Referensi Desain MugKu";
        const category = trigger.getAttribute("data-category-label") || "Referensi Karya";
        const desc = trigger.getAttribute("data-desc") || "";
        const mugType = trigger.getAttribute("data-mug-type") || "-";
        const printTech = trigger.getAttribute("data-print-tech") || "-";
        const purpose = trigger.getAttribute("data-purpose") || "-";
        const imageSrc = trigger.getAttribute("data-image") || "";
        const imageAlt = trigger.getAttribute("data-alt") || title;

        if (modalTitle) modalTitle.textContent = title;
        if (modalCategory) modalCategory.textContent = category;
        if (modalDesc) modalDesc.textContent = desc;
        if (modalSpecMug) modalSpecMug.textContent = mugType;
        if (modalSpecPrint) modalSpecPrint.textContent = printTech;
        if (modalSpecPurpose) modalSpecPurpose.textContent = purpose;

        if (modalImg) {
          modalImg.src = imageSrc;
          modalImg.alt = imageAlt;
        }

        if (modalWaLink) {
          const message =
            "Halo MugKu, saya ingin konsultasi mug custom seperti referensi \"" +
            title +
            "\". Mohon informasi pilihan bahan, teknik cetak, minimum order, dan estimasi pengerjaannya.";
          modalWaLink.href = WA_BASE_URL + "?text=" + encodeURIComponent(message);
        }

        modalInstance.show();
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Blog Category & Search Filter
     ------------------------------------------------------------------------ */
  function initBlogFilter() {
    const searchInput = document.getElementById("blogSearchInput");
    const catButtons = document.querySelectorAll("[data-blog-filter]");
    const articleCards = document.querySelectorAll("[data-blog-item]");
    const statusEl = document.getElementById("blogFilterStatus");
    const emptyEl = document.getElementById("blogEmptyState");

    if (!articleCards.length) return;

    let activeCategory = "all";

    function applyFilters() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      let visibleCount = 0;

      articleCards.forEach(function (card) {
        const cardCat = card.getAttribute("data-category") || "";
        const text = (card.getAttribute("data-search-text") || card.textContent || "").toLowerCase();
        const matchCategory = activeCategory === "all" || cardCat === activeCategory;
        const matchQuery = !query || text.includes(query);
        const show = matchCategory && matchQuery;

        card.classList.toggle("d-none", !show);
        if (show) visibleCount += 1;
      });

      if (emptyEl) {
        emptyEl.classList.toggle("d-none", visibleCount > 0);
      }
      if (statusEl) {
        statusEl.textContent = "Menampilkan " + visibleCount + " artikel panduan.";
      }
    }

    catButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-blog-filter") || "all";
        catButtons.forEach(function (other) {
          const isCurrent = other === btn;
          other.classList.toggle("is-active", isCurrent);
          other.setAttribute("aria-pressed", isCurrent ? "true" : "false");
        });
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }
  }

  /* ------------------------------------------------------------------------
     4. Contact Page WhatsApp Brief Builder (Honest Client-Side Form)
     ------------------------------------------------------------------------ */
  function initBriefForm() {
    const form = document.getElementById("waBriefForm");
    if (!form) return;

    const nameInput = document.getElementById("briefName");
    const phoneInput = document.getElementById("briefPhone");
    const packageSelect = document.getElementById("briefPackage");
    const qtyInput = document.getElementById("briefQty");
    const deadlineInput = document.getElementById("briefDeadline");
    const notesInput = document.getElementById("briefNotes");
    const consentCheck = document.getElementById("briefConsent");
    const resultBox = document.getElementById("briefResultBox");
    const resultPreview = document.getElementById("briefMessagePreview");
    const resultLink = document.getElementById("briefDirectWaLink");

    function setFieldError(inputEl, errorId, message) {
      const errEl = document.getElementById(errorId);
      if (!inputEl || !errEl) return;
      if (message) {
        inputEl.classList.add("is-invalid");
        inputEl.setAttribute("aria-invalid", "true");
        errEl.textContent = message;
        errEl.classList.add("is-visible");
      } else {
        inputEl.classList.remove("is-invalid");
        inputEl.removeAttribute("aria-invalid");
        errEl.textContent = "";
        errEl.classList.remove("is-visible");
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      let firstInvalid = null;

      const nameVal = nameInput.value.trim();
      if (nameVal.length < 2) {
        setFieldError(nameInput, "briefNameError", "Mohon isi nama lengkap atau panggilan Anda (minimal 2 karakter).");
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, "briefNameError", "");
      }

      const phoneDigits = phoneInput.value.replace(/[^0-9+]/g, "");
      if (phoneDigits.length < 9) {
        setFieldError(phoneInput, "briefPhoneError", "Mohon isi nomor WhatsApp aktif (minimal 9 digit angka).");
        firstInvalid = firstInvalid || phoneInput;
      } else {
        setFieldError(phoneInput, "briefPhoneError", "");
      }

      const pkgVal = packageSelect.value.trim();
      if (!pkgVal) {
        setFieldError(packageSelect, "briefPackageError", "Mohon pilih jenis kebutuhan atau paket mug custom.");
        firstInvalid = firstInvalid || packageSelect;
      } else {
        setFieldError(packageSelect, "briefPackageError", "");
      }

      const qtyVal = qtyInput.value.trim();
      if (!qtyVal || Number(qtyVal) < 1) {
        setFieldError(qtyInput, "briefQtyError", "Mohon isi perkiraan jumlah mug (minimal 1 pcs).");
        firstInvalid = firstInvalid || qtyInput;
      } else {
        setFieldError(qtyInput, "briefQtyError", "");
      }

      if (!consentCheck.checked) {
        setFieldError(
          consentCheck,
          "briefConsentError",
          "Centang persetujuan penggunaan data brief sebelum melanjutkan ke WhatsApp."
        );
        firstInvalid = firstInvalid || consentCheck;
      } else {
        setFieldError(consentCheck, "briefConsentError", "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const deadlineVal = deadlineInput && deadlineInput.value.trim() ? deadlineInput.value.trim() : "Fleksibel / belum ditentukan";
      const notesVal = notesInput && notesInput.value.trim() ? notesInput.value.trim() : "-";

      const compiledMessage = [
        "Halo MugKu, saya ingin konsultasi pesanan mug custom.",
        "",
        "Nama: " + nameVal,
        "No. WhatsApp: " + phoneInput.value.trim(),
        "Paket / Kebutuhan: " + pkgVal,
        "Perkiraan Jumlah: " + qtyVal + " pcs",
        "Target Waktu: " + deadlineVal,
        "Catatan Desain/Kemasan: " + notesVal,
        "",
        "Mohon informasi pilihan mug, spesifikasi cetak, dan estimasi biayanya. Terima kasih."
      ].join("\n");

      const waUrl = WA_BASE_URL + "?text=" + encodeURIComponent(compiledMessage);

      if (resultPreview) resultPreview.textContent = compiledMessage;
      if (resultLink) resultLink.href = waUrl;
      if (resultBox) {
        resultBox.classList.remove("d-none");
        resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initScrollUI();
    initPortfolio();
    initBlogFilter();
    initBriefForm();
  });
})();
