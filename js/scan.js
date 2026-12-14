/* Pasma garment scan: the model runs in this browser tab, the photo never leaves the device.
   Weights: Prikol5ist/pasma (Apache-2.0), pico 256 int8 export. */
(function () {
  var MODEL = '/models/pasma_pico_256_int8.onnx';
  var LABELS = '/models/pasma_labels.json';
  /* One runtime, but we fetch its wasm ourselves: a phone dropping the 12 MB
     download mid-way used to surface as a bare "Failed to fetch" from inside
     the runtime. Fetching it here lets us retry, and fail with the real reason. */
  var ORT = '/models/ort/';
  var SIZE = 256;
  var ses = null, labels = null, loading = null;

  function loadOrt(base) {
    if (window.ort) return Promise.resolve();
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = base + 'ort.wasm.min.js';
      s.onload = function () {
        try {
          window.ort.env.wasm.wasmPaths = base;
          window.ort.env.wasm.numThreads = 1;
        } catch (e) {}
        res();
      };
      s.onerror = function () { rej(new Error('تعذر تحميل محرك التشغيل من ' + s.src)); };
      document.head.appendChild(s);
    });
  }

  async function fetchRetry(url, tries) {
    var last = null;
    for (var i = 0; i < (tries || 3); i++) {
      try {
        var r = await fetch(url, { cache: 'force-cache' });
        if (r.ok) return r;
        last = new Error(url + ' → HTTP ' + r.status);
      } catch (e) {
        last = new Error(url + ' → ' + (e && e.message ? e.message : e));
      }
      await new Promise(function (ok) { setTimeout(ok, 700 * (i + 1)); });
    }
    throw last;
  }

  function ensure() {
    if (ses) return Promise.resolve();
    if (!loading) {
      loading = (async function () {
        await loadOrt(ORT);
        var wasm = await fetchRetry(ORT + 'ort-wasm-simd-threaded.wasm', 3);
        var rest = await Promise.all([fetchRetry(MODEL, 2), fetchRetry(LABELS, 2)]);
        labels = await rest[1].json();
        try {
          window.ort.env.wasm.wasmBinary = new Uint8Array(await wasm.arrayBuffer());
        } catch (e) {}
        var buf = await rest[0].arrayBuffer();
        ses = await window.ort.InferenceSession.create(buf, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
      })();
      loading.catch(function () { loading = null; });
    }
    return loading;
  }

  function tensorFrom(img) {
    var c = document.createElement('canvas');
    c.width = SIZE; c.height = SIZE;
    var g = c.getContext('2d');
    g.fillStyle = 'rgb(128,128,128)';
    g.fillRect(0, 0, SIZE, SIZE);
    var sc = SIZE / Math.max(img.width, img.height);
    var w = Math.max(1, Math.round(img.width * sc));
    var h = Math.max(1, Math.round(img.height * sc));
    g.drawImage(img, Math.round((SIZE - w) / 2), Math.round((SIZE - h) / 2), w, h);
    var d = g.getImageData(0, 0, SIZE, SIZE).data;
    var plane = SIZE * SIZE;
    var out = new Float32Array(3 * plane);
    for (var i = 0, p = 0; i < d.length; i += 4, p++) {
      out[p] = d[i] / 255;
      out[p + plane] = d[i + 1] / 255;
      out[p + 2 * plane] = d[i + 2] / 255;
    }
    return new window.ort.Tensor('float32', out, [1, 3, SIZE, SIZE]);
  }

  async function classify(img) {
    await ensure();
    var t0 = (window.performance || Date).now();
    var out = await ses.run({ image: tensorFrom(img) });
    var p = out.prob_type.data;
    var idx = Array.prototype.map.call(p, function (v, i) { return [i, v]; });
    idx.sort(function (a, b) { return b[1] - a[1]; });
    var top = idx.slice(0, 3).map(function (x) {
      var key = labels.garment_types[x[0]];
      return {
        key: key,
        ar: (labels.ar && labels.ar[key]) || key,
        coarse: labels.type_to_coarse[key],
        score: x[1]
      };
    });
    return { top: top, ms: Math.round((window.performance || Date).now() - t0) };
  }

  window.Pasma = { classify: classify, ready: ensure };
})();
