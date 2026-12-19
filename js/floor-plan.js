/* =========================================================
   EILAT TRAVEL HOSTEL — INTERACTIVE SVG FLOOR PLAN
   ---------------------------------------------------------
   - GEOMETRY (walls, doors, furniture positions) lives here.
   - DATA (capacity, available beds) comes from SITE_CONFIG.rooms.
   - Call FloorPlan.setRooms(newRooms) to update everything:
     numbers, colours, beds, tooltip and selected-room panel.
   ========================================================= */

(function () {
  "use strict";

  /* translated label lookup (provided by i18n.js); falls back to the key */
  function T(key) { return window.t ? window.t(key) : key; }

  var NS = "http://www.w3.org/2000/svg";

  /* ---------- PLAN GEOMETRY (SVG units) ---------- */
  var G = {
    x0: 60,            // left outer wall
    roomW: 330,        // width of each room
    upperY: 60,        // top outer wall
    roomH: 280,        // depth of each room
    corridorH: 100,    // corridor height
    wing: { x: 1050, w: 130, y: 230, h: 320 },   // reception / lounge
    entrance: { y1: 350, y2: 430 },              // gap in right wall
    door: 62,          // door width
    doorInset: 22,     // distance from side wall
    bedW: 58,
    bedL: 130,
    pad: 16            // furniture distance from walls
  };
  G.corridorY = G.upperY + G.roomH;              // 340
  G.lowerY = G.corridorY + G.corridorH;          // 440
  G.right = G.x0 + G.roomW * 3;                  // 1050
  G.bottom = G.lowerY + G.roomH;                 // 720

  /* Status thresholds — easy to adjust */
  function getStatus(room) {
    var available = Math.max(0, Math.min(room.available, room.capacity));
    if (available === 0) return { key: "full", label: T("status.full") };
    if (available / room.capacity >= 0.5) return { key: "high", label: T("status.high") };
    return { key: "limited", label: T("status.limited") };
  }

  /* ---------- tiny SVG helper ---------- */
  function el(name, attrs, parent) {
    var node = document.createElementNS(NS, name);
    for (var k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) node.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(node);
    return node;
  }
  function text(parent, x, y, content, cls, extra) {
    var t = el("text", Object.assign({ x: x, y: y, "class": cls }, extra || {}), parent);
    t.textContent = content;
    return t;
  }

  /* Room rectangle for index 0..5 (0-2 upper, 3-5 lower) */
  function roomRect(i) {
    var upper = i < 3;
    var col = i % 3;
    return {
      x: G.x0 + col * G.roomW,
      y: upper ? G.upperY : G.lowerY,
      w: G.roomW,
      h: G.roomH,
      upper: upper
    };
  }

  /* Bunk-bed slots inside a room (upper-room orientation).
     Lower rooms are mirrored vertically. */
  function bedSlots(r) {
    var p = G.pad, bw = G.bedW, bl = G.bedL;
    return [
      { x: p, y: p, w: bw, h: bl, head: "top" },                        // left wall
      { x: r.w - p - bw, y: p, w: bw, h: bl, head: "top" },             // right wall
      { x: (r.w - bl) / 2, y: p, w: bl, h: bw, head: "left" },          // back wall
      { x: r.w - p - bl, y: r.h - p - bw - 8, w: bl, h: bw, head: "right" } // corridor wall (8th bed)
    ];
  }

  function mirrorSlot(s, r) {
    var head = s.head === "top" ? "bottom" : s.head;
    return { x: s.x, y: r.h - s.y - s.h, w: s.w, h: s.h, head: head };
  }

  /* ---------- FURNITURE ---------- */

  /* One bunk bed. `berths` = array of booleans (true = free) */
  function drawBed(parent, x, y, w, h, head, berths) {
    var angle = { top: 0, bottom: 180, left: -90, right: 90 }[head];
    var cx = x + w / 2, cy = y + h / 2;
    var bw = G.bedW, bl = G.bedL;
    var g = el("g", {
      "class": "bed",
      transform: "translate(" + cx + " " + cy + ") rotate(" + angle + ") translate(" + (-bw / 2) + " " + (-bl / 2) + ")"
    }, parent);

    el("rect", { x: 0, y: 0, width: bw, height: bl, rx: 5, "class": "bed__frame" }, g);
    el("rect", { x: 7, y: 7, width: bw - 14, height: 22, rx: 6, "class": "bed__pillow" }, g);
    el("rect", { x: 3, y: 36, width: bw - 6, height: bl - 39, rx: 3, "class": "bed__blanket" }, g);
    el("path", { d: "M3 48 Q " + bw / 2 + " 38 " + (bw - 3) + " 54", "class": "bed__fold" }, g);
    if (berths.length > 1) {
      el("rect", { x: 3.5, y: 3.5, width: bw - 7, height: bl - 7, rx: 3, "class": "bed__bunk" }, g);
    }
    var gap = 16;
    var startX = bw / 2 - ((berths.length - 1) * gap) / 2;
    berths.forEach(function (free, i) {
      el("circle", { cx: startX + i * gap, cy: bl - 16, r: 5.5, "class": "berth " + (free ? "is-free" : "is-taken") }, g);
    });
    return g;
  }

  function drawLockers(parent, r, count) {
    var lw = 24, lh = 20, gap = 3;
    var total = count * lw + (count - 1) * gap;
    var sx = (r.w - total) / 2;
    var y = r.upper ? G.pad : r.h - G.pad - lh;
    var g = el("g", { "class": "lockers" }, parent);
    for (var i = 0; i < count; i++) {
      var lx = sx + i * (lw + gap);
      el("rect", { x: lx, y: y, width: lw, height: lh, rx: 2, "class": "locker" }, g);
      el("line", { x1: lx + lw / 2, y1: y + 6, x2: lx + lw / 2, y2: y + lh - 6, "class": "locker__line" }, g);
    }
  }

  /* ---------- ROOM ---------- */
  function drawRoom(layer, room, i) {
    var r = roomRect(i);
    var status = getStatus(room);
    var available = Math.max(0, Math.min(room.available, room.capacity));

    var g = el("g", {
      "class": "room room--" + status.key,
      id: "room-" + room.id,
      "data-room-id": room.id,
      tabindex: "0",
      role: "button",
      "aria-label": room.name + ": " + available + " of " + room.capacity + " " + T("plan.bedsAvailable") + ". " + status.label
    }, layer);

    var inner = el("g", { transform: "translate(" + r.x + " " + r.y + ")" }, g);
    el("rect", { x: 0, y: 0, width: r.w, height: r.h, "class": "room__floor" }, inner);
    el("rect", { x: 0, y: 0, width: r.w, height: r.h, "class": "room__tint" }, inner);

    /* beds: free berths first, so the free count matches the data */
    var bunks = Math.ceil(room.capacity / 2);
    var slots = bedSlots(r).slice(0, Math.min(bunks, 4));
    var berthIndex = 0;
    slots.forEach(function (s, idx) {
      var slot = r.upper ? s : mirrorSlot(s, r);
      var size = (idx === slots.length - 1 && room.capacity % 2 === 1) ? 1 : 2;
      var berths = [];
      for (var b = 0; b < size; b++) { berths.push(berthIndex < available); berthIndex++; }
      drawBed(inner, slot.x, slot.y, slot.w, slot.h, slot.head, berths);
    });
    if (bunks <= 2) drawLockers(inner, r, 4);

    /* label */
    var ly = r.upper ? r.h * 0.66 : r.h * 0.34;
    var label = el("g", { "class": "room__label", transform: "translate(" + r.w / 2 + " " + ly + ")" }, inner);
    el("rect", { x: -78, y: -50, width: 156, height: 100, rx: 14, "class": "room__label-bg" }, label);
    text(label, 0, -24, room.name.toUpperCase(), "room__name");
    var count = el("text", { x: 0, y: 16, "class": "room__count" }, label);
    var a = el("tspan", { "class": "room__count-free" }, count); a.textContent = available;
    var c = el("tspan", { "class": "room__count-total" }, count); c.textContent = " / " + room.capacity;
    text(label, 0, 38, T("plan.availableBeds"), "room__caption");

    el("rect", { x: 0, y: 0, width: r.w, height: r.h, "class": "room__outline" }, inner);
    return g;
  }

  /* ---------- WALLS, DOORS, WING ---------- */
  function corridorWall(y, gaps) {
    var d = "", x = G.x0;
    gaps.forEach(function (gp) { d += "M" + x + " " + y + " H" + gp[0] + " "; x = gp[1]; });
    d += "M" + x + " " + y + " H" + G.right;
    return d;
  }

  function drawStructure(svg) {
    var W = G.wing;
    var upperGaps = [], lowerGaps = [];
    var doors = el("g", { "class": "doors" });

    for (var c = 0; c < 3; c++) {
      var x = G.x0 + c * G.roomW;
      /* upper door: bottom wall, left side, opens into room */
      var ux1 = x + G.doorInset, ux2 = ux1 + G.door, uy = G.corridorY;
      upperGaps.push([ux1, ux2]);
      el("line", { x1: ux1, y1: uy, x2: ux1, y2: uy - G.door, "class": "door__leaf" }, doors);
      el("path", { d: "M" + ux2 + " " + uy + " A" + G.door + " " + G.door + " 0 0 0 " + ux1 + " " + (uy - G.door), "class": "door__swing" }, doors);
      /* lower door: top wall, right side */
      var lx2 = x + G.roomW - G.doorInset, lx1 = lx2 - G.door, ly = G.lowerY;
      lowerGaps.push([lx1, lx2]);
      el("line", { x1: lx2, y1: ly, x2: lx2, y2: ly + G.door, "class": "door__leaf" }, doors);
      el("path", { d: "M" + lx1 + " " + ly + " A" + G.door + " " + G.door + " 0 0 0 " + lx2 + " " + (ly + G.door), "class": "door__swing" }, doors);
    }

    var inner = [
      "M390 " + G.upperY + " V" + G.corridorY,
      "M720 " + G.upperY + " V" + G.corridorY,
      "M390 " + G.lowerY + " V" + G.bottom,
      "M720 " + G.lowerY + " V" + G.bottom,
      "M" + G.right + " " + W.y + " V" + G.corridorY,
      "M" + G.right + " " + G.lowerY + " V" + (W.y + W.h),
      corridorWall(G.corridorY, upperGaps),
      corridorWall(G.lowerY, lowerGaps)
    ].join(" ");

    var R = W.x + W.w;
    var outer = "M" + R + " " + G.entrance.y1 + " V" + W.y + " H" + G.right + " V" + G.upperY +
      " H" + G.x0 + " V" + G.bottom + " H" + G.right + " V" + (W.y + W.h) + " H" + R + " V" + G.entrance.y2;

    return { inner: inner, outer: outer, doors: doors };
  }

  function drawCommon(layer) {
    var W = G.wing;
    /* corridor + wing floor */
    el("path", {
      d: "M" + G.x0 + " " + G.corridorY + " H" + W.x + " V" + W.y + " H" + (W.x + W.w) + " V" + (W.y + W.h) +
        " H" + W.x + " V" + G.lowerY + " H" + G.x0 + " Z",
      "class": "plan__corridor"
    }, layer);
    el("line", { x1: G.x0 + 30, y1: G.corridorY + G.corridorH / 2, x2: G.right - 10, y2: G.corridorY + G.corridorH / 2, "class": "plan__axis" }, layer);
    text(layer, (G.x0 + G.right) / 2, G.corridorY + G.corridorH / 2 + 5, T("plan.corridor"), "plan__area-label", { "text-anchor": "middle" });

    /* lounge */
    var cx = W.x + W.w / 2;
    el("rect", { x: W.x + 18, y: W.y + 14, width: W.w - 36, height: 30, rx: 10, "class": "furn" }, layer);
    el("rect", { x: W.x + 24, y: W.y + 18, width: W.w - 48, height: 12, rx: 5, "class": "furn furn--soft" }, layer);
    el("circle", { cx: cx, cy: W.y + 78, r: 17, "class": "furn" }, layer);
    text(layer, cx, W.y + 122, T("plan.lounge"), "plan__area-label plan__area-label--sm", { "text-anchor": "middle" });

    /* reception desk */
    var dy = W.y + W.h - 92;
    text(layer, cx, dy - 14, T("plan.reception"), "plan__area-label plan__area-label--sm", { "text-anchor": "middle" });
    el("rect", { x: W.x + 20, y: dy, width: W.w - 40, height: 34, rx: 4, "class": "furn furn--wood" }, layer);
    el("rect", { x: cx - 14, y: dy + 7, width: 28, height: 18, rx: 2, "class": "furn furn--dark" }, layer);
    el("circle", { cx: cx, cy: dy + 56, r: 12, "class": "furn" }, layer);

    /* entrance marker */
    var ey = (G.entrance.y1 + G.entrance.y2) / 2;
    var ex = W.x + W.w;
    el("path", { d: "M" + (ex + 34) + " " + ey + " H" + (ex + 8) + " M" + (ex + 16) + " " + (ey - 8) + " L" + (ex + 8) + " " + ey + " L" + (ex + 16) + " " + (ey + 8), "class": "plan__arrow" }, layer);
    text(layer, ex + 46, ey, T("plan.entrance"), "plan__area-label plan__area-label--sm", {
      "text-anchor": "middle", transform: "rotate(-90 " + (ex + 46) + " " + ey + ")"
    });
  }

  function drawAnnotations(svg) {
    var g = el("g", { "class": "plan__notes" }, svg);
    /* north arrow */
    var nx = 1150, ny = 130;
    el("circle", { cx: nx, cy: ny, r: 30, "class": "north__ring" }, g);
    el("path", { d: "M" + nx + " " + (ny - 22) + " L" + (nx + 9) + " " + (ny + 12) + " L" + nx + " " + (ny + 5) + " L" + (nx - 9) + " " + (ny + 12) + " Z", "class": "north__arrow" }, g);
    text(g, nx, ny - 40, "N", "north__label", { "text-anchor": "middle" });

    text(g, G.x0, 40, T("plan.title"), "plan__title");
    text(g, G.x0, 760, T("plan.footnote"), "plan__footnote");
    text(g, G.right, 760, T("plan.summary"), "plan__footnote", { "text-anchor": "end" });
  }

  /* ---------- PUBLIC MODULE ---------- */
  var state = { svg: null, rooms: [], selectedId: null, roomLayer: null, ui: {} };

  function render() {
    var svg = state.svg;
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var defs = el("defs", {}, svg);
    var pat = el("pattern", { id: "grid", width: 20, height: 20, patternUnits: "userSpaceOnUse" }, defs);
    el("path", { d: "M20 0 H0 V20", "class": "plan__grid-line" }, pat);
    var tiles = el("pattern", { id: "tiles", width: 24, height: 24, patternUnits: "userSpaceOnUse" }, defs);
    el("path", { d: "M24 0 H0 V24", "class": "plan__tile-line" }, tiles);

    el("rect", { x: 0, y: 0, width: 1240, height: 780, fill: "url(#grid)", "class": "plan__paper" }, svg);

    var structure = drawStructure(svg);
    var common = el("g", { "class": "plan__common" }, svg);
    drawCommon(common);

    state.roomLayer = el("g", { "class": "plan__rooms" }, svg);
    state.rooms.forEach(function (room, i) { if (i < 6) drawRoom(state.roomLayer, room, i); });

    el("path", { d: structure.inner, "class": "wall wall--inner" }, svg);
    el("path", { d: structure.outer, "class": "wall wall--outer" }, svg);
    svg.appendChild(structure.doors);
    drawAnnotations(svg);

    bindRoomEvents();
    if (state.selectedId) select(state.selectedId, false);
  }

  function findRoom(id) {
    for (var i = 0; i < state.rooms.length; i++) if (state.rooms[i].id === id) return state.rooms[i];
    return null;
  }

  /* ---------- tooltip ---------- */
  function tooltipHTML(room) {
    var s = getStatus(room);
    var free = Math.max(0, Math.min(room.available, room.capacity));
    return '<strong>' + room.name + '</strong>' +
      '<span class="tt__count"><b>' + free + '</b> / ' + room.capacity + ' ' + T("plan.bedsFree") + '</span>' +
      '<span class="tt__status is-' + s.key + '">' + s.label + '</span>';
  }
  function showTooltip(room, x, y) {
    var tt = state.ui.tooltip;
    if (!tt) return;
    tt.innerHTML = tooltipHTML(room);
    tt.hidden = false;
    positionTooltip(x, y);
    requestAnimationFrame(function () { tt.classList.add("is-visible"); });
  }
  function positionTooltip(x, y) {
    var tt = state.ui.tooltip;
    var w = tt.offsetWidth, h = tt.offsetHeight;
    var left = Math.min(Math.max(12, x - w / 2), window.innerWidth - w - 12);
    var top = y - h - 18;
    if (top < 12) top = y + 22;
    tt.style.transform = "translate(" + left + "px," + top + "px)";
  }
  function hideTooltip() {
    var tt = state.ui.tooltip;
    if (!tt) return;
    tt.classList.remove("is-visible");
  }

  /* ---------- selected-room panel ---------- */
  function updatePanel(room) {
    var ui = state.ui;
    if (!ui.panel || !room) return;
    var s = getStatus(room);
    var free = Math.max(0, Math.min(room.available, room.capacity));
    ui.empty.hidden = true;
    ui.content.hidden = false;
    ui.title.textContent = room.name;
    ui.available.textContent = free;
    ui.capacity.textContent = room.capacity;
    ui.status.textContent = s.label;
    ui.status.className = "status-pill is-" + s.key;

    ui.beds.innerHTML = "";
    for (var i = 0; i < room.capacity; i++) {
      var b = document.createElement("span");
      b.className = "bed-chip " + (i < free ? "is-free" : "is-taken");
      ui.beds.appendChild(b);
    }

    if (ui.cta) {
      var label = ui.cta.querySelector("[data-cta-label]");
      var msg = T("plan.waMsg").replace("{room}", room.name);
      var url = window.SiteContact && window.SiteContact.whatsappUrl(msg);
      if (url) {
        ui.cta.href = url; ui.cta.target = "_blank"; ui.cta.rel = "noopener";
        label.textContent = free > 0 ? T("plan.ask").replace("{room}", room.name) : T("plan.waitlist");
      } else {
        ui.cta.href = "#contact"; ui.cta.removeAttribute("target");
        label.textContent = T("cta.howContact");
      }
    }
    ui.content.classList.remove("is-updated");
    void ui.content.offsetWidth;
    ui.content.classList.add("is-updated");
  }

  function select(id, fromUser) {
    var room = findRoom(id);
    if (!room) return;
    state.selectedId = id;
    var groups = state.svg.querySelectorAll(".room");
    for (var i = 0; i < groups.length; i++) {
      var on = groups[i].getAttribute("data-room-id") === id;
      groups[i].classList.toggle("is-selected", on);
      groups[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    updatePanel(room);
    if (fromUser && window.matchMedia("(max-width: 900px)").matches && state.ui.panel) {
      var rect = state.ui.panel.getBoundingClientRect();
      if (rect.top > window.innerHeight - 120) {
        state.ui.panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function bindRoomEvents() {
    var groups = state.svg.querySelectorAll(".room");
    Array.prototype.forEach.call(groups, function (g) {
      var id = g.getAttribute("data-room-id");
      g.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        g.classList.add("is-hover");
        showTooltip(findRoom(id), e.clientX, e.clientY);
      });
      g.addEventListener("pointermove", function (e) {
        if (e.pointerType === "mouse") positionTooltip(e.clientX, e.clientY);
      });
      g.addEventListener("pointerleave", function () {
        g.classList.remove("is-hover");
        hideTooltip();
      });
      g.addEventListener("click", function () { select(id, true); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(id, true); }
      });
      g.addEventListener("focus", function () {
        var r = g.getBoundingClientRect();
        showTooltip(findRoom(id), r.left + r.width / 2, r.top + 10);
      });
      g.addEventListener("blur", hideTooltip);
    });
  }

  window.FloorPlan = {
    init: function (options) {
      state.svg = document.getElementById(options.svgId);
      if (!state.svg) return;
      state.rooms = (options.rooms || []).slice();
      state.ui = {
        tooltip: document.getElementById("plan-tooltip"),
        panel: document.getElementById("room-panel"),
        empty: document.getElementById("panel-empty"),
        content: document.getElementById("panel-content"),
        title: document.getElementById("panel-title"),
        status: document.getElementById("panel-status"),
        available: document.getElementById("panel-available"),
        capacity: document.getElementById("panel-capacity"),
        beds: document.getElementById("panel-beds"),
        cta: document.querySelector("[data-room-cta]")
      };
      render();
      window.addEventListener("scroll", hideTooltip, { passive: true });
    },
    /* Future: call with fresh data from a database / admin panel */
    setRooms: function (rooms) {
      state.rooms = rooms.slice();
      render();
    },
    select: function (id) { select(id, false); },
    getStatus: getStatus
  };
})();
