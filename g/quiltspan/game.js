(function () {
  "use strict";

  var SAVE_KEY = "lucasgames_quiltspan_v1";
  var ACTS_PER_YEAR = 2;

  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  var FIRST = {
    f: ["Amina","Beatriz","Chloe","Dana","Elena","Farah","Grace","Hana","Iris","Jade","Keiko","Lila","Maya","Noor","Olivia","Priya","Rosa","Sofia","Talia","Uma","Vera","Willa","Ximena","Yara","Zora","Asha","Nia","Ines","Leah","Nora"],
    m: ["Amir","Ben","Carlos","Darius","Eli","Farid","Gabriel","Hiro","Ivan","Jamal","Kai","Leo","Mateo","Noah","Omar","Pavel","Ravi","Samir","Theo","Uri","Victor","Wes","Xavier","Yuri","Zane","Andre","Niko","Owen","Luca","Jonah"],
    x: ["Alex","Blair","Cameron","Devon","Eden","Finley","Gray","Harper","Jordan","Kit","Logan","Morgan","Noel","Oak","Parker","Reese","Shiloh","Taylor","Val","Rowan"]
  };
  var SURNAMES = ["Adeyemi","Alvarez","Berg","Cho","Dewan","Ellis","Farouk","Garcia","Hassan","Ibarra","Jensen","Khan","Lopez","Moreau","Nair","Okoye","Patel","Quintero","Rossi","Silva","Tanaka","Usman","Varga","Wright","Yilmaz","Zhou","Bennett","Dumont","Freitas","Holm"];
  var COUNTRIES = ["Canada","Mexico","Brazil","the United Kingdom","Ireland","France","Germany","Italy","Spain","Portugal","Poland","Sweden","Nigeria","Kenya","Egypt","India","Japan","South Korea","Australia","New Zealand","the Philippines","Vietnam","Argentina","South Africa","Turkey","Greece","Indonesia","Colombia","the United States","Morocco"];

  var JOBS = [
    { title: "Grocery clerk", salary: 18000, minAge: 16, smarts: 0 },
    { title: "Cafe hand", salary: 20000, minAge: 16, smarts: 0 },
    { title: "Warehouse worker", salary: 26000, minAge: 18, smarts: 0 },
    { title: "Retail lead", salary: 34000, minAge: 20, smarts: 30 },
    { title: "Office assistant", salary: 32000, minAge: 18, smarts: 35 },
    { title: "Bus driver", salary: 40000, minAge: 21, smarts: 25 },
    { title: "Apprentice carpenter", salary: 30000, minAge: 18, smarts: 20, trade: true },
    { title: "Electrician", salary: 56000, minAge: 20, smarts: 40, trade: true },
    { title: "Mechanic", salary: 48000, minAge: 19, smarts: 30, trade: true },
    { title: "Cook", salary: 36000, minAge: 18, smarts: 15 },
    { title: "Head cook", salary: 50000, minAge: 24, smarts: 30 },
    { title: "Park ranger", salary: 44000, minAge: 20, smarts: 40 },
    { title: "Librarian", salary: 42000, minAge: 22, smarts: 55, college: true },
    { title: "Teacher", salary: 48000, minAge: 22, smarts: 55, college: true },
    { title: "Nurse", salary: 54000, minAge: 22, smarts: 60, college: true },
    { title: "Accountant", salary: 58000, minAge: 22, smarts: 65, college: true },
    { title: "Journalist", salary: 45000, minAge: 22, smarts: 60, college: true },
    { title: "Designer", salary: 52000, minAge: 22, smarts: 50, college: true },
    { title: "Software worker", salary: 74000, minAge: 22, smarts: 70, college: true },
    { title: "Social worker", salary: 46000, minAge: 22, smarts: 55, college: true },
    { title: "Veterinarian", salary: 72000, minAge: 26, smarts: 75, college: true },
    { title: "Lab technician", salary: 50000, minAge: 21, smarts: 60, college: true },
    { title: "City planner", salary: 64000, minAge: 24, smarts: 70, college: true }
  ];

  var PET_KIND = [
    { kind: "dog", emoji: "🐕", life: [10, 16] },
    { kind: "cat", emoji: "🐈", life: [12, 18] },
    { kind: "parrot", emoji: "🦜", life: [20, 40] },
    { kind: "rabbit", emoji: "🐇", life: [7, 12] }
  ];

  var QUIET = [
    "A quiet year. Days stacked up like leftover squares in a sewing box.",
    "Nothing loud happened. The season just turned, and I turned with it.",
    "I kept regular hours and regular habits. The year passed almost politely.",
    "There were small joys and small chores, and both felt about even.",
    "I spent a lot of evenings indoors, listening to rain or talk or neither.",
    "The calendar filled with ordinary Tuesdays. I did not mind."
  ];

  var app = document.getElementById("app");
  var state = null;
  var lastFx = [];
  var view = "boot";
  var drawer = null;

  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function chance(p) { return Math.random() < p; }
  function between(a, b) { return a + rnd(b - a + 1); }

  function genderWord(g, form) {
    if (form === "child") return g === "f" ? "girl" : g === "m" ? "boy" : "child";
    if (form === "adult") return g === "f" ? "woman" : g === "m" ? "man" : "person";
    if (form === "pronoun") return g === "f" ? "she" : g === "m" ? "he" : "they";
    if (form === "obj") return g === "f" ? "her" : g === "m" ? "him" : "them";
    if (form === "poss") return g === "f" ? "her" : g === "m" ? "his" : "their";
    return g;
  }

  function firstName(g) { return pick(FIRST[g] || FIRST.x); }
  function fullName(g) { return firstName(g) + " " + pick(SURNAMES); }
  function randGender() { var r = Math.random(); return r < 0.47 ? "f" : r < 0.94 ? "m" : "x"; }

  function money(n) {
    var sign = n < 0 ? "-" : "";
    return sign + "$" + Math.abs(Math.round(n)).toLocaleString("en-US");
  }

  function face(s) {
    var a = s.age;
    if (a < 3) return "👶";
    if (a < 13) return s.gender === "f" ? "👧" : s.gender === "m" ? "👦" : "🧒";
    if (a < 18) return s.gender === "f" ? "👧" : s.gender === "m" ? "👦" : "🧑";
    if (a < 60) return s.gender === "f" ? "👩" : s.gender === "m" ? "👨" : "🧑";
    return s.gender === "f" ? "👵" : s.gender === "m" ? "👴" : "🧓";
  }

  function stageLabel(s) {
    if (s.dead) return "A finished quilt";
    if (s.age < 5) return "Early years";
    if (s.school === "primary") return "School years";
    if (s.school === "secondary") return "Secondary school";
    if (s.school === "college") return "College";
    if (s.school === "trade") return "Trade training";
    if (s.retired) return "Later years";
    if (s.job) return s.job.title;
    if (s.age < 18) return "Growing up";
    return "Finding work";
  }

  function inTraining(s) {
    return s.school === "college" || s.school === "trade";
  }

  function livingCost(s) {
    var cost = 0;
    if (s.school === "college") cost += 7000;
    if (s.school === "trade") cost += 3500;
    if (s.age >= 18 && !inTraining(s)) {
      if (s.job && !s.retired) cost += 7000 + Math.round(s.job.salary * 0.58);
      else if (s.retired) cost += 7500 + Math.round((s.job ? s.job.salary : 0) * 0.18);
      else cost += 5500;
    }
    if (s.partner && s.partner.married) cost += 2500;
    cost += (s.kids || []).length * 3500;
    cost += (s.pets || []).length * 600;
    if (s.mon > 100000) cost += Math.round((s.mon - 100000) * 0.04);
    return cost;
  }

  function canWork(job, s) {
    if (s.age < job.minAge) return false;
    if (job.college && !s.degree) return false;
    if (job.trade && !s.trade && !s.degree) return false;
    if (s.smt < (job.smarts || 0)) return false;
    if (s.job && s.job.title === job.title) return false;
    return true;
  }

  function pickOffer(s) {
    var options = JOBS.filter(function (j) { return canWork(j, s); });
    if (!options.length) return null;
    if (s.job) {
      var better = options.filter(function (j) { return j.salary > s.job.salary; });
      if (better.length) options = better;
    }
    options.sort(function (a, b) { return a.smarts - b.smarts; });
    var cut = Math.max(1, Math.ceil(options.length * 0.6));
    return options[rnd(cut)];
  }

  function jobByTitle(title) {
    for (var i = 0; i < JOBS.length; i++) if (JOBS[i].title === title) return JOBS[i];
    return null;
  }

  function log(s, text, highlight) {
    s.log.unshift({ age: s.age, text: text });
    if (s.log.length > 200) s.log.length = 200;
    if (highlight) {
      s.highlights.push({ age: s.age, text: text });
      if (s.highlights.length > 16) s.highlights.shift();
    }
  }

  function apply(s, fx) {
    if (!fx) return [];
    var shown = [];
    function bump(key, label, delta, lo, hi) {
      if (!delta) return;
      s[key] = clamp(s[key] + delta, lo, hi);
      shown.push({ label: label, n: delta });
    }
    bump("hap", "Happiness", fx.hap, 0, 100);
    bump("hth", "Health", fx.hth, 0, 100);
    bump("smt", "Smarts", fx.smt, 0, 100);
    bump("lks", "Looks", fx.lks, 0, 100);
    if (fx.mon) {
      s.mon += fx.mon;
      shown.push({ label: "Money", n: fx.mon });
    }
    return shown;
  }

  function newLife() {
    var g = randGender();
    var name = fullName(g);
    var country = pick(COUNTRIES);
    var bday = { month: rnd(12), day: 1 + rnd(28) };
    var s = {
      version: 1,
      name: name,
      gender: g,
      country: country,
      bday: bday,
      age: 0,
      hap: between(55, 80),
      hth: between(65, 92),
      smt: between(30, 70),
      lks: between(35, 80),
      mon: between(0, 200),
      school: "none",
      degree: false,
      trade: false,
      job: null,
      retired: false,
      partner: null,
      kids: [],
      pets: [],
      parents: [
        { name: firstName(randGender()) + " " + name.split(" ")[1], age: between(22, 42), alive: true },
        { name: firstName(randGender()) + " " + name.split(" ")[1], age: between(22, 44), alive: true }
      ],
      log: [],
      highlights: [],
      flags: {},
      yearActs: 0,
      pending: null,
      dead: false,
      death: null
    };
    if (chance(0.12)) s.parents.pop();
    log(s, "I was born in " + country + " on " + MONTHS[bday.month] + " " + bday.day + ", and they named me " + name + ".", true);
    log(s, "I was raised by " + s.parents.map(function (p) { return p.name; }).join(" and ") + ".");
    return s;
  }

  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function migrate(s) {
    if (!s.log) s.log = [];
    if (!s.highlights) s.highlights = [];
    if (!s.kids) s.kids = [];
    if (!s.pets) s.pets = [];
    if (!s.parents) s.parents = [];
    if (!s.flags) s.flags = {};
    if (s.hap == null) s.hap = 50;
    if (s.hth == null) s.hth = 50;
    if (s.smt == null) s.smt = 50;
    if (s.lks == null) s.lks = 50;
    if (s.mon == null) s.mon = 0;
    if (s.age == null) s.age = 0;
    if (s.flags.married && s.partner && !s.partner.married) {
      delete s.flags.married;
      if (s.flags.proposeWait == null) s.flags.proposeWait = s.age;
    }
    if (s.age >= 18 && s.job && s.job.title === "Weekend clerk") s.job = null;
    if (s.flags.kidGrown && s.kids.length) {
      var grown = s.kids.filter(function (k) { return k.age >= 18; }).slice().sort(function (a, b) { return b.age - a.age; });
      if (grown[0]) grown[0].grownNoted = true;
      delete s.flags.kidGrown;
    }
    return s;
  }

  function load() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || !s.name) return null;
      s = migrate(s);
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch (e2) {}
      return s;
    } catch (e) { return null; }
  }
  function clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  }

  function eventById(id) {
    for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].id === id) return EVENTS[i];
    return null;
  }

  function evOk(e, s) {
    if (s.age < e.min || s.age > e.max) return false;
    if (e.once && s.flags[e.once]) return false;
    if (e.when && !e.when(s)) return false;
    return true;
  }

  function pickEvent(s) {
    var forced = EVENTS.filter(function (e) {
      var isForced = e.forced === true || (typeof e.forced === "function" && e.forced(s));
      return isForced && evOk(e, s);
    });
    if (forced.length) return forced[0];
    var pool = EVENTS.filter(function (e) { return !e.forced && evOk(e, s); });
    if (!pool.length || chance(0.18)) return null;
    var total = 0;
    pool.forEach(function (e) { total += (e.w || 1); });
    var r = Math.random() * total;
    for (var i = 0; i < pool.length; i++) {
      r -= (pool[i].w || 1);
      if (r <= 0) return pool[i];
    }
    return pick(pool);
  }

  function textOf(e, s) {
    return typeof e.text === "function" ? e.text(s) : e.text;
  }

  function startPending(s, e) {
    if (e.onStart) e.onStart(s);
    var text = textOf(e, s);
    if (e.once) s.flags[e.once] = true;
    s.pending = { id: e.id, text: text };
    log(s, text, !!e.highlight);
  }

  function resolveChoice(idx) {
    if (!state || !state.pending) return;
    var e = eventById(state.pending.id);
    var ch = e && e.choices && e.choices[idx];
    if (!ch) { state.pending = null; save(); render(); return; }
    lastFx = apply(state, ch.fx);
    if (ch.do) ch.do(state);
    if (ch.log) log(state, typeof ch.log === "function" ? ch.log(state) : ch.log, !!ch.highlight);
    state.pending = null;
    if (state.hth <= 0) die(state, "Health slipped away and did not come back.");
    save();
    render();
  }

  function agePeople(s) {
    s.parents.forEach(function (p) {
      if (!p.alive) return;
      p.age += 1;
      if (p.age > 74 && chance((p.age - 74) / 80)) {
        p.alive = false;
        log(s, p.name + " died at " + p.age + ".", true);
        apply(s, { hap: -14 });
      }
    });
    if (s.partner) {
      s.partner.age += 1;
      s.partner.years += 1;
      s.partner.close = clamp(s.partner.close + (chance(0.5) ? 1 : -1), 10, 100);
    }
    s.kids.forEach(function (k) { k.age += 1; });
    s.pets.slice().forEach(function (p) {
      p.age += 1;
      if (p.age >= p.life) {
        s.pets = s.pets.filter(function (x) { return x !== p; });
        log(s, p.name + " the " + p.kind + " reached the end of a good life.", true);
        apply(s, { hap: -8 });
      }
    });
  }

  function yearlyMoney(s) {
    var income = 0;
    if (s.job && !s.retired) {
      income += s.job.salary;
      s.job.years += 1;
      if (s.job.years > 0 && s.job.years % 6 === 0) {
        s.job.salary = Math.round(s.job.salary * 1.06);
        s.job.title = /Senior |Lead |Head /.test(s.job.title) ? s.job.title : "Senior " + s.job.title;
        log(s, "I received a raise at work. I now earn " + money(s.job.salary) + " a year.");
      }
    }
    if (s.retired && s.job) income += Math.round(s.job.salary * 0.35);
    if (s.age < 18) income += 400;
    var cost = livingCost(s);
    var net = income - cost;
    s.mon += net;
    return net;
  }

  function drift(s) {
    if (s.age > 30) apply(s, { lks: chance(0.4) ? -1 : 0 });
    if (s.age > 50) apply(s, { hth: chance(0.5) ? -1 : 0 });
    if (s.age > 70) apply(s, { hth: -1 });
    if (s.job && !s.retired) apply(s, { smt: chance(0.3) ? 1 : 0, hap: chance(0.15) ? -1 : 0 });
    if (!s.job && s.age >= 22 && !inTraining(s) && !s.retired) apply(s, { hap: -1, mon: -200 });
    if (s.hap < 20) apply(s, { hth: -2 });
    if (s.partner && s.partner.close > 70) apply(s, { hap: 1 });
  }

  function deathChance(s) {
    if (s.hth <= 0) return 1;
    var p = 0;
    if (s.age >= 58) p += (s.age - 57) * 0.012;
    if (s.hth < 30) p += 0.08;
    if (s.hth < 15) p += 0.15;
    if (s.age >= 92) p += 0.2;
    if (s.age >= 100) p += 0.5;
    return clamp(p, 0, 0.85);
  }

  function die(s, cause) {
    s.dead = true;
    s.death = { age: s.age, cause: cause };
    s.pending = null;
    log(s, cause, true);
    save();
  }

  function maybeDie(s) {
    if (s.hth <= 0) {
      die(s, "My health had been thin for a long time, and it finally gave out.");
      return true;
    }
    if (chance(deathChance(s))) {
      var cause;
      if (s.age >= 80) cause = "The last stitch came loose in the night. I was " + s.age + ".";
      else if (s.hth < 35) cause = "An illness would not lift, and the year did not finish.";
      else if (s.age >= 60) cause = "My body was simply done, after " + s.age + " years.";
      else cause = "A sudden collapse ended things sooner than anyone expected.";
      die(s, cause);
      return true;
    }
    return false;
  }

  function advanceYear() {
    if (!state || state.dead || state.pending) return;
    lastFx = [];
    state.age += 1;
    state.yearActs = 0;
    agePeople(state);
    endTeenJob(state);
    yearlyMoney(state);
    drift(state);

    if (state.school === "college" && state.age >= 22) {
      state.school = "done";
      state.degree = true;
      log(state, "I finished college and came away with a degree.", true);
      apply(state, { smt: 8, hap: 6 });
    }
    if (state.school === "trade" && state.flags.tradeStart && state.age >= state.flags.tradeStart + 2) {
      state.school = "done";
      state.trade = true;
      log(state, "I finished my trade training.", true);
      apply(state, { smt: 5, hap: 5 });
    }
    if (state.school === "primary" && state.age >= 12) {
      state.school = "secondary";
      log(state, "I moved up to secondary school.");
    }
    if (state.school === "secondary" && state.age >= 18) {
      state.school = "done";
      log(state, "I finished secondary school.");
    }

    if (maybeDie(state)) { render(); return; }

    var e = pickEvent(state);
    if (e) {
      startPending(state, e);
      if (!e.choices || !e.choices.length) {
        lastFx = apply(state, e.fx);
        if (e.do) e.do(state);
        state.pending = null;
      }
    } else {
      log(state, pick(QUIET));
    }
    if (!state.dead && maybeDie(state)) { render(); return; }
    save();
    render();
  }

  function startSchool(s) {
    s.school = "primary";
  }

  function article(word) {
    return /^[aeiou]/i.test(word) ? "an " : "a ";
  }

  function endTeenJob(s) {
    if (s.age >= 18 && s.job && s.job.title === "Weekend clerk") {
      s.job = null;
      log(s, "My weekend job ended when school did.");
    }
  }

  function hire(s, job) {
    s.job = { title: job.title, salary: job.salary, years: 0 };
    s.retired = false;
    log(s, "I started work as " + article(job.title) + job.title.toLowerCase() + ", earning " + money(job.salary) + " a year.", true);
    apply(s, { hap: 5 });
  }

  /* ---------- events (original wording) ---------- */
  var EVENTS = [
    { id: "school-start", min: 5, max: 5, forced: true, once: "schoolStart", highlight: true,
      text: "I was old enough for school. The building smelled like paper and wet coats.",
      choices: [
        { label: "Walk in and find a seat", fx: { smt: 3, hap: 2 }, do: startSchool, log: "I started school and tried to be brave about it." },
        { label: "Cling to the doorway", fx: { hap: -2, smt: 1 }, do: startSchool, log: "I started school, though I did not want to let go of the door." }
      ]},
    { id: "path-18", min: 18, max: 18, forced: true, once: "path18", highlight: true,
      text: "School was behind me. I had to choose what the next few years would be for.",
      choices: [
        { label: "Apply to college",
          fx: { smt: 2, mon: -2000, hap: 2 },
          do: function (s) { s.school = "college"; },
          log: "I enrolled in college and paid the first bills.", highlight: true },
        { label: "Learn a trade",
          fx: { smt: 1, mon: -800 },
          do: function (s) { s.school = "trade"; s.flags.tradeStart = s.age; },
          log: "I signed up for trade training.", highlight: true },
        { label: "Look for work right away",
          fx: { mon: 400 },
          do: function (s) {
            s.school = "done";
            var options = JOBS.filter(function (j) { return canWork(j, s) && !j.college; });
            if (options.length) hire(s, pick(options));
          },
          log: "I went looking for work instead of more classrooms.", highlight: true }
      ]},
    { id: "retire-offer", min: 65, max: 67, forced: true, once: "retireOffer",
      when: function (s) { return !!s.job && !s.retired; },
      text: "People at work started talking about retirement as if it were a door I could simply open.",
      choices: [
        { label: "Step away and retire",
          do: function (s) { s.retired = true; },
          fx: { hap: 8 },
          log: "I retired and let the work weeks end.", highlight: true },
        { label: "Keep working a while longer", fx: { mon: 1000, hth: -2 }, log: "I stayed on the job a little longer." }
      ]},

    { id: "first-steps", min: 1, max: 2, once: "steps",
      text: "I pulled myself up on a chair and tried a few unsteady steps.",
      choices: [
        { label: "Keep going", fx: { hap: 4, hth: 2 }, log: "I took my first real steps and laughed at the floor." },
        { label: "Sit down hard", fx: { hap: 1, hth: -1 }, log: "I sat down with a thud and decided to try later." }
      ]},
    { id: "words", min: 2, max: 3, once: "words",
      text: "New words kept arriving. Some of them were even useful.",
      choices: [
        { label: "Talk all day", fx: { smt: 3, hap: 3 }, log: "I talked almost without stopping." },
        { label: "Point and wait", fx: { smt: 1 }, log: "I pointed a lot and let other people do the talking." }
      ]},
    { id: "playground", min: 5, max: 10,
      text: "At recess a taller kid took the ball and would not give it back.",
      choices: [
        { label: "Ask for it back", fx: { hap: 3, lks: 1 }, log: "I asked for the ball back, and eventually I got it." },
        { label: "Tell a teacher", fx: { smt: 1, hap: 1 }, log: "A teacher settled the argument, which felt fair enough." },
        { label: "Walk away", fx: { hap: -2 }, log: "I walked away and found something else to do." }
      ]},
    { id: "science-fair", min: 9, max: 14, when: function (s) { return s.school === "primary" || s.school === "secondary"; },
      text: "The school asked for a project I could stand beside and explain.",
      choices: [
        { label: "Build something careful", fx: { smt: 6, hap: 2 }, log: "I built a careful project and could actually explain it." },
        { label: "Do the minimum", fx: { smt: 1, hap: 1 }, log: "I turned in a thin project and hoped no one asked much." },
        { label: "Skip it", fx: { smt: -2, hap: -1 }, log: "I skipped the project and felt the gap later." }
      ]},
    { id: "school-play", min: 8, max: 16, when: function (s) { return !!s.school && s.school !== "done"; },
      text: "There were tryouts for the school play in a dusty gym.",
      choices: [
        { label: "Audition", fx: { lks: 4, hap: 4, smt: 1 }, log: "I auditioned and spent weeks learning lines in the hallway." },
        { label: "Help backstage", fx: { smt: 2, hap: 2 }, log: "I helped backstage and liked being useful in the dark." },
        { label: "Sit this out", fx: { hap: -1 }, log: "I left the gym and did not sign up." }
      ]},
    { id: "exam-week", min: 13, max: 18, when: function (s) { return s.school === "secondary"; },
      text: "Exam week arrived with a stack of pages and a short pencil.",
      choices: [
        { label: "Study late", fx: { smt: 6, hap: -2, hth: -1 }, log: "I studied late and walked into the exams prepared." },
        { label: "Study a little", fx: { smt: 2 }, log: "I reviewed enough to get through." },
        { label: "Hope for luck", fx: { smt: -2, hap: 1 }, log: "I hoped for luck, which is not a study plan." }
      ]},
    { id: "first-job-teen", min: 16, max: 17, once: "teenJob", when: function (s) { return !s.job; },
      text: "A shop near home needed someone on weekends.",
      choices: [
        { label: "Take the weekend job",
          do: function (s) { s.job = { title: "Weekend clerk", salary: 6000, years: 0 }; },
          fx: { hap: 2, mon: 200 },
          log: "I took a weekend job and earned my first regular pay.", highlight: true },
        { label: "Stay focused on school", fx: { smt: 3 }, log: "I passed on the job and kept my weekends for school." }
      ]},
    { id: "crush", min: 15, max: 18, once: "crush", when: function (s) { return !s.partner; },
      text: "I kept noticing the same person in the hallway and forgetting ordinary words.",
      choices: [
        { label: "Say something", fx: { hap: 5, lks: 1 }, log: "I said something, badly, and it somehow went fine." },
        { label: "Write it down and never send it", fx: { hap: -1, smt: 1 }, log: "I wrote a note and left it in a drawer." },
        { label: "Pretend not to notice", fx: { hap: -2 }, log: "I looked at the floor a lot that year." }
      ]},
    { id: "college-midterm", min: 19, max: 21, when: function (s) { return s.school === "college"; },
      text: "A midterm was heavier than I expected, and the library was full.",
      choices: [
        { label: "Live in the library for a week", fx: { smt: 6, hap: -3, hth: -2 }, log: "I nearly lived in the library and scraped a better grade." },
        { label: "Form a study group", fx: { smt: 4, hap: 2 }, log: "A study group pulled me through." },
        { label: "Cram the night before", fx: { smt: 1, hth: -2 }, log: "I crammed the night before and it showed." }
      ]},
    { id: "roommate", min: 18, max: 22, once: "roommate", when: function (s) { return s.school === "college"; },
      text: "My roommate stacked dishes in the sink like a modern art piece no one asked for.",
      choices: [
        { label: "Talk it out", fx: { hap: 3, smt: 1 }, log: "We made a chore list and mostly used it." },
        { label: "Leave a note", fx: { hap: -1 }, log: "I left a note. The dishes moved, slowly." },
        { label: "Ignore it", fx: { hap: -3, hth: -1 }, log: "I ignored the sink and it did not improve." }
      ]},
    { id: "trade-injury", min: 18, max: 30, when: function (s) { return s.school === "trade" || (s.job && /carpenter|Electrician|Mechanic/.test(s.job.title)); },
      text: "A tool slipped during a job and left a deep, stupid cut.",
      choices: [
        { label: "Get it treated properly", fx: { mon: -300, hth: 4, hap: -1 }, log: "I got the cut treated and took a day off." },
        { label: "Wrap it and keep working", fx: { hth: -8, hap: -2, mon: 50 }, log: "I wrapped the cut and kept working, which was unwise." }
      ]},
    { id: "meet-partner", min: 18, max: 46, w: 1.4, when: function (s) { return !s.partner && s.hap > 25; },
      text: function () { return "I met " + "someone interesting" + " at a crowded table, and the conversation lasted past closing."; },
      choices: [
        { label: "Ask to see them again",
          do: function (s) {
            var g = randGender();
            s.partner = { name: fullName(g), gender: g, age: clamp(s.age + between(-6, 5), 18, 70), close: between(45, 70), years: 0, married: false };
            log(s, "I started seeing " + s.partner.name + ".", true);
          },
          fx: { hap: 8 }, highlight: true },
        { label: "Enjoy the evening and leave", fx: { hap: 3 }, log: "It was a good evening, and I let it stay that way." }
      ]},
    { id: "partner-trip", min: 20, max: 70, when: function (s) { return s.partner && s.mon >= 400; },
      text: function (s) { return s.partner.name + " wanted a cheap weekend trip, just to go somewhere with different trees."; },
      choices: [
        { label: "Go", fx: { mon: -400, hap: 8 }, do: function (s) { s.partner.close = clamp(s.partner.close + 8, 0, 100); },
          log: function (s) { return "We went away for a weekend, and " + s.partner.name + " seemed lighter."; } },
        { label: "Stay home and save", fx: { hap: -2, mon: 0 }, do: function (s) { s.partner.close = clamp(s.partner.close - 4, 0, 100); },
          log: "I stayed home to save money, which was practical and a little cold." }
      ]},
    { id: "propose", min: 22, max: 70,
      forced: function (s) { return !s.flags.proposeAsked || s.flags.proposeWait != null; },
      onStart: function (s) { s.flags.proposeAsked = true; },
      when: function (s) {
        if (!s.partner || s.partner.married || s.partner.years < 2 || s.partner.close < 60) return false;
        if (s.flags.proposeWait != null && s.age < s.flags.proposeWait + 4) return false;
        return true;
      },
      text: function (s) { return "After " + s.partner.years + " years together, the idea of a shared last name stopped feeling strange."; },
      choices: [
        { label: "Get married",
          do: function (s) { s.partner.married = true; s.partner.close = clamp(s.partner.close + 10, 0, 100); s.flags.married = true; },
          fx: { hap: 12, mon: -1500 },
          log: function (s) { return "I married " + s.partner.name + "."; }, highlight: true },
        { label: "Keep things as they are",
          fx: { hap: -1 },
          do: function (s) { s.flags.proposeWait = s.age; },
          log: "I left the question alone for now." }
      ]},
    { id: "rough-patch", min: 22, max: 70, when: function (s) { return s.partner && s.partner.close < 50; },
      text: function (s) { return "Things with " + s.partner.name + " had grown short and sharp."; },
      choices: [
        { label: "Sit down and talk it through", fx: { hap: 3 }, do: function (s) { s.partner.close = clamp(s.partner.close + 12, 0, 100); },
          log: "We talked until the edges softened." },
        { label: "End the relationship",
          do: function (s) {
            log(s, "My relationship with " + s.partner.name + " ended.", true);
            s.partner = null;
          },
          fx: { hap: -10 }, highlight: true },
        { label: "Wait and hope", fx: { hap: -3 }, do: function (s) { s.partner.close = clamp(s.partner.close - 4, 0, 100); },
          log: "I waited, hoping the mood would lift on its own." }
      ]},
    { id: "have-kid", min: 22, max: 44, when: function (s) { return s.partner && s.partner.married && s.kids.length < 3 && s.mon > -5000; },
      text: "We talked about whether a child should join the household.",
      choices: [
        { label: "Yes, have a child",
          do: function (s) {
            var g = randGender();
            var k = { name: firstName(g) + " " + s.name.split(" ")[1], gender: g, age: 0 };
            s.kids.push(k);
            log(s, k.name + " was born.", true);
          },
          fx: { hap: 10, mon: -2000, hth: -3 }, highlight: true },
        { label: "Not this year", fx: { hap: 0 }, log: "We decided to wait." }
      ]},
    { id: "kid-school", min: 28, max: 60, when: function (s) { return s.kids.some(function (k) { return k.age === 5; }); },
      text: function (s) {
        var k = s.kids.filter(function (k) { return k.age === 5; })[0];
        return k.name + " started school, backpack almost as big as they were.";
      },
      choices: [
        { label: "Walk them in", fx: { hap: 4 }, log: "I walked them in and waited until they found a hook for the bag." },
        { label: "Wave from the gate", fx: { hap: 2 }, log: "I waved from the gate and left while I was still being brave." }
      ]},
    { id: "stray-pet", min: 8, max: 70, w: 0.8, when: function (s) { return s.pets.length < 2; },
      text: function () {
        return "A stray " + pick(["dog", "cat"]) + " sat on the step as if the house had already agreed.";
      },
      choices: [
        { label: "Take them in",
          do: function (s) {
            var kind = chance(0.5) ? PET_KIND[0] : PET_KIND[1];
            var p = { name: pick(["Soot","Maple","Pip","Juniper","Bean","Cinder","Lark","Miso"]), kind: kind.kind, emoji: kind.emoji, age: between(1, 4), life: between(kind.life[0], kind.life[1]) };
            s.pets.push(p);
            log(s, "I took in " + p.name + ", a " + p.kind + ".", true);
          },
          fx: { hap: 8, mon: -120 }, highlight: true },
        { label: "Find them another home", fx: { hap: 2 }, log: "I found the animal another safe place." },
        { label: "Keep walking", fx: { hap: -1 }, log: "I kept walking and tried not to look back." }
      ]},
    { id: "first-work", min: 22, max: 24, forced: true, once: "firstWork",
      when: function (s) { return !s.job && !s.retired && s.school !== "college" && s.school !== "trade"; },
      highlight: true,
      onStart: function (s) { var j = pickOffer(s); s.flags.offer = j ? j.title : null; },
      text: function (s) {
        return s.flags.offer
          ? "It was time to land steady work. A place needed " + article(s.flags.offer) + s.flags.offer.toLowerCase() + "."
          : "It was time to look for steady work, but openings were thin this year.";
      },
      choices: [
        { label: "Take it",
          do: function (s) {
            var job = jobByTitle(s.flags.offer);
            if (job) hire(s, job);
            else log(s, "I looked, but nothing came through this year.");
          } },
        { label: "Keep looking", fx: { hap: -2 }, log: "I held out for something else." }
      ]},
    { id: "job-offer", min: 19, max: 62, w: 2.2, when: function (s) { return !s.retired && s.school !== "college" && s.school !== "trade"; },
      onStart: function (s) { var j = pickOffer(s); s.flags.offer = j ? j.title : null; },
      text: function (s) {
        if (!s.flags.offer) return "I looked at job notices, but nothing fit this year.";
        return "A posting for " + s.flags.offer.toLowerCase() + " work caught my eye.";
      },
      choices: [
        { label: "Apply",
          do: function (s) {
            var job = jobByTitle(s.flags.offer);
            if (!job) { log(s, "I applied, but nothing came of it."); return; }
            if (s.smt + rnd(25) + 15 > job.smarts) hire(s, job);
            else { apply(s, { hap: -2 }); log(s, "I applied for work as " + article(job.title) + job.title.toLowerCase() + " and did not get it."); }
          } },
        { label: "Ignore it", fx: { hap: 0 }, log: "I let the posting pass." }
      ]},
    { id: "laid-off", min: 24, max: 62, w: 0.6, when: function (s) { return s.job && !s.retired && s.job.years >= 1; },
      text: "The workplace shrank, and my name was on the shorter list.",
      choices: [
        { label: "Take the news and start looking",
          do: function (s) { log(s, "I was let go from my job as " + article(s.job.title) + s.job.title.toLowerCase() + ".", true); s.job = null; },
          fx: { hap: -10, mon: 800 }, highlight: true },
        { label: "Argue for a better settlement",
          do: function (s) { log(s, "I lost the job, but I bargained for a little more pay on the way out.", true); s.job = null; },
          fx: { hap: -8, mon: 2500 } }
      ]},
    { id: "night-class", min: 20, max: 55, when: function (s) { return s.school === "done" || s.school === "none"; },
      text: "A night class opened at the community hall, cheap and close.",
      choices: [
        { label: "Enroll", fx: { smt: 5, mon: -150, hap: 2 }, log: "I took a night class and liked using my brain after dinner." },
        { label: "Skip it", log: "I let the class fill up without me." }
      ]},
    { id: "flu", min: 4, max: 100,
      text: "A rough fever kept me in bed and made ordinary soup taste like a project.",
      choices: [
        { label: "Rest and drink water", fx: { hth: 2, hap: -2 }, log: "I rested until the fever broke." },
        { label: "Push through it", fx: { hth: -8, hap: -3 }, log: "I tried to push through the illness and felt worse." }
      ]},
    { id: "checkup", min: 30, max: 90, w: 0.8,
      text: "A routine checkup found something that deserved a second look.",
      choices: [
        { label: "Follow up and follow orders", fx: { mon: -400, hth: 8, hap: -1 }, log: "I followed up on the checkup and felt better for it." },
        { label: "Ignore it for now", fx: { hth: -10, hap: -2 }, log: "I ignored the warning and hoped it would wait." }
      ]},
    { id: "broken-bone", min: 7, max: 80, w: 0.5,
      text: "A fall ended with a sharp sound I did not want to hear twice.",
      choices: [
        { label: "Get a cast and heal", fx: { mon: -600, hth: -4, hap: -4 }, log: "I spent weeks in a cast and learned to write left-handed, badly." },
        { label: "Walk it off (unwise)", fx: { hth: -16, hap: -6 }, log: "I tried to walk it off. That was a mistake." }
      ]},
    { id: "neighbor-food", min: 6, max: 90,
      text: "A neighbor brought over a pot of food for no special reason.",
      choices: [
        { label: "Invite them in", fx: { hap: 5 }, log: "I invited the neighbor in and the pot did not last long." },
        { label: "Say thanks at the door", fx: { hap: 2 }, log: "I thanked them at the door and ate later, slowly." }
      ]},
    { id: "storm", min: 5, max: 100,
      text: "A long storm knocked out the lights and made the house feel smaller.",
      choices: [
        { label: "Tell stories in the dark", fx: { hap: 4, smt: 1 }, log: "We told stories in the dark until the lights returned." },
        { label: "Worry about the roof", fx: { hap: -2, mon: -80 }, log: "I worried about the roof and later paid for a small repair." }
      ]},
    { id: "found-money", min: 10, max: 80, w: 0.5,
      text: "I found an envelope of cash in a coat I had not worn in years.",
      choices: [
        { label: "Keep it", fx: { mon: 250, hap: 2 }, log: "I kept the found money and did not ask too many questions." },
        { label: "Ask around and return it", fx: { hap: 5, mon: 0 }, log: "I asked around. The money went back to someone who looked relieved." }
      ]},
    { id: "lottery-small", min: 18, max: 75, w: 0.35, when: function (s) { return s.mon >= 20; },
      text: "A local raffle sat on the counter of a shop I already liked.",
      choices: [
        { label: "Buy a ticket",
          do: function (s) {
            if (chance(0.12)) { apply(s, { mon: 800, hap: 8 }); log(s, "I won a modest prize in the raffle."); }
            else { apply(s, { mon: -20, hap: 1 }); log(s, "I bought a raffle ticket and won nothing, which is usual."); }
          } },
        { label: "Walk past", log: "I walked past the raffle and kept my money." }
      ]},
    { id: "move-house", min: 22, max: 60, w: 0.7, when: function (s) { return s.mon > 2000; },
      text: "A smaller, quieter place became available on a street with more trees.",
      choices: [
        { label: "Move", fx: { mon: -2500, hap: 6, hth: 1 }, log: "I moved house and unpacked slowly, like a ritual.", highlight: true },
        { label: "Stay put", log: "I stayed where I was and rearranged the furniture instead." }
      ]},
    { id: "hobby", min: 14, max: 85,
      text: "I stumbled into a hobby that made the evenings feel shorter in a good way.",
      choices: [
        { label: "Lean into it", fx: { hap: 6, smt: 2, mon: -60 }, log: "I leaned into a new hobby and lost track of the clock." },
        { label: "Dabble once or twice", fx: { hap: 2 }, log: "I dabbled, then let the hobby sit in a drawer." }
      ]},
    { id: "argument-friend", min: 12, max: 70,
      text: "A friend and I argued about something that felt large and was probably small.",
      choices: [
        { label: "Apologize first", fx: { hap: 4 }, log: "I apologized first, and the friendship survived." },
        { label: "Wait for them", fx: { hap: -3 }, log: "I waited for them to speak first. The silence lasted too long." }
      ]},
    { id: "garden", min: 20, max: 90,
      text: "A patch of dirt behind the house looked willing to become a garden.",
      choices: [
        { label: "Plant something", fx: { hap: 5, hth: 2, mon: -40 }, log: "I planted a garden and got tomatoes, eventually." },
        { label: "Leave it wild", fx: { hap: 1 }, log: "I left the patch wild and watched the weeds do their work." }
      ]},
    { id: "volunteer", min: 16, max: 85,
      text: "A community kitchen asked for extra hands on Thursdays.",
      choices: [
        { label: "Show up", fx: { hap: 5, smt: 1 }, log: "I volunteered on Thursdays and came home tired in a decent way." },
        { label: "Not this year", log: "I said no this year." }
      ]},
    { id: "inherit-small", min: 30, max: 70, w: 0.4, when: function (s) { return s.parents.some(function (p) { return !p.alive; }); },
      once: "inherit",
      text: "A small inheritance arrived, more practical than dramatic.",
      choices: [
        { label: "Save it", fx: { mon: 8000, hap: 2 }, log: "I saved the inheritance and felt a little steadier." },
        { label: "Spend some on the people still here", fx: { mon: 4000, hap: 7 }, log: "I spent part of the inheritance on the people still here." }
      ]},
    { id: "midlife", min: 38, max: 50, once: "midlife",
      text: "I caught my reflection and felt, briefly, like I had arrived in a room I had not packed for.",
      choices: [
        { label: "Change a few habits", fx: { hap: 4, hth: 3, smt: 1 }, log: "I changed a few habits and the room felt more like mine." },
        { label: "Take a long walk and continue", fx: { hap: 2, hth: 2 }, log: "I took a long walk and continued." },
        { label: "Buy something unnecessary", fx: { mon: -700, hap: 3 }, log: "I bought something unnecessary. It helped for a week." }
      ]},
    { id: "mentor", min: 23, max: 40, once: "mentor", when: function (s) { return !!s.job; },
      text: "An older coworker started explaining the unwritten parts of the job.",
      choices: [
        { label: "Listen carefully", fx: { smt: 6, hap: 3 }, log: "I listened carefully and learned the unwritten parts." },
        { label: "Nod and keep doing it my way", fx: { smt: 1 }, log: "I nodded and mostly kept doing it my way." }
      ]},
    { id: "public-talk", min: 20, max: 65,
      text: "Someone asked me to speak in front of a room of people.",
      choices: [
        { label: "Do it", fx: { hap: 4, smt: 2, lks: 3 }, log: "I spoke in front of a room and did not melt." },
        { label: "Decline", fx: { hap: -1 }, log: "I declined the microphone and felt both relief and regret." }
      ]},
    { id: "lost-wallet", min: 16, max: 80,
      text: "I lost my wallet on a crowded afternoon.",
      choices: [
        { label: "Cancel and replace everything", fx: { mon: -80, hap: -3 }, log: "I cancelled and replaced what I could." },
        { label: "Retrace my steps",
          do: function (s) {
            if (chance(0.4)) { apply(s, { hap: 4 }); log(s, "I retraced my steps and found the wallet under a chair."); }
            else { apply(s, { mon: -60, hap: -3 }); log(s, "I retraced my steps and found only ordinary pavement."); }
          } }
      ]},
    { id: "concert", min: 15, max: 70, when: function (s) { return s.mon >= 40; },
      text: "Tickets were still left for a loud, happy show across town.",
      choices: [
        { label: "Go", fx: { mon: -40, hap: 7 }, log: "I went to the show and hummed about it for days." },
        { label: "Stay in", fx: { hap: -1 }, log: "I stayed in and heard the show later through a wall." }
      ]},
    { id: "cooking", min: 13, max: 90,
      text: "I tried a complicated recipe that had too many steps and one risky sauce.",
      choices: [
        { label: "See it through", fx: { hap: 4, smt: 1 }, log: "The recipe almost worked, and dinner was proud of itself." },
        { label: "Order something instead", fx: { mon: -18, hap: 2 }, log: "I abandoned the sauce and ordered dinner." }
      ]},
    { id: "rainy-read", min: 8, max: 95,
      text: "A rainy week left me with a stack of unread books and no good excuse.",
      choices: [
        { label: "Read a lot", fx: { smt: 4, hap: 3 }, log: "I read a lot and finished books I had been postponing." },
        { label: "Doze and listen to the rain", fx: { hap: 3, hth: 1 }, log: "I dozed and let the rain do the talking." }
      ]},
    { id: "family-visit", min: 18, max: 80, when: function (s) { return s.parents.some(function (p) { return p.alive; }); },
      text: "Family wanted a long visit, the kind with extra chairs and leftover cake.",
      choices: [
        { label: "Host them", fx: { hap: 5, mon: -120 }, log: "I hosted a long family visit and washed dishes until midnight." },
        { label: "Keep it short", fx: { hap: 1 }, log: "I kept the visit short and sent cake home in a tin." }
      ]},
    { id: "kid-trouble", min: 30, max: 60, when: function (s) { return s.kids.some(function (k) { return k.age >= 8 && k.age <= 16; }); },
      text: function (s) {
        var k = s.kids.filter(function (k) { return k.age >= 8 && k.age <= 16; })[0];
        return k.name + " came home quiet, then told me about a hard day.";
      },
      choices: [
        { label: "Listen all the way through", fx: { hap: 3 }, log: "I listened all the way through, which was what was needed." },
        { label: "Offer advice immediately", fx: { hap: 0 }, log: "I offered advice immediately, which was only half useful." }
      ]},
    { id: "kid-grown", min: 36, max: 80, forced: true, when: function (s) { return s.kids.some(function (k) { return k.age >= 18 && !k.grownNoted; }); },
      onStart: function (s) {
        var k = s.kids.filter(function (k) { return k.age >= 18 && !k.grownNoted; })[0];
        if (k) { k.grownNoted = true; s.flags.grownKid = k.name; }
      },
      text: function (s) {
        var k = s.kids.filter(function (k) { return k.name === s.flags.grownKid; })[0] || s.kids.filter(function (k) { return k.age >= 18; })[0];
        return k.name + " turned eighteen and started talking about leaving.";
      },
      choices: [
        { label: "Help them pack", fx: { hap: 4, mon: -500 }, log: "I helped them pack and sent them out with extra towels.", highlight: true },
        { label: "Ask them to stay a while", fx: { hap: 1 }, log: "I asked them to stay a little longer, and they did, for a bit." }
      ]},
    { id: "grand-feeling", min: 50, max: 80, once: "grand", when: function (s) { return s.kids.some(function (k) { return k.age >= 22; }); },
      text: "One of my children told me they were expecting a baby of their own.",
      choices: [
        { label: "Be delighted, loudly", fx: { hap: 10 }, log: "I became a grandparent and was delighted, loudly.", highlight: true },
        { label: "Be delighted, quietly", fx: { hap: 8 }, log: "I became a grandparent and kept the joy close to my chest.", highlight: true }
      ]},
    { id: "retirement-hobby", min: 65, max: 90, when: function (s) { return s.retired; },
      text: "With the work weeks gone, the days were wide and a little echoing.",
      choices: [
        { label: "Fill them on purpose", fx: { hap: 6, smt: 2, hth: 2 }, log: "I filled the wide days on purpose." },
        { label: "Let them be slow", fx: { hap: 3, hth: 1 }, log: "I let the days be slow and did not apologize for it." }
      ]},
    { id: "old-friend", min: 40, max: 90,
      text: "An old friend wrote after years of quiet, as if no time had passed.",
      choices: [
        { label: "Write back at length", fx: { hap: 6 }, log: "I wrote back at length and we picked the thread up again." },
        { label: "Send a short, warm note", fx: { hap: 3 }, log: "I sent a short, warm note and meant it." }
      ]},
    { id: "stairs", min: 70, max: 100,
      text: "The stairs in the house started to feel taller than they used to.",
      choices: [
        { label: "Add a rail and take them slower", fx: { mon: -200, hth: 3, hap: 1 }, log: "I added a rail and took the stairs slower." },
        { label: "Pretend nothing has changed", fx: { hth: -6, hap: -2 }, log: "I pretended nothing had changed, and the stairs disagreed." }
      ]},
    { id: "memory-box", min: 60, max: 95,
      text: "I found a box of old photographs and sat on the floor longer than I planned.",
      choices: [
        { label: "Sort them and write names on the back", fx: { hap: 5, smt: 1 }, log: "I wrote names on the backs of photographs so someone else would know." },
        { label: "Look, then close the lid", fx: { hap: 3 }, log: "I looked, then closed the lid before the afternoon got away." }
      ]},
    { id: "election-local", min: 18, max: 95,
      text: "A local vote came around, and a neighbor asked if I would show up.",
      choices: [
        { label: "Go and vote", fx: { hap: 2, smt: 1 }, log: "I voted in the local election and walked home in the cold." },
        { label: "Stay home", fx: { hap: -1 }, log: "I stayed home and heard the result later." }
      ]},
    { id: "flooded-sink", min: 18, max: 85,
      text: "The sink backed up on a morning that already had plans.",
      choices: [
        { label: "Call for help", fx: { mon: -180, hap: -1 }, log: "I called for help and the sink forgave me." },
        { label: "Fix it myself",
          do: function (s) {
            if (s.smt > 50 || s.trade) { apply(s, { hap: 3, smt: 1 }); log(s, "I fixed the sink myself and felt briefly unbeatable."); }
            else { apply(s, { mon: -220, hap: -3 }); log(s, "I made the sink worse, then called for help anyway."); }
          } }
      ]},
    { id: "new-shoes", min: 6, max: 16,
      text: "I needed new shoes, and the ones I wanted were a little louder than necessary.",
      choices: [
        { label: "Get the loud ones", fx: { hap: 4, lks: 2, mon: -30 }, log: "I got the loud shoes and walked taller for a week." },
        { label: "Get the practical pair", fx: { hap: 1, mon: -18 }, log: "I got a practical pair and they lasted." }
      ]},
    { id: "sleepover", min: 8, max: 14,
      text: "I was invited to a sleepover that would involve too many snacks and not enough sleep.",
      choices: [
        { label: "Go", fx: { hap: 6, hth: -1 }, log: "I went to the sleepover and was tired, happy, and slightly sticky." },
        { label: "Stay home", fx: { hap: -1, hth: 1 }, log: "I stayed home and slept like a person with no secrets." }
      ]},
    { id: "teacher-praise", min: 7, max: 17, when: function (s) { return s.school === "primary" || s.school === "secondary"; },
      text: "A teacher wrote a note that I had been paying attention.",
      choices: [
        { label: "Lean into the subject", fx: { smt: 5, hap: 3 }, log: "I leaned into the subject and it started to like me back." },
        { label: "Smile and keep going", fx: { hap: 2, smt: 1 }, log: "I smiled at the note and kept going." }
      ]},
    { id: "teacher-hard", min: 11, max: 17, when: function (s) { return s.school === "secondary"; },
      text: "One class felt designed to make me doubt my own handwriting.",
      choices: [
        { label: "Ask for extra help", fx: { smt: 4, hap: 1 }, log: "I asked for extra help and the class became survivable." },
        { label: "Struggle quietly", fx: { smt: -1, hap: -3 }, log: "I struggled quietly and the class stayed hard." }
      ]},
    { id: "camp", min: 9, max: 15, once: "camp",
      text: "There was a week at camp in the woods, with cabins and questionable soup.",
      choices: [
        { label: "Go to camp", fx: { hap: 7, hth: 2, smt: 1, mon: -80 }, log: "I went to camp, learned a song I still remember, and smelled like pine.", highlight: true },
        { label: "Stay home that week", fx: { hap: -1 }, log: "I stayed home that week and read instead." }
      ]},
    { id: "first-apartment", min: 19, max: 28, once: "apartment", when: function (s) { return s.age >= 19 && s.mon >= 800; },
      text: "A small apartment became available. The kitchen was honest about being a kitchen.",
      choices: [
        { label: "Rent it", fx: { mon: -1200, hap: 8 }, log: "I rented my first apartment and ate standing up for a month.", highlight: true },
        { label: "Stay where I am a while longer", fx: { hap: 1 }, log: "I stayed put and saved a little more." }
      ]},
    { id: "promotion-chance", min: 24, max: 60, when: function (s) { return s.job && !s.retired && s.job.years >= 3; },
      text: "A more senior role opened, and someone asked if I wanted my name on the list.",
      choices: [
        { label: "Put my name in",
          do: function (s) {
            if (s.smt + s.hap / 4 + rnd(20) > 70) {
              s.job.salary = Math.round(s.job.salary * 1.18);
              s.job.title = "Lead " + s.job.title.replace(/^(Senior|Lead|Head) /, "");
              apply(s, { hap: 8, mon: 500 });
              log(s, "I was promoted to " + s.job.title + ".", true);
            } else {
              apply(s, { hap: -3 });
              log(s, "I put my name in and the role went to someone else.");
            }
          } },
        { label: "Leave it", log: "I left the role for someone hungrier." }
      ]},
    { id: "heat-wave", min: 1, max: 100,
      text: "A heat wave made the afternoons feel like they had been left in an oven.",
      choices: [
        { label: "Slow down and drink water", fx: { hth: 2, hap: -1 }, log: "I slowed down until the heat broke." },
        { label: "Keep the same pace", fx: { hth: -5, hap: -2 }, log: "I kept my usual pace and paid for it by evening." }
      ]},
    { id: "snow-day", min: 5, max: 17, when: function (s) { return s.school === "primary" || s.school === "secondary"; },
      text: "School closed for snow, and the street became a wide, unofficial playground.",
      choices: [
        { label: "Stay out all day", fx: { hap: 6, hth: 1 }, log: "I stayed out in the snow until my gloves gave up." },
        { label: "Watch from the window with cocoa", fx: { hap: 3, smt: 1 }, log: "I watched the snow from the window and drank something warm." }
      ]},
    { id: "borrow-money", min: 19, max: 50, when: function (s) { return s.mon < 0; },
      text: "The accounts were below zero, and I had to face it.",
      choices: [
        { label: "Take a small loan", fx: { mon: 2000, hap: -2 }, do: function (s) { s.flags.loan = (s.flags.loan || 0) + 2000; },
          log: "I took a small loan to get back above water." },
        { label: "Cut everything and grind through", fx: { hap: -5, hth: -2 }, log: "I cut every extra cost and ground through the tight months." }
      ]},
    { id: "pay-loan", min: 20, max: 60, when: function (s) { return s.flags.loan && s.mon > s.flags.loan + 500; },
      once: "loanPaid",
      text: "I finally had enough to clear the loan I had been carrying.",
      choices: [
        { label: "Pay it off",
          do: function (s) { var n = s.flags.loan; s.mon -= n; s.flags.loan = 0; log(s, "I paid off the loan and felt the knot loosen."); },
          fx: { hap: 6 } },
        { label: "Keep a cushion instead", log: "I kept a cushion and let the loan wait a little more." }
      ]}
  ];

  /* job-offer used a bogus when2; filter still uses when. Fine. */

  var ACTIVITIES = [
    { id: "gym", title: "Go to the gym", detail: "$35 · health and looks", min: 14,
      ok: function (s) { return s.mon >= 35; },
      run: function (s) { return apply(s, { mon: -35, hth: 7, lks: 3, hap: 2 }); } },
    { id: "walk", title: "Take a long walk", detail: "Free · a little health and happiness", min: 6,
      ok: function () { return true; },
      run: function (s) { return apply(s, { hth: 3, hap: 3 }); } },
    { id: "study", title: "Study or read", detail: "Free · smarts", min: 6,
      ok: function () { return true; },
      run: function (s) { return apply(s, { smt: 6, hap: s.hap < 30 ? -1 : 1 }); } },
    { id: "doctor", title: "See a doctor", detail: "$220 · health", min: 0,
      ok: function (s) { return s.mon >= 80; },
      run: function (s) { return apply(s, { mon: -220, hth: 14, hap: 1 }); } },
    { id: "friends", title: "See friends", detail: "$25 · happiness", min: 8,
      ok: function (s) { return s.mon >= 25; },
      run: function (s) { return apply(s, { mon: -25, hap: 8 }); } },
    { id: "hobby-act", title: "Work on a hobby", detail: "$15 · happiness and smarts", min: 10,
      ok: function (s) { return s.mon >= 15; },
      run: function (s) { return apply(s, { mon: -15, hap: 5, smt: 2 }); } },
    { id: "vacation", title: "Take a short trip", detail: "$600 · a real lift", min: 18,
      ok: function (s) { return s.mon >= 600; },
      run: function (s) { return apply(s, { mon: -600, hap: 14, hth: 3 }); } },
    { id: "cook", title: "Cook a long meal", detail: "$20 · happiness", min: 12,
      ok: function (s) { return s.mon >= 20; },
      run: function (s) { return apply(s, { mon: -20, hap: 4, hth: 1 }); } },
    { id: "volunteer-act", title: "Volunteer", detail: "Free · happiness", min: 14,
      ok: function () { return true; },
      run: function (s) { return apply(s, { hap: 5, smt: 1 }); } },
    { id: "nap", title: "Rest properly", detail: "Free · health", min: 0,
      ok: function () { return true; },
      run: function (s) { return apply(s, { hth: 4, hap: 2 }); } }
  ];

  function doActivity(act) {
    if (!state || state.dead || state.pending) return;
    if (state.yearActs >= ACTS_PER_YEAR) return;
    if (state.age < act.min || !act.ok(state)) return;
    lastFx = act.run(state);
    state.yearActs += 1;
    log(state, "I spent part of the year on this: " + act.title.toLowerCase() + ".");
    save();
    drawer = "activities";
    render();
  }

  function spendTimeWith(who, whoName) {
    if (!state || state.dead || state.pending) return;
    if (state.yearActs >= ACTS_PER_YEAR) return;
    lastFx = apply(state, { hap: 4 });
    if (who === "partner" && state.partner) state.partner.close = clamp(state.partner.close + 6, 0, 100);
    state.yearActs += 1;
    var label = whoName || (who === "partner" && state.partner ? state.partner.name : who);
    log(state, "I made time for " + label + ".");
    save();
    drawer = "people";
    render();
  }

  /* ---------- render ---------- */
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function fxRow(fx) {
    if (!fx || !fx.length) return "";
    return '<div class="fx">' + fx.map(function (f) {
      var up = f.n > 0;
      var label = f.label === "Money" ? (up ? "+" : "") + money(f.n) : ((up ? "+" : "") + f.n + " " + f.label);
      return '<span class="chip ' + (up ? "up" : "down") + '">' + esc(label) + "</span>";
    }).join("") + "</div>";
  }

  function patches() {
    var cols = ["#5a3b52", "#3c6a6e", "#b55232", "#5e8a66", "#c4a056", "#a45b6b"];
    return '<div class="brand-patches" aria-hidden="true">' + cols.map(function (c) {
      return "<i style=\"background:" + c + "\"></i>";
    }).join("") + "</div>";
  }

  function renderSplash(existing) {
    var body = patches() +
      "<h1>Quiltspan</h1><p class=\"byline\">by Lucas Games</p>" +
      '<p class="tag">A whole life, stitched one year at a time. Names, places and days are made up. Nothing here is copied from anyone else&rsquo;s game.</p>';
    if (existing && !existing.dead) {
      body += '<p class="who">A life is already in progress: <strong>' + esc(existing.name) + "</strong>, age " + existing.age + ", in " + esc(existing.country) + ".</p>" +
        '<div class="actions"><button class="btn gold" id="continue">Continue</button>' +
        '<button class="btn ghost" id="restart">Start a new life</button></div>';
    } else {
      body += '<div class="actions"><button class="btn gold" id="begin">Start a life</button></div>';
    }
    app.className = "";
    var sActs = body.indexOf('<div class="actions">');
    app.innerHTML = '<div class="splash"><div class="endscreen-scroll">' + body.slice(0, sActs) + "</div>" + body.slice(sActs) + "</div>";
    var begin = document.getElementById("begin");
    var cont = document.getElementById("continue");
    var restart = document.getElementById("restart");
    if (begin) begin.onclick = function () { state = newLife(); view = "play"; save(); render(); };
    if (cont) cont.onclick = function () { state = existing; view = "play"; render(); };
    if (restart) restart.onclick = function () {
      if (!window.confirm("Start a new life? This will erase your current life.")) return;
      state = newLife(); view = "play"; save(); render();
    };
  }

  function summaryHtml(s) {
    var bits = [];
    bits.push("<p><strong>" + esc(s.name) + "</strong> lived " + s.age + " years, born in " + esc(s.country) + " on " + MONTHS[s.bday.month] + " " + s.bday.day + ".</p>");
    if (s.job) bits.push("<p>Work: " + esc((s.retired ? "retired " : "") + s.job.title) + ".</p>");
    if (s.partner) bits.push("<p>Loved: " + esc(s.partner.name) + (s.partner.married ? ", married" : "") + ".</p>");
    if (s.kids.length) bits.push("<p>Children: " + esc(s.kids.map(function (k) { return k.name; }).join(", ")) + ".</p>");
    if (s.pets.length) bits.push("<p>Animals: " + esc(s.pets.map(function (p) { return p.name + " the " + p.kind; }).join(", ")) + ".</p>");
    bits.push("<p>Money left: " + money(s.mon) + ". Happiness " + s.hap + ", health " + s.hth + ", smarts " + s.smt + ".</p>");
    if (s.death) bits.push('<p class="muted">' + esc(s.death.cause) + "</p>");
    if (s.highlights.length) {
      bits.push("<p><strong>A few squares from the quilt</strong></p><ul>" + s.highlights.slice(-6).map(function (h) {
        return "<li>Age " + h.age + " — " + esc(h.text) + "</li>";
      }).join("") + "</ul>");
    }
    return bits.join("");
  }

  function renderObit() {
    app.innerHTML = '<div class="obit"><div class="endscreen-scroll">' + patches() +
      "<h1>Quiltspan</h1><p class=\"byline\">by Lucas Games</p>" +
      '<p class="tag">The last patch is in place.</p>' +
      '<div class="summary stitch">' + summaryHtml(state) + "</div>" +
      '</div><div class="actions"><button class="btn gold" id="newlife">New Life</button></div></div>';
    document.getElementById("newlife").onclick = function () {
      if (!window.confirm("Start a new life? This will clear this life's summary.")) return;
      state = newLife();
      view = "play";
      lastFx = [];
      drawer = null;
      save();
      render();
    };
  }

  function statPatch(cls, label, val, n) {
    var bar = n == null ? "" : '<div class="bar"><span style="width:' + clamp(n, 0, 100) + '%"></span></div>';
    return '<div class="stat ' + cls + '"><div class="lbl">' + esc(label) + '</div><div class="val">' + esc(val) + "</div>" + bar + "</div>";
  }

  function renderPlay() {
    var s = state;
    var pending = s.pending;
    var e = pending ? eventById(pending.id) : null;
    var choices = "";
    if (pending && e && e.choices) {
      choices = '<div class="choices">' + e.choices.map(function (c, i) {
        return '<button class="choice" data-ch="' + i + '">' + esc(c.label) + "</button>";
      }).join("") + "</div>";
    }
    var yearBody = pending
      ? esc(pending.text)
      : "The year is yours. Spend a little of it, or let it turn.";

    var journal = s.log.map(function (en) {
      return '<div class="entry"><span class="yr">Age ' + en.age + "</span> " + esc(en.text) + "</div>";
    }).join("");

    app.innerHTML =
      '<div class="play">' +
        '<div class="top"><div><h1 class="wordmark">Quiltspan</h1><p class="byline">by Lucas Games</p></div><div class="top-id"><span class="top-name">' + esc(s.name) + '</span><div class="age-badge">Age ' + s.age + "</div></div></div>" +
        '<div class="wrap">' +
          '<section class="idcard stitch">' +
            '<div class="face" aria-hidden="true">' + face(s) + "</div>" +
            '<div class="idmeta"><h2>' + esc(s.name) + "</h2><p>" +
              esc(genderWord(s.gender, s.age < 18 ? "child" : "adult")) + " · " + esc(s.country) +
              " · Born " + MONTHS[s.bday.month] + " " + s.bday.day +
              "<br>" + esc(stageLabel(s)) +
            "</p></div></section>" +
          '<div class="stats">' +
            statPatch("hap", "Happiness", String(s.hap), s.hap) +
            statPatch("hth", "Health", String(s.hth), s.hth) +
            statPatch("smt", "Smarts", String(s.smt), s.smt) +
            statPatch("lks", "Looks", String(s.lks), s.lks) +
            statPatch("mon", "Money", money(s.mon), null) +
          "</div>" +
          '<section class="yearbox stitch"><h3>This year</h3><div class="body">' + yearBody + "</div>" +
            choices + fxRow(lastFx) +
            (pending ? "" : '<p class="muted toast-row">' + (s.yearActs >= ACTS_PER_YEAR ? "Activities for this year are used up." : (ACTS_PER_YEAR - s.yearActs) + " activit" + (ACTS_PER_YEAR - s.yearActs === 1 ? "y" : "ies") + " left this year.") + "</p>") +
          "</section>" +
          '<section class="journal stitch"><h3>The quilt</h3>' + journal + "</section>" +
        "</div>" +
        '<div class="dock">' +
          '<button class="btn sage" id="btn-act" ' + (pending || s.dead ? "disabled" : "") + ">Activities</button>" +
          '<button class="btn sage" id="btn-work" ' + (pending || s.dead ? "disabled" : "") + ">Work</button>" +
          '<button class="btn sage" id="btn-ppl" ' + (pending || s.dead ? "disabled" : "") + ">People</button>" +
          '<button class="btn rust agebtn" id="btn-age" ' + (pending || s.dead ? "disabled" : "") + ">Age +1</button>" +
        "</div>" +
      "</div>" + renderDrawer();

    if (pending) {
      Array.prototype.forEach.call(app.querySelectorAll("[data-ch]"), function (btn) {
        btn.onclick = function () { resolveChoice(+btn.getAttribute("data-ch")); };
      });
    }
    var ba = document.getElementById("btn-act");
    var bw = document.getElementById("btn-work");
    var bp = document.getElementById("btn-ppl");
    var bg = document.getElementById("btn-age");
    if (ba) ba.onclick = function () { drawer = "activities"; render(); };
    if (bw) bw.onclick = function () { drawer = "work"; render(); };
    if (bp) bp.onclick = function () { drawer = "people"; render(); };
    if (bg) bg.onclick = advanceYear;
    bindDrawer();
    if (pending) {
      var yb = document.querySelector(".yearbox");
      if (yb) yb.scrollIntoView({ block: "nearest" });
    }
  }

  function renderDrawer() {
    if (!drawer || !state) return "";
    var s = state;
    var inner = "";
    if (drawer === "activities") {
      inner = "<h3>Activities</h3><p class=\"sub\">You can do " + Math.max(0, ACTS_PER_YEAR - s.yearActs) + " more this year, then age forward.</p><div class=\"list-actions\">";
      ACTIVITIES.forEach(function (a) {
        var blocked = s.yearActs >= ACTS_PER_YEAR || s.age < a.min || !a.ok(s);
        inner += '<button class="act" data-act="' + a.id + '"' + (blocked ? " disabled" : "") + "><strong>" + esc(a.title) + "</strong><span>" + esc(a.detail) + (s.age < a.min ? " · from age " + a.min : "") + "</span></button>";
      });
      inner += "</div>";
    } else if (drawer === "work") {
      inner = "<h3>Work &amp; school</h3>";
      inner += "<p class=\"sub\">";
      if (s.school === "college") inner += "You are in college. ";
      else if (s.school === "trade") inner += "You are in trade training. ";
      else if (s.degree) inner += "You have a college degree. ";
      else if (s.trade) inner += "You finished trade training. ";
      if (s.retired) inner += "You are retired.";
      else if (s.job) inner += "Current job: " + esc(s.job.title) + " · " + money(s.job.salary) + " a year · " + s.job.years + " years in.";
      else inner += "You do not have a job right now.";
      inner += "</p>";
      inner += '<div class="list-actions">';
      if (s.job && !s.retired && s.age >= 18) {
        inner += '<button class="act" id="quit-job"><strong>Leave this job</strong><span>You will need new work later</span></button>';
      }
      if (s.job && !s.retired && s.age >= 64) {
        inner += '<button class="act" id="retire-now"><strong>Retire</strong><span>A quieter week, a smaller income</span></button>';
      }
      var jobs = JOBS.filter(function (j) { return canWork(j, s) && s.age >= 16 && s.school !== "college" && s.school !== "trade" && !s.retired; }).slice(0, 8);
      jobs.forEach(function (j, i) {
        inner += '<button class="act" data-job="' + i + '"><strong>Apply: ' + esc(j.title) + "</strong><span>" + money(j.salary) + " a year</span></button>";
      });
      if (!jobs.length && s.age >= 16 && !s.retired && s.school !== "college" && s.school !== "trade") {
        inner += "<p class=\"muted\">No openings fit your experience this year. Age forward and try again.</p>";
      }
      inner += "</div>";
    } else if (drawer === "people") {
      inner = "<h3>People</h3><p class=\"sub\">Family, partners, and the animals who stay.</p>";
      s.parents.forEach(function (p) {
        inner += '<div class="row"><div class="left"><strong>' + esc(p.name) + "</strong><span>Parent" + (p.alive ? " · age " + p.age : " · died at " + p.age) + "</span></div>" +
          (p.alive ? '<button class="btn ghost" data-time="parent" data-name="' + esc(p.name) + '">Spend time</button>' : "") + "</div>";
      });
      if (s.partner) {
        inner += '<div class="row"><div class="left"><strong>' + esc(s.partner.name) + "</strong><span>" +
          (s.partner.married ? "Spouse" : "Partner") + " · age " + s.partner.age + " · closeness " + s.partner.close +
          "</span></div><button class=\"btn ghost\" data-time=\"partner\" data-name=\"" + esc(s.partner.name) + "\">Spend time</button></div>";
        if (!s.partner.married && s.partner.years >= 1) {
          inner += '<div class="list-actions"><button class="act" id="marry"><strong>Propose a marriage</strong><span>Share a household on purpose</span></button>' +
            '<button class="act" id="breakup"><strong>End the relationship</strong><span>Go your own ways</span></button></div>';
        } else if (s.partner.married) {
          inner += '<div class="list-actions"><button class="act" id="breakup"><strong>Separate</strong><span>End the marriage</span></button></div>';
        }
      } else {
        inner += '<p class="muted">No partner right now. Some years, someone interesting sits down at the same table.</p>';
      }
      s.kids.forEach(function (k) {
        inner += '<div class="row"><div class="left"><strong>' + esc(k.name) + "</strong><span>Child · age " + k.age + "</span></div>" +
          '<button class="btn ghost" data-time="child" data-name="' + esc(k.name) + '">Spend time</button></div>';
      });
      s.pets.forEach(function (p) {
        inner += '<div class="row"><div class="left"><strong>' + p.emoji + " " + esc(p.name) + "</strong><span>" + esc(p.kind) + " · age " + p.age + "</span></div>" +
          '<button class="btn ghost" data-time="pet" data-name="' + esc(p.name) + '">Spend time</button></div>';
      });
    }
    inner += '<button class="btn ghost full close" id="close-drawer">Close</button>';
    return '<div class="shade" id="shade"><div class="drawer" role="dialog" aria-modal="true">' + inner + "</div></div>";
  }

  function bindDrawer() {
    var shade = document.getElementById("shade");
    if (!shade) return;
    var close = function () { drawer = null; render(); };
    document.getElementById("close-drawer").onclick = close;
    shade.addEventListener("click", function (ev) { if (ev.target === shade) close(); });
    Array.prototype.forEach.call(shade.querySelectorAll("[data-act]"), function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-act");
        var act = ACTIVITIES.filter(function (a) { return a.id === id; })[0];
        if (act) doActivity(act);
      };
    });
    var q = document.getElementById("quit-job");
    if (q) q.onclick = function () {
      if (state.job) {
        log(state, "I left my job as " + article(state.job.title) + state.job.title.toLowerCase() + ".");
        state.job = null;
        apply(state, { hap: -2 });
        save(); render();
      }
    };
    var r = document.getElementById("retire-now");
    if (r) r.onclick = function () {
      state.retired = true;
      log(state, "I retired.", true);
      apply(state, { hap: 8 });
      drawer = null;
      save(); render();
    };
    var jobBtns = shade.querySelectorAll("[data-job]");
    var jobs = JOBS.filter(function (j) { return canWork(j, state) && state.age >= 16 && state.school !== "college" && state.school !== "trade" && !state.retired; }).slice(0, 8);
    Array.prototype.forEach.call(jobBtns, function (btn) {
      btn.onclick = function () {
        var job = jobs[+btn.getAttribute("data-job")];
        if (!job) return;
        if (state.smt + rnd(30) > job.smarts + 8) {
          hire(state, job);
          lastFx = [{ label: "Happiness", n: 5 }];
        } else {
          log(state, "I applied to be " + article(job.title) + job.title.toLowerCase() + " and did not get it.");
          lastFx = apply(state, { hap: -2 });
        }
        save(); render();
      };
    });
    Array.prototype.forEach.call(shade.querySelectorAll("[data-time]"), function (btn) {
      btn.onclick = function () { spendTimeWith(btn.getAttribute("data-time"), btn.getAttribute("data-name")); };
    });
    var m = document.getElementById("marry");
    if (m) m.onclick = function () {
      if (!state.partner) return;
      state.partner.married = true;
      state.partner.close = clamp(state.partner.close + 10, 0, 100);
      lastFx = apply(state, { hap: 10, mon: -800 });
      log(state, "I married " + state.partner.name + ".", true);
      state.flags.married = true;
      save(); render();
    };
    var b = document.getElementById("breakup");
    if (b) b.onclick = function () {
      if (!state.partner) return;
      log(state, "My relationship with " + state.partner.name + " ended.", true);
      lastFx = apply(state, { hap: -10 });
      state.partner = null;
      save(); render();
    };
  }

  function render() {
    if (view === "boot") {
      renderSplash(load());
      return;
    }
    if (!state) { view = "boot"; renderSplash(null); return; }
    if (state.dead) { renderObit(); return; }
    renderPlay();
  }

  view = "boot";
  render();
})();
