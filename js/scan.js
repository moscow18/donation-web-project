/* Pasma garment scan: the model runs in this browser tab, the photo never leaves the device.
   Weights: Prikol5ist/pasma (Apache-2.0), pico 256 int8 export. */
(function () {
  var MODEL = '/models/pasma_pico_256_int8.onnx';
  var LABELS = '/models/pasma_labels.json';
  var ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.23.0/dist/';
  var SIZE = 256;
  var ses = null, labels = null, loading = null;

  function loadOrt() {
    if (window.ort) return Promise.resolve();
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = ORT + 'ort.min.js';
      s.onload = function () {
        try {
          window.ort.env.wasm.wasmPaths = ORT;
          window.ort.env.wasm.numThreads = 1;
        } catch (e) {}
        res();
      };
      s.onerror = function () { rej(new Error('تعذر تحميل محرك التشغيل')); };
      document.head.appendChild(s);
    });
  }

  function ensure() {
    if (ses) return Promise.resolve();
    if (!loading) {
      loading = (async function () {
        await loadOrt();
        var r = await Promise.all([fetch(MODEL), fetch(LABELS)]);
        if (!r[0].ok) throw new Error('تعذر تحميل موديل التعرف');
        labels = await r[1].json();
        var buf = await r[0].arrayBuffer();
        ses = await window.ort.InferenceSession.create(buf, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
      })();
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
