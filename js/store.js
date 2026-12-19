/* =========================================================
   GRAMMY — LIVE DATA FOR THE PUBLIC SITE
   ---------------------------------------------------------
   Rooms (occupied beds), prices and the private-room switch come
   from the database when backend is set in js/config.js.
   Without a backend, the values in config.js are shown.

   The owner's panel is a separate project (grammy-admin).
   ========================================================= */

(function () {
  "use strict";

  var base = window.SITE_CONFIG || {};

  function backend() {
    var b = base.backend || {};
    return {
      url: String(b.supabaseUrl || "").replace(/\/+$/, ""),
      key: String(b.supabaseAnonKey || "")
    };
  }

  function isCount(v) {
    return typeof v === "number" && isFinite(v) && v >= 0 && Math.floor(v) === v;
  }

  /* Returns a copy of `cfg` with the live values applied. */
  function apply(cfg, live) {
    var data = JSON.parse(JSON.stringify(cfg || {}));
    var o = live || {};

    if (Array.isArray(data.rooms) && o.rooms) {
      data.rooms.forEach(function (room) {
        var ov = o.rooms[room.id];
        if (!ov || !isCount(ov.occupied)) return;
        room.available = room.capacity - Math.min(ov.occupied, room.capacity);
      });
    }
    if (data.pricing) {
      if (typeof o.showPrivateRooms === "boolean") data.pricing.showPrivateRooms = o.showPrivateRooms;
      (data.pricing.plans || []).forEach(function (plan) {
        var p = o.prices && o.prices[plan.id];
        if (typeof p === "number" && isFinite(p) && p >= 0) plan.price = p;
      });
    }
    return data;
  }

  /* Read-only request with the public anon key */
  function readAll() {
    var b = backend();
    function get(path) {
      return fetch(b.url + path, { headers: { apikey: b.key, Authorization: "Bearer " + b.key } })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        });
    }
    return Promise.all([
      get("/rest/v1/room_status?select=room_id,occupied"),
      get("/rest/v1/price_plans?select=id,price"),
      get("/rest/v1/site_settings?select=key,value")
    ]).then(function (res) {
      var live = { rooms: {}, prices: {} };
      res[0].forEach(function (r) { live.rooms[r.room_id] = { occupied: Number(r.occupied) }; });
      res[1].forEach(function (p) { live.prices[p.id] = Number(p.price); });
      res[2].forEach(function (s) {
        if (s.key === "showPrivateRooms") live.showPrivateRooms = s.value === true;
      });
      return live;
    });
  }

  window.GrammyStore = { apply: apply };

  /* config.js values first; live values replace them when they arrive */
  window.SITE_DATA = apply(base, null);

  var b = backend();
  if (b.url && b.key) {
    readAll()
      .then(function (live) {
        window.SITE_DATA = apply(base, live);
        window.dispatchEvent(new CustomEvent("grammy:data"));
      })
      .catch(function (err) {
        /* offline or misconfigured → keep the config.js values */
        if (window.console) console.warn("Grammy: live data not loaded —", err.message);
      });
  }
})();
