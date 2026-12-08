/* Kipsake night archive terminal. Plain JavaScript, no libraries.
   The answers are not in this file: only salted SHA-256 hashes of them, and the three replies are scrambled with a key made from the
   answers (so a reply only reads once its answer is known). That keeps a casual "view source" honest. It is NOT security: anyone
   determined can run the code or guess a three-digit number. The reward is a public page anyway. */
(function () {
  "use strict";

  var SALT = "kipsake-night-archive";
  var HASHES = ["94c516daf97e5a4f87d0dea203e90903d04231d2aa451479069e1a230ece9e3d","3e15cc7c63ba8de0af1041cdb25cd493586bcfcc011475fad05e60b95cd55d98","04809414ffdd8918d22ae201efaf95f194f40ce74d678bc5982e911fdbdcaa02"];
  var NEAR = ["49861d20c238c94e28301bac64c5dada23f1b3aff3d53dfb0c27e16831ad05a6","33248e7e6594406503a34eea9e1831bab81356c9d820e66937c623867ca91583","f75e3e21855fe25b1b1cd87a0ab163c88ed139d1dd595ef5a2f75cb6914bfda5"];
  var REPLIES = ["vi5k/eJOqqK4300mFRz66XPs8jd7VNPeyQbZNhs/U2PDThLs+1PZSmgc8ULOJgzuFhO0NfxtdpUQ5dzaBE5/BxqJgsdRpubyKWey7KTHcwPOEuQ9NouWaXPcsxNGvj+AuvSQDl+LbkwrcNCeGZRqI/BGFxppDUYgl9vvVGo3POfTOCF/ZkSojSpo2+vrGi6DbJhvrqvhF2CGZKaOKrQ7iEbSmcQQaIbxczYp1uZnS/fzqYYrmAay189XHQ6NN6B2uwmq4VQFOQ1cF8Ffu2GBXuIKifU2nQqo45KUtp/qy1q+SRnGltfyQLVHpOC103Ot/gXGVCNQA67ptZjPZTwGG5puqFvCkeRDWY/k38+4iKfzUruWxGO9W5Sw6ntYO8vsdyaBJXKnfFxfjGlhXm60j1yJJt+oy9CAEMKp6w==","UTLTz8Khp/xAOqOItDYcCtoAhFrT8zinCvztgJERC51q0TOKmSCUi1KQBM86uqakstML1LhZmNtDtG09kyS9W7M5WH28beAgVnoVODO6NlfOjogv6JxduQtrkvWcTsdpXgXeh9dcytutnVHhNLDtRp+AvRKUxL6ipJFCVchoFDO6/XS7GwLvmZ89yc44i9IPjv68VjnpD8SuLO3Pq28eHCksqmz2igX0CRs1D5tbioj52JyMIqhTUVQdPtuaEei23B9snuwGYVMVN1XHCN4DfjK/SASzeu82yA3NthggP1/0FCbd3WPemEVkZ4l8UYhcO6lGs7oOJ+85SkhWIngyNu/sPwIyvQA/YGdo0tI3olJ3lwYdW1E0dmHR70miQqOWVL4pLAzcpGqPB3bgL60LOSRkbOwbCZHtJ8hgbNY4WBBOnfyYPLuMvtSmb6ET3T6i7d9c4EBwCDjXPhOqbBXz8BA0FwpKFGhhOa+S0Tj1wn10XNNIjE4G1Y+ZA26WSKycIW1ruIXetWZ21tCDTW9UnmZIoGXqQrI06sYGPPTu8rYPMHgfhfFfZJw7e/8c8RC+gFeuOWErFSu77HDA9cTAc9p7ua4Wbix+zaeVfyyRyOn8V49xV97igzLperhYbYaGVhkpbiv9YTqrPKhrWjZ9NnPV3wEwNJlHnf6ooEKbnrdODFDxMKx5ryErOB9AfokWnxYejzJZYAazMw3t94ryBgxwzJOekrdnb5m2twV6MXlQiqE=","b5QoTi4rTskBrRdh8wYo1RGin3KKLZ6sHJkdgQI6GjhpLj7LFHLZS5mGPgVVWs8v/9wyijY7dtMv58Xp4V/PAa6QF8/6GxAr3rVh19k1QKtbBJHDPmF6PbirMtPV5NOku+GbgBPBm6qX3XsAsCVhp8/GVyAK2H+Pz4/ZSGaIJo/2j6bGjZmcXd6cF5XH1fznfGDR6lEI2NecvdhbLBY1/X3/xj4xza9cxH7kC3IeHjqIF9yiq6UpHVNZ2JoSHhbXtyMY0+feqiDCFpDO3hfYJQQMaf/bPpFmz5Atc+uZDvnWWw5kcakMFoFSw/OfrfaeqAnjCaxzk4qU"];
  var TEXT = {"boot":"KIPSAKE · FLOOR SECURITY · NIGHT ARCHIVE\nTerminal 03. The Dreamers are asleep; please keep your voice down.\nSomeone left this terminal logged in.\nOPEN QUERY: station 12, window-pod door, 03:12, OPENED. Who opened it?\nType HELP to begin.","help":"COMMANDS\n  open <number>   open a file\n  log <number>    read a station's night log\n  play <word>     play a track\n  hint            ask the night desk for a nudge\n  clues           show the notices as plain text\n  clear           clear the screen\n  restart         start again from the beginning","usage":{"open":"Usage: open <number>. File numbers are printed on notices.","log":"Usage: log <number>.","play":"Usage: play <word>."},"early":{"log":"NO FILE OPEN. Open a file first.","play":"NO SPEAKER ARMED. Read a station's night log first."},"wrong":{"open":"NO SUCH FILE. Numbers are printed on notices. Check the notices.","log":"STATION {n}: nobody is assigned there.","play":"TRACK NOT FOUND. The speaker wants a name from the log, not a request."},"near":{"play":"CLOSE. Which light? Name the place it stands."},"unknown":"kipsake: command not found: {c}. Type HELP.","hints":[["NIGHT DESK: Files open by number. Which notices mention one?","NIGHT DESK: Look for the words \"Procedure Revision\". A number follows them.","NIGHT DESK: The first notice says it, and the weekly report repeats it. Type open, a space, then that number."],["NIGHT DESK: The file named a station.","NIGHT DESK: Read the line that starts \"Trial station\". Use that number.","NIGHT DESK: Type log, a space, then the station number."],["NIGHT DESK: The night log says what the sleeper asked about. It stands by the sea.","NIGHT DESK: It is a building, one word. The Hush Room note and the weekly report both mention it.","NIGHT DESK: Type play, a space, then that one word."],"NIGHT DESK: Nothing left to hint. Go and listen."]};

  // ---- SHA-256 (so it works on plain http and in sandboxed frames, where crypto.subtle may be missing) ----
  var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  function utf8(s) { return new TextEncoder().encode(s); }
  function sha256(bytes) {
    var h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var n = bytes.length, total = ((n + 9 + 63) >> 6) << 6, m = new Uint8Array(total), i, j;
    m.set(bytes); m[n] = 0x80;
    var bits = n * 8; m[total - 4] = bits >>> 24; m[total - 3] = bits >>> 16; m[total - 2] = bits >>> 8; m[total - 1] = bits;
    var w = new Array(64);
    for (var off = 0; off < total; off += 64) {
      for (i = 0; i < 16; i++) w[i] = (m[off + 4*i] << 24) | (m[off + 4*i + 1] << 16) | (m[off + 4*i + 2] << 8) | m[off + 4*i + 3];
      for (i = 16; i < 64; i++) {
        var a0 = w[i-15], a1 = w[i-2];
        var s0 = ((a0 >>> 7) | (a0 << 25)) ^ ((a0 >>> 18) | (a0 << 14)) ^ (a0 >>> 3);
        var s1 = ((a1 >>> 17) | (a1 << 15)) ^ ((a1 >>> 19) | (a1 << 13)) ^ (a1 >>> 10);
        w[i] = (w[i-16] + s0 + w[i-7] + s1) | 0;
      }
      var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
      for (i = 0; i < 64; i++) {
        var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        var t1 = (hh + S1 + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        var t2 = (S0 + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
      h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
    }
    var out = new Uint8Array(32);
    for (j = 0; j < 8; j++) { out[4*j] = h[j] >>> 24; out[4*j+1] = h[j] >>> 16; out[4*j+2] = h[j] >>> 8; out[4*j+3] = h[j]; }
    return out;
  }
  function hex(bytes) { var s = ""; for (var i = 0; i < bytes.length; i++) s += (bytes[i] < 16 ? "0" : "") + bytes[i].toString(16); return s; }
  function hash(s) { return hex(sha256(utf8(s))); }

  // Unscramble a reply: XOR with a keystream of SHA-256(key|0), SHA-256(key|1), ...
  function reveal(b64, key) {
    var bin = atob(b64), out = new Uint8Array(bin.length), block = null;
    for (var i = 0; i < bin.length; i++) {
      if (i % 32 === 0) block = sha256(utf8(key + "|" + (i / 32)));
      out[i] = bin.charCodeAt(i) ^ block[i % 32];
    }
    return new TextDecoder().decode(out);
  }

  // ---- what the player may type ----
  function digits(arg) { return (arg.match(/\d+/) || [""])[0]; }
  function word(arg) {
    var w = arg.toLowerCase().replace(/[^a-z]/g, "");
    if (w.indexOf("the") === 0 && w.length > 3) w = w.slice(3);
    if (w.length > 5 && w.slice(-5) === "light") w = w.slice(0, -5);
    return w;
  }
  var NORMAL = [digits, digits, word];

  var out = document.getElementById("out"), form = document.getElementById("form"), input = document.getElementById("cmd");
  var stage = 0, keys = [], replies = [], hintAt = [0, 0, 0], history = [], hpos = 0;

  function line(text, cls) {
    var p = document.createElement("p");
    if (cls) p.className = cls;
    p.textContent = text;
    out.appendChild(p);
    return p;
  }
  function block(text, cls) {
    text.split("\n").forEach(function (t) {
      if (t.indexOf("LINK: ") === 0) {
        var url = t.slice(6), p = document.createElement("p");
        if (/^https:\/\//.test(url)) {
          var a = document.createElement("a");
          a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = url;
          p.className = "win"; p.appendChild(document.createTextNode("OPEN THE SPEAKER: ")); p.appendChild(a); out.appendChild(p);
        }
      } else line(t, cls);
    });
  }
  function end() { out.scrollTop = out.scrollHeight; }

  function matches(argIndex, arg) {   // is this the right answer for that step (used to show a finished step again)
    var v = NORMAL[argIndex](arg);
    return !!v && hash(SALT + "|" + argIndex + "|" + v) === HASHES[argIndex];
  }
  function advance(argIndex, arg) {
    if (!matches(argIndex, arg)) return false;
    var v = NORMAL[argIndex](arg);
    keys[argIndex] = (argIndex ? keys[argIndex - 1] + "|" : SALT + "|") + v;
    replies[argIndex] = reveal(REPLIES[argIndex], hash(keys[argIndex]));
    stage = argIndex + 1;
    return true;
  }

  var COMMANDS = {
    help: function () { block(TEXT.help); },
    clear: function () { out.textContent = ""; },
    clues: function () {
      var found = document.querySelectorAll("#clues article");
      line("NOTICES, AS TEXT", "dim");
      Array.prototype.forEach.call(found, function (a, i) { line("[" + (i + 1) + "] " + Array.prototype.map.call(a.children, function (c) { return c.textContent; }).join("\n"), "dim"); });
    },
    hint: function () {
      var s = Math.min(stage, 3);
      if (s === 3) { line(TEXT.hints[3], "desk"); return; }
      line(TEXT.hints[s][Math.min(hintAt[s], 2)], "desk");
      hintAt[s]++;
    },
    open: function (arg) {
      if (!digits(arg)) { line(TEXT.usage.open, "err"); return; }
      if (stage >= 1 ? matches(0, arg) : advance(0, arg)) { block(replies[0]); return; }
      line(TEXT.wrong.open, "err");
    },
    log: function (arg) {
      if (stage < 1) { line(TEXT.early.log, "err"); return; }
      if (!digits(arg)) { line(TEXT.usage.log, "err"); return; }
      if (stage >= 2 ? matches(1, arg) : advance(1, arg)) { block(replies[1]); return; }
      line(TEXT.wrong.log.replace("{n}", digits(arg)), "err");
    },
    play: function (arg) {
      if (stage < 2) { line(TEXT.early.play, "err"); return; }
      if (!word(arg)) { line(TEXT.usage.play, "err"); return; }
      if (stage >= 3 ? matches(2, arg) : advance(2, arg)) { block(replies[2], "win"); return; }
      var near = NEAR.indexOf(hash(SALT + "|near|" + word(arg))) >= 0;
      line(near ? TEXT.near.play : TEXT.wrong.play, "err");
    }
  };

  // restart / reset: back to a fresh first load without reloading the page. Plain code, not hashed. Prints only the boot banner.
  function restart() {
    stage = 0; keys = []; replies = []; hintAt = [0, 0, 0]; history = []; hpos = 0;
    out.textContent = "";
    input.disabled = false; input.value = "";
    block(TEXT.boot, "dim");
    out.scrollTop = 0;
    input.focus();
  }

  function run(text) {
    var raw = text.replace(/\s+/g, " ").trim();
    if (!raw) return;
    if (/^(restart|reset)$/i.test(raw)) { restart(); return; }
    line("kipsake> " + raw, "echo");
    history.push(raw); hpos = history.length;
    var cut = raw.indexOf(" "), name = (cut < 0 ? raw : raw.slice(0, cut)).toLowerCase(), arg = cut < 0 ? "" : raw.slice(cut + 1);
    if (Object.prototype.hasOwnProperty.call(COMMANDS, name)) COMMANDS[name](arg);
    else line(TEXT.unknown.replace("{c}", name.slice(0, 20)), "err");
    end();
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); var t = input.value; input.value = ""; run(t); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp" && history.length) { e.preventDefault(); hpos = Math.max(0, hpos - 1); input.value = history[hpos]; }
    else if (e.key === "ArrowDown" && history.length) { e.preventDefault(); hpos = Math.min(history.length, hpos + 1); input.value = history[hpos] || ""; }
    else if (e.key === "Escape") { input.value = ""; }
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-cmd]"), function (b) {
    b.addEventListener("click", function () { run(b.getAttribute("data-cmd")); });
  });

  block(TEXT.boot, "dim");
})();
