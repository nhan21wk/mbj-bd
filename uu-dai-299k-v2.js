/* ==========================================================================
   MBJ BÌNH DƯƠNG, landing /uu-dai-299k bản 2
   File đích trên production:
   /wp-content/themes/mbj/custom-js/uu-dai-299k-v2.js

   SỬA CẤU HÌNH Ở BIẾN CFG NGAY DƯỚI ĐÂY.

   Trạng thái hiện tại (16/12/2026): ưu đãi tới 31/12.

   Trang được viết để chạy đúng KỂ CẢ KHI FILE NÀY KHÔNG TẢI ĐƯỢC:
   - FAQ mở sẵn toàn bộ, file này thu gọn lại thành accordion
   - Đánh giá hiện đủ 8 thẻ, file này rút còn 4 thẻ trên điện thoại kèm nút xem thêm
   - Slider vẫn kéo ngang được, file này thêm nút và dãy chấm
   Chỉ phần tracking là bắt buộc phải có file này.
   ========================================================================== */
(function () {
  "use strict";
  if (window.mbjctReady) { return; }
  window.mbjctReady = 1;

  var CFG = {
    STATUS: "live",
    chi_nhanh: "binh_duong",
    /* Phải khớp từng ký tự với Google Business Profile khi có. */
    dia_chi_day_du: "Số 12H, Đường N2, TTTM Bạch Đằng, P. Thủ Dầu Một, TP.HCM",
    gio_mo_cua: "Thứ 2 tới Chủ nhật, 7:00 tới 19:00",
    /* Link Google Maps của cơ sở Bình Dương. */
    google_maps: "https://maps.app.goo.gl/553EKAjk4gWiV6cg7",
    hotline: "0828 122 929",
    hotline_tel: "0828122929",
    zalo: "https://zalo.me/1855786766972510424",
    /* Link Messenger của fanpage MBJ Bình Dương. */
    messenger: "https://www.messenger.com/t/1150281738467755/?text=Xin%20ch%C3%A0o%20MBJ%2C%20t%C3%B4i%20%C4%91%E1%BA%BFn%20t%E1%BB%AB%20website%20v%C3%A0%20c%E1%BA%A7n%20t%C6%B0%20v%E1%BA%A5n.",
    gia: "299.000đ",
    /* Uu dai ket thuc luc nao. Chi tac dong toi dong ho dem nguoc:
       het han thi dong ho tu an, con chu "299.000đ" tren trang PHAI SUA TAY. */
    uu_dai_ket_thuc: "2026-12-31T23:59:59+07:00",
    uu_dai_ket_thuc_hien_thi: "31/12"
  };

  var SVG_PREV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  var SVG_NEXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>';

  function boot() {
    var root = document.getElementById("mbjct-top");
    if (!root) { return; }
    /* Bật chế độ có JS. CSS dựa vào class này để thu gọn FAQ và đánh giá. */
    root.classList.add("mbjct-js");

    var STATUS = CFG.STATUS === "live" ? "live" : "prelaunch";
    var BRANCH = CFG.chi_nhanh || "binh_duong";
    root.setAttribute("data-status", STATUS);

    /* ---------- 1. Đổ cấu hình vào trang ---------- */
    var TEXT = {
      hotline: CFG.hotline || "",
      gia: CFG.gia || "",
      dia_chi: CFG.dia_chi_day_du || "",
      gio_mo_cua: CFG.gio_mo_cua || "",
      uu_dai_han: CFG.uu_dai_ket_thuc_hien_thi || ""
    };
    Object.keys(TEXT).forEach(function (k) {
      if (!TEXT[k]) { return; }
      var n = root.querySelectorAll('[data-cfg="' + k + '"]');
      for (var i = 0; i < n.length; i++) { n[i].textContent = TEXT[k]; }
    });

    var HREF = { tel: "tel:" + (CFG.hotline_tel || ""), zalo: CFG.zalo || "", messenger: CFG.messenger || "", maps: CFG.google_maps || "" };
    Object.keys(HREF).forEach(function (k) {
      if (!HREF[k]) { return; }
      var n = root.querySelectorAll('[data-cfg-href="' + k + '"]');
      for (var i = 0; i < n.length; i++) { n[i].setAttribute("href", HREF[k]); }
    });

    /* Nhãn nút và dòng ghi chú của form nằm trong CF7, đổi theo STATUS ở đây
       để không phụ thuộc việc sửa tay trong wp-admin. */
    if (STATUS === "live") {
      var cfBtn = root.querySelector(".mbjct-form .wpcf7-submit");
      if (cfBtn) { cfBtn.value = "Đặt lịch cho tôi"; }
      var cfNote = root.querySelector(".mbjct-form .wpcf7-form .mbjct-note");
      if (cfNote) { cfNote.textContent = "MBJ chỉ dùng số này để gọi tư vấn cùng xếp lịch. Không gửi tin rác."; }
    }

    /* ---------- 2. Giữ click ID của quảng cáo ---------- */
    var KEYS = ["gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
    var attr = {};
    try { attr = JSON.parse(localStorage.getItem("mbjct_attr") || "{}"); } catch (e) { attr = {}; }
    var qs = new URLSearchParams(window.location.search);
    var touched = false;
    KEYS.forEach(function (k) { var v = qs.get(k); if (v) { attr[k] = v; touched = true; } });
    if (touched) { try { localStorage.setItem("mbjct_attr", JSON.stringify(attr)); } catch (e) {} }

    function fillHidden() {
      KEYS.concat(["chi_nhanh"]).forEach(function (k) {
        var val = k === "chi_nhanh" ? BRANCH : (attr[k] || "");
        var n = root.querySelectorAll('input[name="' + k + '"]');
        for (var i = 0; i < n.length; i++) { if (!n[i].value) { n[i].value = val; } }
      });
    }
    fillHidden();
    document.addEventListener("wpcf7beforesubmit", fillHidden, false);

    /* ---------- 3. Link bẫy bot ----------
       Chỉ chặn link bẫy mở thật. Trigger Link Click trong GTM bật "Check validation"
       nên click đã bị chặn không bắn Meta lp_click_lienhe. Tag "MBJ - Contact Tracking"
       tự bỏ qua link có data-mbj-hp; nhận diện bot do GTM (bot_HTML_*) lo. */
    var hp = document.querySelectorAll("[data-mbj-hp]");
    for (var h = 0; h < hp.length; h++) {
      hp[h].addEventListener("click", function (ev) { ev.preventDefault(); });
    }

    /* ---------- 4. dataLayer ----------
       27/10/2026: bỏ lienhe / lp_scroll30 / gui_form vì GTM đã đo bằng đường riêng:
       liên hệ = mbj_contact_click (tag "MBJ - Contact Tracking"), cuộn 30% = trigger
       cuộn của GTM, gửi form = cf7_mailsent. Chỉ còn xem_video (mục 9). */
    window.dataLayer = window.dataLayer || [];
    function push(obj) {
      obj.chi_nhanh = BRANCH;
      window.dataLayer.push(obj);
    }

    /* ---------- 5. Menu nhanh ---------- */
    var navBox = document.getElementById("mbjct-nav");
    if (navBox && window.IntersectionObserver) {
      var navLinks = navBox.querySelectorAll("a");
      var map = {};
      for (var n2 = 0; n2 < navLinks.length; n2++) {
        var id = navLinks[n2].getAttribute("href").slice(1);
        if (document.getElementById(id)) { map[id] = navLinks[n2]; }
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) { return; }
          for (var k in map) { map[k].classList.remove("is-on"); }
          var a = map[en.target.id];
          if (!a) { return; }
          a.classList.add("is-on");
          if (navBox.scrollWidth > navBox.clientWidth) {
            navBox.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      for (var k2 in map) { io.observe(document.getElementById(k2)); }
    }

    /* Cụm nút nổi desktop: ẩn khi hero còn trong màn hình vì hero đã có đủ nút */
    var dock = root.querySelector(".mbjct-dock");
    var heroBox = root.querySelector(".mbjct-hero");
    if (dock && heroBox && window.IntersectionObserver) {
      new IntersectionObserver(function (en) {
        dock.classList.toggle("is-hide", en[0].isIntersecting);
      }).observe(heroBox);
    }

    /* ---------- 6. FAQ: thu gọn thành accordion ---------- */
    var faqItems = root.querySelectorAll(".mbjct-faq__i");
    for (var f = 0; f < faqItems.length; f++) {
      (function (item, idx) {
        var q = item.querySelector(".mbjct-faq__q");
        var a = item.querySelector(".mbjct-faq__a");
        if (!q || !a) { return; }
        var open = idx === 0;
        if (!a.id) { a.id = "mbjct-faq-a-" + idx; }
        q.setAttribute("role", "button");
        q.setAttribute("tabindex", "0");
        q.setAttribute("aria-controls", a.id);
        function paint() {
          item.classList.toggle("is-open", open);
          q.setAttribute("aria-expanded", open ? "true" : "false");
        }
        function toggle() { open = !open; paint(); }
        q.addEventListener("click", toggle);
        q.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " " || ev.key === "Spacebar") {
            ev.preventDefault();
            toggle();
          }
        });
        paint();
      })(faqItems[f], f);
    }

    /* ---------- 7. Đánh giá: 3 hàng chạy ngang vòng lặp ----------
       Nhân bản bộ thẻ cho đủ bề ngang màn hình rồi dịch đúng 1 bộ, nên không thấy chỗ nối.
       Chỉ nhân bản khi sắp cuộn tới, ngoài màn hình thì dừng. Rê chuột hoặc chạm vào là dừng để đọc. */
    var mqs = root.querySelectorAll("[data-mbj-mq]");
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function runMarquee(row) {
      var track = row.querySelector(".mbjct-mq__t");
      var base = [].slice.call(track.querySelectorAll(".mbjct-testi"));
      var timer;
      function build() {
        [].slice.call(track.querySelectorAll("[data-clone]")).forEach(function (n) { n.parentNode.removeChild(n); });
        var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        var w = 0;
        base.forEach(function (n) { w += n.getBoundingClientRect().width + gap; });
        if (!w) { return; }
        for (var k = Math.ceil(row.clientWidth / w); k > 0; k--) {
          base.forEach(function (n) {
            var c = n.cloneNode(true);
            c.setAttribute("data-clone", "");
            c.setAttribute("aria-hidden", "true");
            track.appendChild(c);
          });
        }
        [].slice.call(track.querySelectorAll("img")).forEach(function (m) { m.loading = "eager"; });
        row.style.setProperty("--w", w + "px");
        row.style.setProperty("--t", Math.round(w / 34) + "s");
        row.scrollLeft = 0;
        row.classList.add("is-run");
      }
      build();
      var lastW = window.innerWidth;
      window.addEventListener("resize", function () {
        if (window.innerWidth === lastW) { return; }
        lastW = window.innerWidth;
        build();
      });
      row.addEventListener("touchstart", function () {
        window.clearTimeout(timer);
        row.classList.add("is-hold");
      }, { passive: true });
      function release() {
        window.clearTimeout(timer);
        timer = window.setTimeout(function () { row.classList.remove("is-hold"); }, 4000);
      }
      row.addEventListener("touchend", release, { passive: true });
      row.addEventListener("touchcancel", release, { passive: true });
    }
    if (mqs.length && !calm) {
      if (window.IntersectionObserver) {
        var mqIO = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            var r = e.target;
            if (e.isIntersecting && !r.mbjRun) { r.mbjRun = 1; runMarquee(r); }
            r.classList.toggle("is-off", !e.isIntersecting);
          });
        }, { rootMargin: "400px 0px" });
        [].slice.call(mqs).forEach(function (r) { mqIO.observe(r); });
      } else {
        [].slice.call(mqs).forEach(runMarquee);
      }
    }

    /* ---------- 8. Slider: tu dung nut va day cham, tu chay ----------
       (a) So cham = so vi tri cuon duoc, KHONG phai so slide. Desktop mot khung
           chua 3 the nen 7 the chi cuon duoc 5 lan.
       (b) WordPress (wpautop) hay chen <br> va <p> rong vao giua cac slide.
           Neu dem track.children thi <br> thanh "slide" va buoc cuon do sai,
           cham cu mat dan sau moi lan vuot. Chi lay the that.
       (c) Tu chay 4,5 giay mot buoc, dung han ngay khi nguoi dung cham vao
           slider bang bat ky cach nao. */
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var sliders = root.querySelectorAll("[data-mbj-slider]");
    for (var s2 = 0; s2 < sliders.length; s2++) {
      (function (box) {
        var track = box.querySelector(".mbjct-slider__track");
        if (!track) { return; }
        /* Don rac wpautop roi moi dem slide */
        var kids = track.children;
        for (var r2 = kids.length - 1; r2 >= 0; r2--) {
          var k = kids[r2];
          if (k.tagName === "BR" || (k.tagName === "P" && !k.children.length && !k.textContent.replace(/\s/g, ""))) {
            track.removeChild(k);
          }
        }
        var slides = track.children;
        if (slides.length < 2) { return; }

        var ctrl = document.createElement("div");
        ctrl.className = "mbjct-slider__ctrl";
        var prev = document.createElement("button");
        prev.type = "button";
        prev.innerHTML = SVG_PREV;
        prev.setAttribute("aria-label", "Xem mục trước");
        var next = document.createElement("button");
        next.type = "button";
        next.innerHTML = SVG_NEXT;
        next.setAttribute("aria-label", "Xem mục kế tiếp");
        var dotsBox = document.createElement("span");
        dotsBox.className = "mbjct-slider__dots";
        dotsBox.setAttribute("aria-hidden", "true");
        ctrl.appendChild(prev);
        ctrl.appendChild(next);
        ctrl.appendChild(dotsBox);
        box.appendChild(ctrl);

        var nDots = 0;

        /* Vi tri trai cua tung slide tinh tu mep track, khong phu thuoc scroll */
        function lefts() {
          var out = [];
          for (var i = 0; i < slides.length; i++) { out.push(slides[i].offsetLeft - track.offsetLeft); }
          return out;
        }
        function maxScroll() { return track.scrollWidth - track.clientWidth; }
        /* Cac diem dung: slide nao co the cuon toi duoc (offsetLeft <= max) */
        function stops() {
          var L = lefts(), mx = maxScroll(), out = [];
          for (var i = 0; i < L.length; i++) {
            if (L[i] <= mx + 2) { out.push(L[i]); } else { break; }
          }
          if (out.length && mx - out[out.length - 1] > 2) { out.push(mx); }
          return out.length ? out : [0];
        }
        function drawDots(n) {
          if (n === nDots) { return; }
          nDots = n;
          var h = "";
          for (var d3 = 0; d3 < n; d3++) { h += "<i></i>"; }
          dotsBox.innerHTML = h;
        }
        function current(S) {
          var x = track.scrollLeft, best = 0, bd = 1e9;
          for (var i = 0; i < S.length; i++) {
            var d = Math.abs(S[i] - x);
            if (d < bd) { bd = d; best = i; }
          }
          return best;
        }
        function sync() {
          var S = stops();
          drawDots(S.length);
          var c = current(S);
          var dots = dotsBox.children;
          for (var d4 = 0; d4 < dots.length; d4++) { dots[d4].className = d4 === c ? "is-on" : ""; }
          prev.disabled = c <= 0;
          next.disabled = c >= S.length - 1;
        }
        function goTo(i) {
          var S = stops();
          if (i < 0) { i = 0; }
          if (i > S.length - 1) { i = S.length - 1; }
          track.scrollTo({ left: S[i], behavior: "smooth" });
        }
        function go(dir) { goTo(current(stops()) + dir); }

        /* --- tu chay --- */
        var auto = null, byScript = 0;
        var stopped = reduceMotion || box.getAttribute("data-mbj-auto") === "0";
        function stopAuto() {
          stopped = true;
          if (auto) { window.clearInterval(auto); auto = null; }
        }
        function tick() {
          if (stopped || document.hidden) { return; }
          var S = stops(), c = current(S);
          window.clearTimeout(byScript);
          byScript = window.setTimeout(function () { byScript = 0; }, 900);
          goTo(c >= S.length - 1 ? 0 : c + 1);
        }
        function startAuto() {
          if (stopped || auto) { return; }
          auto = window.setInterval(tick, 4500);
        }
        /* Nguoi dung cham vao la dung han, khong bat lai */
        var stopEv = ["pointerdown", "touchstart", "wheel", "keydown"];
        for (var e2 = 0; e2 < stopEv.length; e2++) {
          track.addEventListener(stopEv[e2], stopAuto, { passive: true });
        }
        prev.addEventListener("click", function () { stopAuto(); go(-1); });
        next.addEventListener("click", function () { stopAuto(); go(1); });
        track.addEventListener("scroll", function () {
          /* Cuon ma khong phai do script vua ra lenh => nguoi dung dang vuot */
          if (!byScript) { stopAuto(); }
          window.clearTimeout(track.mbjctT);
          track.mbjctT = window.setTimeout(sync, 90);
        }, { passive: true });
        /* Chi chay khi slider dang trong tam nhin */
        if (window.IntersectionObserver) {
          new IntersectionObserver(function (en) {
            if (en[0].isIntersecting) { startAuto(); }
            else if (auto) { window.clearInterval(auto); auto = null; }
          }, { threshold: 0.4 }).observe(box);
        } else {
          startAuto();
        }

        window.addEventListener("resize", function () {
          window.clearTimeout(box.mbjctR);
          box.mbjctR = window.setTimeout(sync, 120);
        });
        /* Anh lazy-load ve sau lam be ngang doi, dem lai moi lan mot anh tai xong */
        var imgs = track.querySelectorAll("img");
        for (var i3 = 0; i3 < imgs.length; i3++) {
          if (!imgs[i3].complete) { imgs[i3].addEventListener("load", sync); }
        }
        window.addEventListener("load", sync);
        sync();
      })(sliders[s2]);
    }

    /* ---------- 9. Video YouTube kieu facade ----------
       Luc tai trang khong co gi cua YouTube: chi anh bia tu host + nut play.
       Bam vao moi chen iframe youtube-nocookie, autoplay duoc vi la thao tac
       cua nguoi dung. Khong JS thi the <a> mo YouTube o tab moi. */
    var vids = root.querySelectorAll("[data-mbj-video]");
    for (var v = 0; v < vids.length; v++) {
      (function (box) {
        var id = box.getAttribute("data-mbj-video");
        var frame = box.querySelector(".mbjct-video__frame");
        var poster = box.querySelector(".mbjct-video__poster");
        if (!id || !frame || !poster) { return; }
        poster.addEventListener("click", function (ev) {
          ev.preventDefault();
          var f = document.createElement("iframe");
          f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1";
          f.title = poster.getAttribute("aria-label") || "Video";
          f.setAttribute("allow", "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture");
          f.setAttribute("allowfullscreen", "");
          frame.innerHTML = "";
          frame.appendChild(f);
          push({ event: "xem_video", video_id: id });
        });
      })(vids[v]);
    }

    /* ---------- 10. Dem nguoc uu dai ----------
       Chi hien khi co JS. Khong JS thi dong "Uu dai ket thuc 31/12" van co san.
       Het han: an dong ho, KHONG tu sua chu "299.000đ" tren trang. */
    var deadline = CFG.uu_dai_ket_thuc ? new Date(CFG.uu_dai_ket_thuc).getTime() : 0;
    var cdBoxes = root.querySelectorAll("[data-mbj-count]");
    var cdShort = root.querySelectorAll("[data-mbj-count-short]");
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function paintCountdown() {
      var left = deadline - Date.now();
      if (!deadline || isNaN(deadline) || left <= 0) {
        for (var a1 = 0; a1 < cdBoxes.length; a1++) { cdBoxes[a1].style.display = "none"; }
        for (var a2 = 0; a2 < cdShort.length; a2++) { cdShort[a2].style.display = "none"; }
        return false;
      }
      var d = Math.floor(left / 864e5);
      var h = Math.floor(left % 864e5 / 36e5);
      var m = Math.floor(left % 36e5 / 6e4);
      for (var b1 = 0; b1 < cdBoxes.length; b1++) {
        var t = cdBoxes[b1].querySelector(".mbjct-count__t");
        if (!t) { continue; }
        t.classList.add("is-on");
        var q = t.querySelector('[data-cd="d"]'); if (q) { q.textContent = pad(d); }
        q = t.querySelector('[data-cd="h"]'); if (q) { q.textContent = pad(h); }
        q = t.querySelector('[data-cd="m"]'); if (q) { q.textContent = pad(m); }
      }
      var short = d > 0 ? ("Còn " + d + " ngày " + h + " giờ.") : ("Còn " + h + " giờ " + m + " phút.");
      for (var b2 = 0; b2 < cdShort.length; b2++) { cdShort[b2].textContent = short; }
      return true;
    }
    if (cdBoxes.length || cdShort.length) {
      if (paintCountdown()) { window.setInterval(paintCountdown, 30000); }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
