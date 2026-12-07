/* ============================================================
   智能中台 UI 设计规范 · 交互脚本（原生 JS，无依赖）
   1. 目录滚动高亮   2. 入场动画 / 数字滚动   3. 复制令牌
   4. Toast          5. 移动端目录           6. 抽屉演示
   7. 表单校验       8. 卡片选择
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;
  var toastRoot = document.getElementById("toastRoot");

  /* ---------------- 复制 ---------------- */
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    body.removeChild(ta);
    return ok;
  }

  function copy(text, label) {
    var done = function () {
      showToast("已复制 " + (label || text), "success");
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(done)
        .catch(function () {
          if (legacyCopy(text)) done();
          else showToast("复制失败，请手动选择", "error");
        });
    } else if (legacyCopy(text)) {
      done();
    } else {
      showToast("复制失败，请手动选择", "error");
    }
  }

  document.addEventListener("click", function (e) {
    var direct = e.target.closest("[data-copy]");
    if (direct) {
      copy(direct.getAttribute("data-copy"));
      return;
    }
    var target = e.target.closest("[data-copy-target]");
    if (target) {
      var el = document.querySelector(target.getAttribute("data-copy-target"));
      if (!el) return;
      var text = el.textContent.replace(/^\n+|\n+$/g, "");
      copy(text, target.getAttribute("data-copy-target"));
    }
  });

  /* ---------------- Toast ---------------- */
  var toastIcons = {
    success: "#i-check",
    info: "#i-sparkles",
    error: "#i-alert"
  };

  function showToast(message, type) {
    if (!toastRoot) return;
    type = type || "info";
    while (toastRoot.children.length >= 3) {
      toastRoot.removeChild(toastRoot.firstElementChild);
    }

    var el = document.createElement("div");
    el.className = "toast toast--" + type;
    el.innerHTML =
      '<svg class="ic" aria-hidden="true"><use href="' +
      (toastIcons[type] || toastIcons.info) +
      '"></use></svg><span></span>';

    var textNode = el.querySelector("span");
    textNode.textContent = message;
    toastRoot.appendChild(el);

    var timer = window.setTimeout(remove, 2600);

    function remove() {
      window.clearTimeout(timer);
      el.classList.add("is-out");
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 220);
    }

    el.addEventListener("click", remove);
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-toast]");
    if (!trigger) return;
    var type = trigger.getAttribute("data-toast");
    var messages = {
      success: "配置已保存，血缘关系同步完成",
      info: "已开始重新计算，预计 30 秒完成",
      error: "同步失败：数据源连接超时"
    };
    showToast(messages[type] || "操作完成", type);
  });

  /* ---------------- 移动端目录 ---------------- */
  var mobileNav = document.getElementById("mobileNav");
  var menuOpenBtn = document.getElementById("menuOpen");
  var menuOpen = false;

  function setMenu(open) {
    if (!mobileNav) return;
    menuOpen = open;
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", open ? "false" : "true");
    if (menuOpenBtn) menuOpenBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.documentElement.style.overflow = open ? "hidden" : "";

    if (open) {
      var first = mobileNav.querySelector(".nav__link");
      if (first) window.setTimeout(function () { first.focus(); }, 240);
    } else if (menuOpenBtn) {
      menuOpenBtn.focus({ preventScroll: true });
    }
  }

  if (menuOpenBtn) {
    menuOpenBtn.addEventListener("click", function () { setMenu(true); });
  }

  if (mobileNav) {
    mobileNav.querySelectorAll("[data-close-menu]").forEach(function (el) {
      el.addEventListener("click", function () { setMenu(false); });
    });
    mobileNav.querySelectorAll(".nav__link").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
  }

  /* ---------------- 抽屉演示 ---------------- */
  var drawer = document.getElementById("demoDrawer");
  var drawerTrigger = document.getElementById("openDrawer");
  var lastFocus = null;

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.documentElement.style.overflow = open || menuOpen ? "hidden" : "";

    if (open) {
      lastFocus = document.activeElement;
      var field = drawer.querySelector("input, select, button");
      if (field) window.setTimeout(function () { field.focus(); }, 240);
    } else if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
  }

  if (drawerTrigger) {
    drawerTrigger.addEventListener("click", function () { setDrawer(true); });
  }

  if (drawer) {
    drawer.querySelectorAll("[data-close-drawer]").forEach(function (el) {
      el.addEventListener("click", function () { setDrawer(false); });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (drawer && drawer.classList.contains("is-open")) {
      setDrawer(false);
    } else if (menuOpen) {
      setMenu(false);
    }
  });

  /* ---------------- 目录滚动高亮 ---------------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".sidebar .nav__link")
  );
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.length > 1 ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  var spyTicking = false;

  function syncActive() {
    var probe = window.scrollY + 140;
    var current = sections[0];
    sections.forEach(function (sec) {
      if (sec.offsetTop <= probe) current = sec;
    });
    if (window.innerHeight + window.scrollY >= body.scrollHeight - 40) {
      current = sections[sections.length - 1];
    }
    navLinks.forEach(function (link) {
      var on = link.getAttribute("href") === "#" + (current ? current.id : "");
      link.classList.toggle("is-active", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    spyTicking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!spyTicking) {
        spyTicking = true;
        window.requestAnimationFrame(syncActive);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", syncActive);
  syncActive();

  /* ---------------- 视口扫描：入场 / 数字 / 进度 ----------------
     不依赖 IntersectionObserver 的回调时序，用几何位置判断，
     保证任何环境下内容都不会停在 opacity:0。 */
  var pendingReveal = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var pendingCount = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  var pendingBars = Array.prototype.slice.call(document.querySelectorAll("[data-progress]"));
  var lastScan = 0;

  function inView(el, offsetRatio) {
    var rect = el.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    var limit = vh * (1 - (offsetRatio || 0));
    return rect.top < limit && rect.bottom > 0;
  }

  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";

    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }

    var start = null;
    var duration = 1000;

    function frame(now) {
      if (start === null) start = now;
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  function fillBar(el) {
    var v = Math.max(0, Math.min(100, parseFloat(el.getAttribute("data-progress")) || 0));
    if (reduceMotion) {
      el.style.transition = "none";
      el.style.width = v + "%";
      return;
    }
    window.setTimeout(function () { el.style.width = v + "%"; }, 120);
  }

  function scan() {
    for (var i = pendingReveal.length - 1; i >= 0; i--) {
      if (inView(pendingReveal[i], 0.06)) {
        pendingReveal[i].classList.add("is-in");
        pendingReveal.splice(i, 1);
      }
    }
    for (var j = pendingCount.length - 1; j >= 0; j--) {
      if (inView(pendingCount[j], 0)) {
        animateCount(pendingCount[j]);
        pendingCount.splice(j, 1);
      }
    }
    for (var k = pendingBars.length - 1; k >= 0; k--) {
      if (inView(pendingBars[k], 0)) {
        fillBar(pendingBars[k]);
        pendingBars.splice(k, 1);
      }
    }
  }

  // 时间节流而非 rAF 节流：滚动事件必须同步判定，
  // 避免浏览器省略帧或后台标签页时动画停在 opacity:0。
  function requestScan(force) {
    var now = Date.now();
    if (!force && now - lastScan < 60) return;
    lastScan = now;
    scan();
  }

  window.addEventListener("scroll", requestScan, { passive: true });
  window.addEventListener("resize", requestScan);
  window.addEventListener("load", function () {
    requestScan(true);
    window.setTimeout(function () { requestScan(true); }, 400);
  });

  // 首屏：先归零再扫描，避免出现「0 闪一下」
  if (!reduceMotion) {
    pendingCount.forEach(function (el) {
      el.textContent = "0" + (el.getAttribute("data-suffix") || "");
    });
  } else {
    pendingReveal.forEach(function (el) { el.classList.add("is-in"); });
    pendingReveal.length = 0;
  }

  scan();

  // 兜底轮询：锚点跳转、滚动位置恢复、事件丢失时也能把内容放出来
  var ticker = window.setInterval(function () {
    scan();
    if (!pendingReveal.length && !pendingCount.length && !pendingBars.length) {
      window.clearInterval(ticker);
    }
  }, 320);

  // 字体加载完成后布局可能位移，再补一次
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(requestScan);
  }

  /* ---------------- 表单校验 ---------------- */
  var form = document.getElementById("demoForm");
  var fieldName = document.getElementById("fieldName");
  var inputName = document.getElementById("inputName");

  function validate() {
    if (!inputName || !fieldName) return true;
    var value = inputName.value.trim();
    var ok = value.length >= 2 && value.length <= 24;
    fieldName.classList.toggle("is-error", !ok);
    inputName.setAttribute("aria-invalid", ok ? "false" : "true");
    return ok;
  }

  if (inputName) {
    inputName.addEventListener("input", function () {
      if (fieldName.classList.contains("is-error")) validate();
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (validate()) {
        showToast("校验通过，指标已保存", "success");
      } else {
        showToast("请先补全必填字段", "error");
        inputName.focus();
      }
    });
  }

  /* ---------------- 可选择卡片 ---------------- */
  document.querySelectorAll(".pick").forEach(function (card) {
    card.addEventListener("click", function () {
      var group = card.parentElement.querySelectorAll(".pick");
      group.forEach(function (item) {
        item.setAttribute("aria-pressed", item === card ? "true" : "false");
      });
    });
  });

  /* ---------------- 代码块横向滚动提示 ---------------- */
  document.querySelectorAll("pre.code").forEach(function (pre) {
    if (pre.scrollWidth > pre.clientWidth + 4) {
      pre.setAttribute("tabindex", "0");
      pre.setAttribute("aria-label", "代码可横向滚动");
    }
  });
})();
