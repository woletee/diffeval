(() => {
  const BASE_PRESETS = {
    t2i: [
      { id: "openai-gpt-image-2-6-flare", label: "GPT Image 2.6 Flare", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-2.6-flare", env: ["OPENAI_API_KEY"], cost: 0.03 },
      { id: "openai-gpt-image-2-6-sunburst", label: "GPT Image 2.6 Sunburst", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-2.6-sunburst", env: ["OPENAI_API_KEY"], cost: 0.045 },
      { id: "openai-gpt-image-2-5-flare", label: "GPT Image 2.5 Flare", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-2.5-flare", env: ["OPENAI_API_KEY"], cost: 0.03 },
      { id: "openai-gpt-image-2-5-sunburst", label: "GPT Image 2.5 Sunburst", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-2.5-sunburst", env: ["OPENAI_API_KEY"], cost: 0.045 },
      { id: "openai-gpt-image-2", label: "GPT Image 2", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-2", env: ["OPENAI_API_KEY"], cost: 0.04 },
      { id: "google-nano-banana-3", label: "Nano Banana 3", provider: "Google", backend: "google", pipeline: "gemini-nano-banana-3", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.045 },
      { id: "google-gemini-3-1-image", label: "Gemini 3.1 Flash Image", provider: "Google", backend: "google", pipeline: "gemini-3.1-flash-image", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.025 },
      { id: "google-nano-banana-2-1", label: "Nano Banana 2.1", provider: "Google", backend: "google", pipeline: "gemini-nano-banana-2.1", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.035 },
      { id: "google-gemini-3-pro-image", label: "Gemini 3 Pro Image", provider: "Google", backend: "google", pipeline: "gemini-3-pro-image", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.05 },
      { id: "google-gemini-2-5-image", label: "Gemini 2.5 Flash Image", provider: "Google", backend: "google", pipeline: "gemini-2.5-flash-image", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.039 },
      { id: "bfl-flux-2-klein-4b", label: "FLUX.2 Klein 4B (Fast)", provider: "BFL", backend: "bfl", pipeline: "flux-2-klein-4b", env: ["BFL_API_KEY"], cost: 0.01 },
      { id: "bfl-flux-2-pro", label: "FLUX.2 Pro", provider: "BFL", backend: "bfl", pipeline: "flux-2-pro", env: ["BFL_API_KEY"], cost: 0.04 },
      { id: "bfl-flux-2-max", label: "FLUX.2 Max", provider: "BFL", backend: "bfl", pipeline: "flux-2-max", env: ["BFL_API_KEY"], cost: 0.06 },
      { id: "bfl-flux-2-klein", label: "FLUX.2 Klein 9B", provider: "BFL", backend: "bfl", pipeline: "flux-2-klein-9b", env: ["BFL_API_KEY"], cost: 0.015 },
      { id: "ideogram-v3", label: "Ideogram v3", provider: "Ideogram", backend: "ideogram", pipeline: "V_3", env: ["IDEOGRAM_API_KEY"], cost: 0.06 },
      { id: "recraft-v3", label: "Recraft v3", provider: "Recraft", backend: "recraft", pipeline: "recraftv3", env: ["RECRAFT_API_KEY"], cost: 0.04 },
      { id: "fal-flux-schnell", label: "fal FLUX Schnell (~1s)", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/flux/schnell", env: ["FAL_KEY"], cost: 0.003 },
      { id: "fal-flux-pro", label: "fal FLUX Pro", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/flux-pro/v1.1", env: ["FAL_KEY"], cost: 0.04 },
      { id: "replicate-flux-pro", label: "Replicate FLUX", provider: "Replicate", backend: "replicate", pipeline: "black-forest-labs/flux-1.1-pro", env: ["REPLICATE_API_TOKEN"], cost: 0.04 },
      { id: "demo-a", label: "Local Preview A", provider: "Demo", backend: "demo", pipeline: "swiss-a", env: [], cost: 0 },
      { id: "demo-b", label: "Local Preview B", provider: "Demo", backend: "demo", pipeline: "swiss-b", env: [], cost: 0 },
    ],
    edit: [
      { id: "openai-gpt-2-6-edit", label: "GPT Image 2.6 Sunburst", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-2.6-sunburst", env: ["OPENAI_API_KEY"], cost: 0.045 },
      { id: "openai-gpt-2-6-flare-edit", label: "GPT Image 2.6 Flare", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-2.6-flare", env: ["OPENAI_API_KEY"], cost: 0.03 },
      { id: "google-nano-banana-3-edit", label: "Nano Banana 3 Edit", provider: "Google", backend: "google", pipeline: "gemini-nano-banana-3", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.045 },
      { id: "google-nano-banana-2-1-edit", label: "Nano Banana 2.1 Edit", provider: "Google", backend: "google", pipeline: "gemini-nano-banana-2.1", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.035 },
      { id: "bfl-flux-2-pro-edit", label: "FLUX.2 Pro Edit", provider: "BFL", backend: "bfl", pipeline: "flux-2-pro", env: ["BFL_API_KEY"], cost: 0.04 },
      { id: "bfl-flux-2-max-edit", label: "FLUX.2 Max Edit", provider: "BFL", backend: "bfl", pipeline: "flux-2-max", env: ["BFL_API_KEY"], cost: 0.06 },
      { id: "bfl-kontext-pro", label: "FLUX Kontext Pro", provider: "BFL", backend: "bfl", pipeline: "flux-kontext-pro", env: ["BFL_API_KEY"], cost: 0.04 },
      { id: "fal-kontext", label: "fal Kontext", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/flux-pro/kontext", env: ["FAL_KEY"], cost: 0.04 },
      { id: "fal-qwen-edit", label: "Qwen-Image-Edit", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/qwen-image-edit", env: ["FAL_KEY"], cost: 0.03 },
      { id: "replicate-kontext", label: "Replicate Kontext", provider: "Replicate", backend: "replicate", pipeline: "black-forest-labs/flux-kontext-pro", env: ["REPLICATE_API_TOKEN"], cost: 0.04 },
      { id: "demo-edit-a", label: "Edit Preview A", provider: "Demo", backend: "demo", pipeline: "edit-warm", env: [], cost: 0 },
      { id: "demo-edit-b", label: "Edit Preview B", provider: "Demo", backend: "demo", pipeline: "edit-mono", env: [], cost: 0 },
    ],
    video: [
      { id: "google-veo-3-1", label: "Google Veo 3.1", provider: "Google", backend: "google", pipeline: "veo-3.1-generate-001", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.4 },
      { id: "google-omni-1-2", label: "Gemini Omni 1.2 Flash", provider: "Google", backend: "google", pipeline: "gemini-omni-1.2-flash", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.3 },
      { id: "fal-kling-21", label: "Kling v2.1 Master", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/kling-video/v2.1/master/text-to-video", env: ["FAL_KEY"], cost: 0.35 },
      { id: "fal-wan-21", label: "Wan 2.1 T2V", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/wan/v2.1/1.3b/text-to-video", env: ["FAL_KEY"], cost: 0.2 },
      { id: "fal-ltx-video", label: "LTX-Video", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/ltx-video", env: ["FAL_KEY"], cost: 0.12 },
      { id: "replicate-ltx", label: "Replicate LTX", provider: "Replicate", backend: "replicate", pipeline: "lightricks/ltx-video", env: ["REPLICATE_API_TOKEN"], cost: 0.15 },
      { id: "demo-vid-a", label: "Video Preview A", provider: "Demo", backend: "demo", pipeline: "vid-orbit", env: [], cost: 0 },
      { id: "demo-vid-b", label: "Video Preview B", provider: "Demo", backend: "demo", pipeline: "vid-grid", env: [], cost: 0 },
    ],
  };
  const PRESETS = { t2i: [...BASE_PRESETS.t2i], edit: [...BASE_PRESETS.edit], video: [...BASE_PRESETS.video] };

  const SUITES = [
    { name: "typography", mode: "t2i", prompts: [
      { id: "swiss_poster", prompt: "Minimalist Swiss typographic exhibition poster reading 'DIFFEVAL 2026' in bold black grotesk on warm archival paper" },
      { id: "neon_ramen", prompt: "Rainy Tokyo alleyway at night with a neon sign clearly reading 'OPEN 24H RAMEN' above a wooden doorway, 35mm film" },
    ]},
    { name: "ecommerce", mode: "t2i", prompts: [
      { id: "running_shoe", prompt: "Commercial studio product photo of a matte obsidian knit running shoe on wet dark basalt stone, 85mm directional rim light" },
      { id: "glass_perfume", prompt: "Luxury minimalist amber glass perfume bottle with brushed brass cap on travertine marble, natural caustic refraction" },
    ]},
    { name: "ui_design", mode: "t2i", prompts: [
      { id: "app_icon", prompt: "Tactile macOS squircle app icon of a minimalist obsidian and brushed titanium camera lens on pure dark studio backdrop" },
      { id: "isometric_cloud", prompt: "Clean isometric 3D technical illustration of a modular compute cluster on matte dark slate, crisp architectural lighting" },
    ]},
    { name: "brand_logos", mode: "t2i", prompts: [
      { id: "monogram", prompt: "Minimalist monochrome geometric monogram logo combining D and E inside a rounded square, crisp black vector on white" },
      { id: "wordmark", prompt: "Minimalist wordmark logo reading 'ORBITAL' in wide-tracked geometric sans-serif typography, black on pure white" },
    ]},
    { name: "photorealism", mode: "t2i", prompts: [
      { id: "potter_hands", prompt: "Close-up natural-light documentary photo of an artisan potter's clay-covered hands shaping a stoneware bowl on a wheel, 50mm" },
      { id: "brutalist_water", prompt: "Architectural photo of a serene brutalist concrete pavilion reflected in a still infinity pool surrounded by misty pines" },
    ]},
    { name: "studio_edits", mode: "edit", prompts: [
      { id: "golden_hour", prompt: "Transform lighting into warm golden-hour sunset with long crisp shadows while preserving exact subject geometry" },
      { id: "marble_plinth", prompt: "Place the subject on a travertine marble plinth in a minimalist architectural daylight studio" },
    ]},
    { name: "video_physics", mode: "video", prompts: [
      { id: "espresso_pour", prompt: "Slow-motion macro shot of hot espresso pouring smoothly into a clear glass cup with swirling crema ripples, 24fps" },
      { id: "ocean_cliff", prompt: "Sweeping aerial drone shot gliding over dark volcanic sea cliffs as white ocean waves crash below at dawn" },
    ]},
  ];

  const KEY_FIELDS = [
    "OPENAI_API_KEY", "GEMINI_API_KEY", "BFL_API_KEY", "IDEOGRAM_API_KEY",
    "RECRAFT_API_KEY", "FAL_KEY", "REPLICATE_API_TOKEN", "ANTHROPIC_API_KEY",
    "DIFFEVAL_JUDGE_PROVIDER", "DIFFEVAL_JUDGE_MODEL",
  ];
  const LS_KEYS = "diffeval_studio_keys_v1";
  const LS_SESSIONS = "diffeval_studio_sessions_v1";

  const S = {
    mode: "t2i",
    speed: "fast",
    stage: "stream",
    keys: JSON.parse(localStorage.getItem(LS_KEYS) || "{}"),
    sessions: JSON.parse(localStorage.getItem(LS_SESSIONS) || "[]"),
    sharedSession: null,
    selectedTargets: [],
    liveModels: [],
    editSourceDataUrl: null,
    activeSessionId: null,
    selectedOutput: null, // { modelId, promptId, seed }
    arenaPair: null,
    vidPlaying: false,
    vidSpeed: 1,
    diffMode: "swipe",
    diffPos: 50,
    diffGain: 4,
    diffBlink: false,
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function saveSessions() {
    try { localStorage.setItem(LS_SESSIONS, JSON.stringify(S.sessions.slice(0, 10))); }
    catch { try { localStorage.setItem(LS_SESSIONS, JSON.stringify(S.sessions.slice(0, 3))); } catch {} }
  }
  function toast(msg) {
    const el = $("toast"); el.textContent = msg; el.classList.remove("hidden");
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.add("hidden"), 2500);
  }
  function activeSession() {
    if (S.sharedSession && S.activeSessionId === S.sharedSession.id) return S.sharedSession;
    return S.sessions.find((x) => x.id === S.activeSessionId) || null;
  }
  function keyForEnv(envList) { for (const k of envList || []) if (S.keys[k]?.trim()) return S.keys[k].trim(); return ""; }
  function envForBackend(b) { return { openai: ["OPENAI_API_KEY"], google: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], bfl: ["BFL_API_KEY"], ideogram: ["IDEOGRAM_API_KEY"], recraft: ["RECRAFT_API_KEY"], fal: ["FAL_KEY"], replicate: ["REPLICATE_API_TOKEN"] }[b] || []; }
  function keyState(envList) { if (!envList || !envList.length) return "ok"; return keyForEnv(envList) ? "ok" : "off"; }

  function updateKeyIndicator() {
    const count = KEY_FIELDS.filter((k) => (k.endsWith("_KEY") || k.endsWith("_TOKEN")) && S.keys[k]?.trim()).length;
    $("keys-count").textContent = String(count);
    $("keys-dot").className = `sdot ${count > 0 ? "ok" : "off"}`;
  }

  function pickDefaultTargets(mode) {
    const list = PRESETS[mode] || [];
    const ready = list.filter((p) => p.env.length && keyForEnv(p.env));
    if (!ready.length) return list.filter((p) => p.backend === "demo").map((p) => ({ ...p, config: { pipeline: p.pipeline } }));
    const picked = [];
    const seenBackend = new Set();
    for (const p of ready) {
      if (!seenBackend.has(p.backend)) {
        seenBackend.add(p.backend);
        picked.push({ ...p, config: { pipeline: p.pipeline } });
        if (picked.length >= 3) break;
      }
    }
    return picked;
  }

  function rebuildPresets() {
    for (const mode of ["t2i", "edit", "video"]) {
      const live = (S.liveModels || []).filter((m) => (m.modes || [m.mode]).includes(mode));
      const seen = new Set(live.map((m) => `${m.backend}|${m.pipeline}`));
      PRESETS[mode] = [...live, ...BASE_PRESETS[mode].filter((p) => !seen.has(`${p.backend}|${p.pipeline}`))];
    }
  }

  async function discoverLiveModels(autoSelect = false, notify = false) {
    const openai_key = keyForEnv(["OPENAI_API_KEY"]);
    const google_key = keyForEnv(["GEMINI_API_KEY", "GOOGLE_API_KEY"]);
    if (!openai_key && !google_key) {
      if (notify) toast("Add an OpenAI or Gemini API key first");
      return [];
    }
    try {
      const r = await fetch("/api/models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ openai_key, google_key }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || `HTTP ${r.status}`);
      S.liveModels = Array.isArray(data.models) ? data.models : [];
      rebuildPresets();
      const liveByBackend = {};
      for (const m of PRESETS[S.mode] || []) {
        if (String(m.id).startsWith("live-")) (liveByBackend[m.backend] ||= []).push(m);
      }
      if (autoSelect) {
        const hasStale = S.selectedTargets.some((t) => liveByBackend[t.backend]?.length && !liveByBackend[t.backend].some((lm) => lm.pipeline === t.pipeline));
        const onlyDemo = S.selectedTargets.length === 0 || S.selectedTargets.every((t) => t.backend === "demo");
        if (hasStale || onlyDemo) S.selectedTargets = pickDefaultTargets(S.mode);
      }
      renderModelTrigger(); renderPopoverList(); updateCost();
      if (notify) {
        if (S.liveModels.length) toast(`Synced ${S.liveModels.length} live models from your API keys`);
        else if (data.warnings?.length) toast(data.warnings[0]);
        else toast("No live image/video models reported for these keys");
      }
      return S.liveModels;
    } catch (err) {
      if (notify) toast(`Model sync failed: ${err.message || err}`);
      return [];
    }
  }

  function makeSampleSourceImage() {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#121215"; ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = "#1a1a1e"; ctx.fillRect(0, 344, 512, 168);
    ctx.strokeStyle = "#27272a"; ctx.beginPath(); ctx.moveTo(0, 344); ctx.lineTo(512, 344); ctx.stroke();
    const g = ctx.createLinearGradient(176, 140, 336, 360);
    g.addColorStop(0, "#e4e4e7"); g.addColorStop(1, "#71717a");
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(176, 146, 160, 212, 18); ctx.fill();
    ctx.strokeStyle = "#a1a1aa"; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(338, 252, 36, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    return c.toDataURL("image/png");
  }
  function setEditSource(url) { S.editSourceDataUrl = url; $("edit-source-img").src = url; }

  function setStage(name) {
    S.stage = name;
    document.querySelectorAll(".stage").forEach((s) => s.classList.toggle("active", s.id === `stage-${name}`));
    $("stage-tabs").querySelectorAll("[data-stage]").forEach((b) => b.classList.toggle("active", b.dataset.stage === name));
    if (name === "diff") renderDiffView();
    if (name === "arena") loadArenaNext();
    if (name === "card") renderCardStudio();
  }

  function setMode(mode) {
    S.mode = mode;
    $("mode-switch").querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
    $("edit-bar").classList.toggle("hidden", mode !== "edit");
    $("thread-mode-tag").textContent = mode === "t2i" ? "image" : mode;
    $("run-rubric").value = mode === "video" ? "prompt_adherence, motion_physics, visual_consistency" : mode === "edit" ? "edit_accuracy, identity_preservation, visual_quality" : "prompt_adherence, text_rendering, style_brand";
    if (mode === "edit" && !S.editSourceDataUrl) setEditSource(makeSampleSourceImage());
    S.selectedTargets = pickDefaultTargets(mode);
    renderModelTrigger();
    renderPopoverList();
    updateCost();
  }

  function renderModelTrigger() {
    const n = S.selectedTargets.length;
    $("model-trigger-label").textContent = n === 0 ? "Select models" : n <= 2 ? S.selectedTargets.map((t) => t.label).join(", ") : `${S.selectedTargets[0].label} +${n - 1}`;
  }

  function renderPopoverList() {
    const q = ($("model-search").value || "").trim().toLowerCase();
    const sel = new Set(S.selectedTargets.map((t) => t.id));
    const items = (PRESETS[S.mode] || []).filter((p) => !q || `${p.label} ${p.provider} ${p.pipeline}`.toLowerCase().includes(q));
    $("popover-list").innerHTML = items.map((p) => `
      <div class="pop-row ${sel.has(p.id) ? "selected" : ""}" data-pid="${esc(p.id)}">
        <div class="pop-row-left">
          <span class="sdot ${keyState(p.env)}"></span>
          <span>${esc(p.label)}</span>
          <span class="mono-sub">${esc(p.provider)}</span>
        </div>
        <span class="mono-sub">${p.cost > 0 ? `$${p.cost.toFixed(2)}` : "demo"}</span>
      </div>`).join("");
    $("popover-list").querySelectorAll("[data-pid]").forEach((row) => {
      row.onclick = () => {
        const id = row.dataset.pid;
        const idx = S.selectedTargets.findIndex((t) => t.id === id);
        if (idx >= 0) S.selectedTargets.splice(idx, 1);
        else { const p = (PRESETS[S.mode] || []).find((x) => x.id === id); if (p) S.selectedTargets.push({ ...p, config: { pipeline: p.pipeline } }); }
        renderModelTrigger(); renderPopoverList(); updateCost();
      };
    });
  }

  function parsePrompts() {
    return $("prompt-input").value.split("\n").map((l) => l.trim()).filter(Boolean).map((line, i) => {
      const bar = line.indexOf("|");
      return bar > 0 && bar < 34 ? { id: line.slice(0, bar).trim(), prompt: line.slice(bar + 1).trim() } : { id: `p${i + 1}`, prompt: line };
    });
  }
  function parseSeeds() {
    const s = $("run-seeds").value.split(",").map((x) => parseInt(x.trim(), 10)).filter((n) => !Number.isNaN(n));
    return s.length ? s : [0];
  }
  function updateCost() {
    const np = Math.max(1, parsePrompts().length), ns = parseSeeds().length;
    const cost = S.selectedTargets.reduce((sum, t) => sum + (Number(t.cost) || 0) * np * ns, 0);
    $("est-readout").textContent = `${S.selectedTargets.length}× · $${cost.toFixed(3)}`;
  }

  // ---- CLEAN EDITORIAL PREVIEWS WHEN TESTING WITHOUT API KEYS ----
  function renderPreviewImage(prompt, seed, variant) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    const dark = variant.endsWith("b");
    ctx.fillStyle = dark ? "#141416" : "#f2f0ea"; ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)"; ctx.lineWidth = 1;
    for (let i = 64; i < 512; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    }
    if (dark) {
      const g = ctx.createRadialGradient(220, 200, 12, 256, 256, 170);
      g.addColorStop(0, "#fafafa"); g.addColorStop(0.55, "#52525b"); g.addColorStop(1, "#18181b");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(256, 240, 118, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#111113"; ctx.fillRect(72, 92, 186, 240);
      ctx.fillStyle = "#d9381e"; ctx.beginPath(); ctx.arc(334, 210, 74, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#111113"; ctx.fillRect(72, 356, 368, 4);
    }
    ctx.fillStyle = dark ? "#71717a" : "#52525b"; ctx.font = "500 10.5px 'Geist Mono', monospace";
    ctx.fillText("demo", 458, 492);
    return c.toDataURL("image/jpeg", 0.9);
  }

  async function renderPreviewEdit(src, variant) {
    const im = await new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = src; });
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    ctx.filter = variant === "edit-warm" ? "contrast(1.08) sepia(0.24) brightness(1.03)" : "grayscale(1) contrast(1.22)";
    ctx.drawImage(im, 0, 0, 512, 512);
    ctx.filter = "none"; ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.font = "500 10.5px 'Geist Mono', monospace";
    ctx.fillText("demo", 458, 492);
    return c.toDataURL("image/jpeg", 0.9);
  }

  async function renderPreviewVideo(variant) {
    const c = document.createElement("canvas"); c.width = 480; c.height = 270;
    const ctx = c.getContext("2d");
    const hasRec = typeof MediaRecorder !== "undefined" && typeof c.captureStream === "function";
    const draw = (t) => {
      ctx.fillStyle = "#0e0e10"; ctx.fillRect(0, 0, 480, 270);
      ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 1;
      for (let x = 48; x < 480; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 270); ctx.stroke(); }
      if (variant === "vid-orbit") {
        const a = t * Math.PI * 2;
        ctx.strokeStyle = "rgba(255,255,255,0.2)"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(240, 135, 108, 46, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#fafafa"; ctx.beginPath(); ctx.arc(240 + Math.cos(a) * 108, 135 + Math.sin(a) * 46, 8, 0, Math.PI * 2); ctx.fill();
      } else {
        for (let i = 0; i < 11; i++) {
          const h = 18 + Math.abs(Math.sin(t * Math.PI * 2 + i * 0.5)) * 84;
          ctx.fillStyle = i % 2 ? "#52525b" : "#fafafa";
          ctx.fillRect(88 + i * 28, 135 - h / 2, 10, h);
        }
      }
    };
    draw(0.3);
    const poster = c.toDataURL("image/jpeg", 0.85);
    if (!hasRec) return { url: poster, poster, isVideo: false };
    const rec = new MediaRecorder(c.captureStream(24), { mimeType: MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm" });
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    const done = new Promise((res) => (rec.onstop = () => res(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })))));
    rec.start();
    for (let f = 0; f < 44; f++) { draw(f / 44); await new Promise((r) => setTimeout(r, 28)); }
    rec.stop();
    return { url: await done, poster, isVideo: true };
  }

  function resolveJudgeCfg() {
    const explicit = (S.keys.DIFFEVAL_JUDGE_PROVIDER || "").trim().toLowerCase();
    const order = explicit ? [explicit] : ["openai", "google", "anthropic"];
    const map = { openai: ["OPENAI_API_KEY"], google: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], anthropic: ["ANTHROPIC_API_KEY"] };
    for (const prov of order) { const k = keyForEnv(map[prov]); if (k) return { provider: prov, model: S.keys.DIFFEVAL_JUDGE_MODEL || undefined, api_key: k }; }
    return null;
  }

  async function runOneVideoCloud(m, pr, aspect, api_key, cost) {
    const t0 = performance.now();
    const sRes = await fetch("/api/video", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "start", backend: m.backend, model: m.pipeline, prompt: pr.prompt, aspect_ratio: aspect, api_key }) });
    const started = await sRes.json();
    if (!sRes.ok) throw new Error(started.error || `HTTP ${sRes.status}`);
    let job = started.job;
    for (let i = 0; i < 90; i++) {
      await new Promise((r) => setTimeout(r, 3000));
      const pRes = await fetch("/api/video", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "poll", job, api_key, cost_per_image: cost }) });
      const polled = await pRes.json();
      if (!pRes.ok) throw new Error(polled.error || `HTTP ${pRes.status}`);
      if (polled.status === "done") return { url: polled.video_url, isVideo: true, latency_s: Number(((performance.now() - t0) / 1000).toFixed(2)), cost_usd: polled.cost_usd };
      job = polled.job;
    }
    throw new Error("Video timed out");
  }

  async function callGenerateStream(payload, onPartial) {
    const r = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const ctype = r.headers.get("content-type") || "";
    if (!ctype.includes("text/event-stream") || !r.body) {
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
      return { url: d.image_data_url, latency_s: d.latency_s, cost_usd: d.cost_usd };
    }
    const reader = r.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    let finalOut = null;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const blocks = buf.split("\n\n");
      buf = blocks.pop() || "";
      for (const blk of blocks) {
        let evName = "message", dataLine = "";
        for (const line of blk.split("\n")) {
          if (line.startsWith("event:")) evName = line.slice(6).trim();
          else if (line.startsWith("data:")) dataLine += line.slice(5).trim();
        }
        if (!dataLine) continue;
        let obj;
        try { obj = JSON.parse(dataLine); } catch { continue; }
        if (evName === "partial" && obj.image_data_url) {
          onPartial?.(obj.image_data_url, obj.latency_s);
        } else if (evName === "done") {
          finalOut = { url: obj.image_data_url, latency_s: obj.latency_s, cost_usd: obj.cost_usd };
        } else if (evName === "error") {
          throw new Error(obj.error || "Streaming generation failed");
        }
      }
    }
    if (!finalOut) throw new Error("Stream ended before final image arrived");
    return finalOut;
  }

  async function runEvaluation(overridePrompts = null, overrideName = null) {
    const prompts = overridePrompts || parsePrompts();
    if (!prompts.length) return toast("Enter a prompt first");
    if (!S.selectedTargets.length) return toast("Pick at least one model");
    const missingEnv = S.selectedTargets.filter((t) => t.backend !== "demo" && !keyForEnv(envForBackend(t.backend)));
    if (missingEnv.length) {
      openKeysModal();
      return toast(`Add ${envForBackend(missingEnv[0].backend)[0]} for ${missingEnv[0].label}`);
    }
    if (S.mode === "edit" && !S.editSourceDataUrl) setEditSource(makeSampleSourceImage());
    const seeds = parseSeeds();
    const [width, height] = $("run-res").value.split("x").map(Number);
    const aspect = width > height ? "16:9" : height > width ? "9:16" : "1:1";
    const brief = $("run-brief").value.trim() || null;
    const criteria = $("run-rubric").value.split(",").map((s) => s.trim()).filter(Boolean);
    const wantJudge = $("enable-vlm-judge").checked;
    const judgeCfg = wantJudge ? resolveJudgeCfg() : null;
    const speed = S.speed || "fast";

    const title = overrideName || prompts[0].prompt.slice(0, 34);
    const sid = `${Date.now().toString(36)}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 24)}`;
    const runStart = performance.now();
    const sess = {
      id: sid, mode: S.mode, speed, created_at: new Date().toISOString(), status: "running",
      source_image: S.mode === "edit" ? S.editSourceDataUrl : null,
      suite: { name: title, width, height, prompts },
      seeds, brief, criteria, votes: [],
      models: S.selectedTargets.map((t) => ({ id: t.id, label: t.label, backend: t.backend, pipeline: t.pipeline, cost: t.cost, status: "running", started_at: runStart, error: null, samples: {}, telemetry: {}, vlm: null })),
    };
    $("model-popover").classList.add("hidden");
    $("opts-popover").classList.add("hidden");
    S.sharedSession = null;
    S.sessions.unshift(sess);
    S.activeSessionId = sid;
    S.selectedOutput = null;
    saveSessions(); setStage("stream"); renderAll();

    const timerId = setInterval(() => {
      document.querySelectorAll("[data-run-start]").forEach((el) => {
        const t0 = Number(el.dataset.runStart);
        if (t0) el.textContent = `${((performance.now() - t0) / 1000).toFixed(1)}s…`;
      });
    }, 100);

    await Promise.all(sess.models.map(async (m, idx) => {
      const target = S.selectedTargets[idx];
      const lats = [], costs = [], vlmSamples = [];
      const judgeJobs = [];
      try {
        const jobs = [];
        for (const seed of seeds) for (const pr of prompts) jobs.push({ seed, pr });
        await Promise.all(jobs.map(async ({ seed, pr }) => {
          const key = `${pr.id}|${seed}`;
          let sp;
          if (sess.mode === "video") {
            if (m.backend === "demo") {
              const t0 = performance.now(), dv = await renderPreviewVideo(m.pipeline || m.id);
              sp = { url: dv.url, poster: dv.poster, isVideo: dv.isVideo, latency_s: Number(((performance.now() - t0) / 1000).toFixed(2)), cost_usd: 0, vlm: null };
            } else {
              const k = keyForEnv(envForBackend(m.backend));
              if (!k) throw new Error(`Add ${envForBackend(m.backend)[0]} in API Keys`);
              sp = { ...(await runOneVideoCloud(m, pr, aspect, k, target.cost)), vlm: null };
            }
          } else if (sess.mode === "edit") {
            if (m.backend === "demo") {
              const t0 = performance.now(); await new Promise((r) => setTimeout(r, 150 + Math.random() * 140));
              sp = { url: await renderPreviewEdit(sess.source_image, m.pipeline), latency_s: Number(((performance.now() - t0) / 1000).toFixed(2)), cost_usd: 0, vlm: null };
            } else {
              const k = keyForEnv(envForBackend(m.backend));
              if (!k) throw new Error(`Add ${envForBackend(m.backend)[0]} in API Keys`);
              const r = await fetch("/api/edit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ backend: m.backend, model: m.pipeline, prompt: pr.prompt, input_image_data_url: sess.source_image, width, height, seed, speed, api_key: k }) });
              const d = await r.json(); if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
              sp = { url: d.image_data_url, latency_s: d.latency_s, cost_usd: d.cost_usd, vlm: null };
            }
          } else {
            if (m.backend === "demo") {
              const t0 = performance.now(); await new Promise((r) => setTimeout(r, 120 + Math.random() * 160));
              sp = { url: renderPreviewImage(pr.prompt, seed, m.pipeline), latency_s: Number(((performance.now() - t0) / 1000).toFixed(2)), cost_usd: 0, vlm: null };
            } else {
              const k = keyForEnv(envForBackend(m.backend));
              if (!k) throw new Error(`Add ${envForBackend(m.backend)[0]} in API Keys`);
              const canStream = m.backend === "openai" && !String(m.pipeline || "").toLowerCase().includes("dall-e");
              const res = await callGenerateStream(
                { backend: m.backend, model: m.pipeline, prompt: pr.prompt, width, height, seed, speed, stream: canStream, api_key: k },
                (partialUrl, partialLat) => {
                  m.samples[key] = { url: partialUrl, partial: true, latency_s: partialLat, cost_usd: null, vlm: null };
                  renderCanvasAndInspector();
                }
              );
              sp = { url: res.url, partial: false, latency_s: res.latency_s, cost_usd: res.cost_usd, vlm: null };
            }
          }
          m.samples[key] = sp; lats.push(sp.latency_s); costs.push(sp.cost_usd);
          if (!S.selectedOutput) S.selectedOutput = { modelId: m.id, promptId: pr.id, seed };
          renderCanvasAndInspector();
          const judgeImg = sp.isVideo ? sp.poster : sp.url;
          if (wantJudge && judgeCfg && judgeImg?.startsWith("data:")) {
            judgeJobs.push({ sp, pr, judgeImg });
          }
        }));
        m.telemetry = {
          num_images: lats.length,
          mean_latency_s: lats.length ? lats.reduce((a, b) => a + b, 0) / lats.length : null,
          cost_per_image_usd: costs.length ? costs.reduce((a, b) => a + b, 0) / costs.length : null,
          total_cost_usd: costs.length ? costs.reduce((a, b) => a + b, 0) : null,
        };
        if (wantJudge && !judgeCfg) m.vlm = { status: "skipped", reason: "No VLM judge key set" };
        m.status = "done";
        renderAll(); saveSessions();

        // Non-blocking background VLM-as-a-Judge scoring so image latency is never delayed
        if (judgeJobs.length) {
          Promise.all(judgeJobs.map(async ({ sp, pr, judgeImg }) => {
            try {
              const jr = await fetch("/api/judge", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...judgeCfg, prompt: pr.prompt, brief, criteria, image_data_url: judgeImg }) });
              const jd = await jr.json();
              if (jr.ok) { sp.vlm = jd; vlmSamples.push(jd); }
            } catch {}
          })).then(() => {
            if (vlmSamples.length) {
              const by_criterion = {};
              for (const c of criteria) { const vs = vlmSamples.map((x) => x.criteria?.[c]).filter((v) => v != null); by_criterion[c] = vs.length ? vs.reduce((a, b) => a + b, 0) / vs.length : null; }
              m.vlm = { status: "ok", mean: vlmSamples.reduce((a, b) => a + b.overall, 0) / vlmSamples.length, by_criterion };
              renderCanvasAndInspector(); saveSessions();
            }
          });
        }
      } catch (err) {
        m.status = "error"; m.error = err.message || String(err);
        renderAll(); saveSessions();
      }
    }));

    clearInterval(timerId);
    sess.status = sess.models.some((m) => m.status === "done") ? "done" : "error";
    saveSessions(); renderAll();
  }

  // ---- RENDERING ----
  function computeElo(sess) {
    const rows = Object.fromEntries(sess.models.map((m) => [m.id, { model_id: m.id, elo: 1500, wins: 0, losses: 0, ties: 0, matches: 0 }]));
    for (const v of sess.votes || []) {
      const ra = rows[v.left_model], rb = rows[v.right_model];
      if (!ra || !rb || v.left_model === v.right_model) continue;
      ra.matches++; rb.matches++;
      if (v.choice === "both_bad") continue;
      const sa = v.choice === "left" ? 1 : v.choice === "right" ? 0 : 0.5;
      const ea = 1 / (1 + 10 ** ((rb.elo - ra.elo) / 400));
      ra.elo += 32 * (sa - ea); rb.elo += 32 * ((1 - sa) - (1 - ea));
      if (v.choice === "left") { ra.wins++; rb.losses++; } else if (v.choice === "right") { rb.wins++; ra.losses++; } else { ra.ties++; rb.ties++; }
    }
    return Object.values(rows).map((r) => ({ ...r, elo: Number(r.elo.toFixed(1)) })).sort((a, b) => b.elo - a.elo || b.wins - a.wins);
  }

  function renderSidebar() {
    $("thread-list").innerHTML = S.sessions.map((s) => `
      <div class="tree-row ${s.id === S.activeSessionId ? "active" : ""}" data-sid="${esc(s.id)}">
        <div class="tree-row-left">
          <span class="sdot ${s.status === "done" ? "ok" : s.status === "error" ? "err" : "warn"}"></span>
          <span class="tree-title">${esc(s.suite?.name || s.id)}</span>
        </div>
        <span class="tree-meta">${s.models.length}m</span>
      </div>`).join("") || `<div class="insp-empty">No threads yet</div>`;
    $("thread-list").querySelectorAll("[data-sid]").forEach((el) => {
      el.onclick = () => { S.activeSessionId = el.dataset.sid; S.selectedOutput = null; renderAll(); };
    });

    $("suite-tree").innerHTML = SUITES.map((s) => `
      <div class="tree-row" data-suite="${esc(s.name)}">
        <div class="tree-row-left"><span class="tree-title">${esc(s.name)}</span></div>
        <span class="tree-meta">${s.mode}</span>
      </div>`).join("");
    $("suite-tree").querySelectorAll("[data-suite]").forEach((el) => {
      el.onclick = () => {
        const suite = SUITES.find((x) => x.name === el.dataset.suite);
        if (!suite) return;
        setMode(suite.mode);
        $("prompt-input").value = suite.prompts.map((p) => `${p.id} | ${p.prompt}`).join("\n");
        updateCost();
        S.activeSessionId = null;
        setStage("stream"); renderAll();
        $("prompt-input").focus();
      };
    });
  }

  function renderStarters() {
    const picks = [SUITES[0], SUITES[1], SUITES[6]];
    $("starter-rows").innerHTML = picks.map((s) => `
      <button class="starter-row" data-start="${esc(s.name)}">
        <span>${esc(s.prompts[0].prompt.slice(0, 62))}…</span>
        <span class="mono-sub">${esc(s.name)}</span>
      </button>`).join("");
    $("starter-rows").querySelectorAll("[data-start]").forEach((b) => {
      b.onclick = () => {
        const s = SUITES.find((x) => x.name === b.dataset.start);
        if (!s) return;
        setMode(s.mode);
        $("prompt-input").value = s.prompts.map((p) => `${p.id} | ${p.prompt}`).join("\n");
        updateCost();
        runEvaluation(s.prompts, s.name);
      };
    });
  }

  function mError(m) { return m && m.status === "error"; }

  function renderCanvasAndInspector() {
    const sess = activeSession();
    const isShared = Boolean(S.sharedSession && sess?.id === S.sharedSession.id && !S.sessions.some((x) => x.id === sess.id));
    $("shared-banner").classList.toggle("hidden", !isShared);
    $("video-sync-bar").classList.toggle("hidden", !sess || sess.mode !== "video");

    if (!sess) {
      $("thread-title").textContent = "New evaluation";
      $("thread-mode-tag").textContent = S.mode === "t2i" ? "image" : S.mode;
      $("empty-canvas").classList.remove("hidden");
      $("turns-container").classList.add("hidden");
      $("insp-scorecard").innerHTML = `<div class="insp-empty">Run models to compare VLM scores, latency, cost, and Arena Elo here.</div>`;
      $("insp-selection").innerHTML = `<div class="insp-empty">Click any output to inspect rubric scores, rationale, and metadata.</div>`;
      $("insp-sel-tag").textContent = "none";
      $("insp-votes").textContent = "0 votes";
      return;
    }

    $("thread-title").textContent = sess.suite.name;
    $("thread-mode-tag").textContent = sess.mode === "t2i" ? "image" : sess.mode;
    $("empty-canvas").classList.add("hidden");
    $("turns-container").classList.remove("hidden");

    const seed = (sess.seeds || [0])[0];
    $("turns-container").innerHTML = sess.suite.prompts.map((pr) => {
      const srcCard = sess.mode === "edit" && sess.source_image ? `<div class="out-card source">
        <div class="out-media"><img src="${sess.source_image}" alt="Source"></div>
        <div class="out-foot"><span class="out-name">Source</span><span class="out-stat">input</span></div>
      </div>` : "";
      const cards = sess.models.map((m) => {
        const sp = m.samples[`${pr.id}|${seed}`];
        const isSel = S.selectedOutput?.modelId === m.id && S.selectedOutput?.promptId === pr.id;
        let media = m.status === "error"
          ? `<div class="out-placeholder">${esc(m.error || "Generation failed")}</div>`
          : `<div class="out-placeholder"><span data-run-start="${m.started_at || ""}">${m.started_at ? `${((performance.now() - m.started_at) / 1000).toFixed(1)}s…` : "Running…"}</span></div>`;
        if (sp?.url) {
          media = sp.isVideo
            ? `<video src="${sp.url}" poster="${sp.poster || ""}" autoplay muted playsinline loop></video>`
            : `<img src="${sp.url}" class="${sp.partial ? "partial" : ""}" alt="${esc(m.label)}">${sp.partial ? `<span class="stream-tag" data-run-start="${m.started_at || ""}">${sp.latency_s != null ? `${sp.latency_s.toFixed(1)}s…` : "live…"}</span>` : ""}`;
        }
        const stat = sp?.partial
          ? `streaming · ${sp.latency_s != null ? `${sp.latency_s.toFixed(1)}s` : "live"}`
          : [sp?.vlm ? `${sp.vlm.overall.toFixed(2)}` : null, sp?.latency_s != null ? `${sp.latency_s.toFixed(1)}s` : null, sp?.cost_usd ? `$${sp.cost_usd.toFixed(2)}` : null].filter(Boolean).join(" · ");
        return `<div class="out-card ${isSel ? "selected" : ""}" data-sel-m="${esc(m.id)}" data-sel-p="${esc(pr.id)}">
          <div class="out-media">${media}</div>
          <div class="out-foot"><span class="out-name">${esc(m.label)}</span><span class="out-stat">${esc(stat || m.status)}</span></div>
        </div>`;
      }).join("");
      return `<div class="turn">
        <div class="turn-prompt"><span class="turn-prompt-text">${esc(pr.prompt)}</span><span class="mono-sub">${esc(pr.id)} · seed ${seed}</span></div>
        <div class="turn-grid">${srcCard}${cards}</div>
      </div>`;
    }).join("");

    $("turns-container").querySelectorAll("[data-sel-m]").forEach((card) => {
      card.onclick = () => {
        S.selectedOutput = { modelId: card.dataset.selM, promptId: card.dataset.selP, seed };
        renderCanvasAndInspector();
      };
      card.ondblclick = () => openLightbox(card.dataset.selM, card.dataset.selP, seed);
    });

    // Right Inspector Scorecard
    const eloMap = Object.fromEntries(computeElo(sess).map((r) => [r.model_id, r]));
    $("insp-votes").textContent = `${(sess.votes || []).length} votes`;
    $("insp-scorecard").innerHTML = sess.models.map((m) => {
      const tel = m.telemetry || {};
      const vlm = m.vlm?.status === "ok" ? m.vlm.mean : null;
      const pct = vlm != null ? Math.round(vlm * 100) : (m.status === "done" ? 100 : 25);
      const elo = eloMap[m.id]?.matches ? `Elo ${Math.round(eloMap[m.id].elo)}` : null;
      return `<div class="score-row">
        <div class="score-row-top">
          <span><span class="sdot ${m.status === "done" ? "ok" : m.status === "error" ? "err" : "warn"}" style="display:inline-block;margin-right:6px"></span>${esc(m.label)}</span>
          <span class="mono-sub">${vlm != null ? vlm.toFixed(2) : (m.vlm?.status || m.status)}</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        <div class="score-row-nums">
          <span>${tel.mean_latency_s != null ? `${tel.mean_latency_s.toFixed(2)}s` : "—"}</span>
          <span>${tel.cost_per_image_usd != null ? `$${tel.cost_per_image_usd.toFixed(3)}` : "—"}</span>
          ${elo ? `<span>${elo}</span>` : ""}
        </div>
      </div>`;
    }).join("");

    // Right Inspector Selection Detail
    const sel = S.selectedOutput;
    const sm = sel ? sess.models.find((m) => m.id === sel.modelId) : null;
    const sp = sm ? sm.samples[`${sel.promptId}|${sel.seed}`] : null;
    if (sm && mError(sm) && !sp) {
      $("insp-sel-tag").textContent = sm.label;
      $("insp-selection").innerHTML = `<div class="insp-kv"><span>status</span><span style="color:var(--err)">error</span></div><div class="mono-sub" style="color:var(--err);white-space:pre-wrap;word-break:break-word">${esc(sm.error || "Unknown error")}</div>`;
    } else if (sm && sp) {
      $("insp-sel-tag").textContent = sm.label;
      const crit = sp.vlm ? `<div class="insp-kv"><span>vlm_judge</span><span>${sp.vlm.overall.toFixed(3)}</span></div>` +
        Object.entries(sp.vlm.criteria || {}).map(([k, v]) => `<div class="insp-kv"><span>${esc(k)}</span><span>${v == null ? "n/a" : v.toFixed(2)}</span></div>`).join("") +
        `<div class="mono-sub" style="margin-top:4px;color:var(--fg-2)">${esc(sp.vlm.rationale || "")}</div>` : "";
      $("insp-selection").innerHTML = `
        <div class="insp-kv"><span>model</span><span>${esc(sm.pipeline || sm.id)}</span></div>
        <div class="insp-kv"><span>latency</span><span>${sp.latency_s != null ? sp.latency_s.toFixed(2) + "s" : "—"}</span></div>
        <div class="insp-kv"><span>cost</span><span>${sp.cost_usd != null ? "$" + sp.cost_usd.toFixed(4) : "—"}</span></div>
        ${crit}
        <button id="btn-open-lb" class="btn-tiny" style="margin-top:4px;width:100%;justify-content:center">Full screen</button>`;
      $("btn-open-lb").onclick = () => openLightbox(sel.modelId, sel.promptId, sel.seed);
    }

    const firstVid = document.querySelector("#turns-container video");
    if (firstVid) {
      firstVid.ontimeupdate = () => {
        if (firstVid.duration) {
          $("vid-scrubber").value = Math.round((firstVid.currentTime / firstVid.duration) * 1000);
          $("vid-time").textContent = `${firstVid.currentTime.toFixed(1)}s`;
        }
      };
    }
  }

  function renderAll() { renderSidebar(); renderCanvasAndInspector(); if (S.stage === "diff") renderDiffView(); if (S.stage === "arena") loadArenaNext(); if (S.stage === "card") renderCardStudio(); }

  // ---- VISDIFF (SWIPE / BLINK / 1x-20x HEATMAP / WORST-FIRST) ----
  function loadHtmlImage(src) {
    return new Promise((res) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  }

  function diffSources(sess) {
    const out = [];
    if (sess.mode === "edit" && sess.source_image) out.push({ id: "__source__", label: "Source (input)", getUrl: () => sess.source_image });
    for (const m of (sess.models || []).filter((x) => x.status === "done")) {
      out.push({ id: m.id, label: m.label, getUrl: (pid, sd) => { const sp = m.samples[`${pid}|${sd}`]; return sp?.isVideo ? sp.poster : sp?.url; } });
    }
    return out;
  }

  async function computePixelDiff(urlA, urlB, gain = 4, size = 384) {
    const [ia, ib] = await Promise.all([loadHtmlImage(urlA), loadHtmlImage(urlB)]);
    if (!ia || !ib) return null;
    const ca = document.createElement("canvas"), cb = document.createElement("canvas");
    ca.width = cb.width = size; ca.height = cb.height = size;
    const xa = ca.getContext("2d"), xb = cb.getContext("2d");
    xa.drawImage(ia, 0, 0, size, size); xb.drawImage(ib, 0, 0, size, size);
    const da = xa.getImageData(0, 0, size, size).data, db = xb.getImageData(0, 0, size, size).data;
    const heat = xa.createImageData(size, size);
    let absSum = 0, sqSum = 0, changed = 0, maxD = 0;
    const nPix = size * size;
    for (let i = 0; i < da.length; i += 4) {
      const dr = Math.abs(da[i] - db[i]) / 255, dg = Math.abs(da[i + 1] - db[i + 1]) / 255, dbl = Math.abs(da[i + 2] - db[i + 2]) / 255;
      absSum += (dr + dg + dbl) / 3;
      sqSum += (dr * dr + dg * dg + dbl * dbl) / 3;
      const mx = Math.max(dr, dg, dbl);
      if (mx > 5 / 255) changed++;
      if (mx > maxD) maxD = mx;
      const mag = Math.min(1, ((dr + dg + dbl) / 3) * gain);
      heat.data[i] = Math.round(Math.min(1, mag * 2.4) * 255);
      heat.data[i + 1] = Math.round(Math.min(1, Math.max(0, (mag - 0.35) * 2.2)) * 255);
      heat.data[i + 2] = Math.round(Math.min(1, Math.max(0, (mag - 0.72) * 3.5)) * 255);
      heat.data[i + 3] = 255;
    }
    const mse = sqSum / nPix;
    const psnr = mse < 1e-12 ? 99 : 10 * Math.log10(1 / mse);
    return { mae: absSum / nPix, rmse: Math.sqrt(mse), psnr, changedPct: (changed / nPix) * 100, maxD, heat, size };
  }

  async function renderDiffView() {
    const sess = activeSession();
    const srcs = sess ? diffSources(sess) : [];
    if (!sess || srcs.length < 2) { $("diff-empty").classList.remove("hidden"); $("diff-wrap").classList.add("hidden"); return; }
    $("diff-empty").classList.add("hidden"); $("diff-wrap").classList.remove("hidden");

    const seed = (sess.seeds || [0])[0];
    if ($("diff-left").dataset.sid !== sess.id) {
      $("diff-left").dataset.sid = sess.id;
      const opts = srcs.map((s) => `<option value="${esc(s.id)}">${esc(s.label)}</option>`).join("");
      $("diff-left").innerHTML = opts; $("diff-right").innerHTML = opts;
      $("diff-left").value = srcs[0].id; $("diff-right").value = srcs[1].id;
    }
    const leftSrc = srcs.find((s) => s.id === $("diff-left").value) || srcs[0];
    const rightSrc = srcs.find((s) => s.id === $("diff-right").value) || srcs[1];

    // Rank prompts Worst-First by RMSE between selected models
    if ($("diff-prompt").dataset.key !== `${sess.id}|${leftSrc.id}|${rightSrc.id}`) {
      $("diff-prompt").dataset.key = `${sess.id}|${leftSrc.id}|${rightSrc.id}`;
      const ranked = await Promise.all(sess.suite.prompts.map(async (p) => {
        const uA = leftSrc.getUrl(p.id, seed), uB = rightSrc.getUrl(p.id, seed);
        const st = uA && uB ? await computePixelDiff(uA, uB, 4, 128) : null;
        return { p, rmse: st ? st.rmse : 0 };
      }));
      ranked.sort((a, b) => b.rmse - a.rmse);
      $("diff-prompt").innerHTML = ranked.map(({ p, rmse }) => `<option value="${esc(p.id)}">${esc(p.id)} (RMSE ${rmse.toFixed(3)})</option>`).join("");
    }
    const pid = $("diff-prompt").value || sess.suite.prompts[0]?.id;
    const urlA = leftSrc.getUrl(pid, seed), urlB = rightSrc.getUrl(pid, seed);
    if (!urlA || !urlB) { $("diff-canvas-box").innerHTML = `<div class="insp-empty">Images not ready for this prompt.</div>`; return; }

    $("diff-gain-wrap").classList.toggle("hidden", S.diffMode !== "heatmap");
    $("diff-gain-val").textContent = `${S.diffGain}×`;
    $("diff-slider").classList.toggle("hidden", S.diffMode !== "swipe");
    $("diff-slider").value = String(S.diffPos);
    $("diff-hint").textContent = S.diffMode === "blink" ? "Click image or press Space to toggle A ↔ B" : S.diffMode === "heatmap" ? `Perceptual pixel delta amplified ${S.diffGain}× (black = identical, white = max diff)` : S.diffMode === "swipe" ? "Drag across image or move slider to compare" : "Aligned side-by-side comparison";

    const st = await computePixelDiff(urlA, urlB, S.diffGain, 384);
    $("diff-stats").innerHTML = st
      ? `<span>MAE <strong>${st.mae.toFixed(4)}</strong></span><span>RMSE <strong>${st.rmse.toFixed(4)}</strong></span><span>PSNR <strong>${st.psnr.toFixed(1)} dB</strong></span><span>Changed <strong>${st.changedPct.toFixed(1)}%</strong></span><span>Max Δ <strong>${st.maxD.toFixed(3)}</strong></span>`
      : `<span>Cross-origin image — pixel telemetry unavailable</span>`;

    const box = $("diff-canvas-box");
    if (S.diffMode === "swipe") {
      box.innerHTML = `<div class="diff-swipe" id="diff-swipe-el">
        <img src="${urlB}" alt="${esc(rightSrc.label)}">
        <div class="diff-top-wrap" id="diff-top-wrap" style="clip-path:inset(0 ${100 - S.diffPos}% 0 0)"><img src="${urlA}" alt="${esc(leftSrc.label)}"></div>
        <div class="diff-line" id="diff-line" style="left:${S.diffPos}%"></div>
        <span class="diff-tag-l">${esc(leftSrc.label)}</span><span class="diff-tag-r">${esc(rightSrc.label)}</span>
      </div>`;
      const el = $("diff-swipe-el");
      const updatePos = (clientX) => {
        const rect = el.getBoundingClientRect();
        S.diffPos = Math.max(0, Math.min(100, Math.round(((clientX - rect.left) / rect.width) * 100)));
        $("diff-slider").value = String(S.diffPos);
        $("diff-top-wrap").style.clipPath = `inset(0 ${100 - S.diffPos}% 0 0)`;
        $("diff-line").style.left = `${S.diffPos}%`;
      };
      el.onpointerdown = (e) => { el.setPointerCapture(e.pointerId); updatePos(e.clientX); el.onpointermove = (ev) => updatePos(ev.clientX); };
      el.onpointerup = () => { el.onpointermove = null; };
    } else if (S.diffMode === "blink") {
      const showB = S.diffBlink;
      box.innerHTML = `<div class="diff-blink" id="diff-blink-el">
        <img src="${showB ? urlB : urlA}" alt="Blink">
        <span class="diff-tag-l">${esc(showB ? rightSrc.label : leftSrc.label)} (${showB ? "B" : "A"})</span>
      </div>`;
      $("diff-blink-el").onclick = () => { S.diffBlink = !S.diffBlink; renderDiffView(); };
    } else if (S.diffMode === "heatmap") {
      box.innerHTML = `<canvas id="diff-heat-cv" class="diff-heat-canvas" width="384" height="384"></canvas>`;
      if (st?.heat) $("diff-heat-cv").getContext("2d").putImageData(st.heat, 0, 0);
    } else {
      box.innerHTML = `<div class="diff-split">
        <figure><img src="${urlA}" alt="${esc(leftSrc.label)}"><figcaption>${esc(leftSrc.label)}</figcaption></figure>
        <figure><img src="${urlB}" alt="${esc(rightSrc.label)}"><figcaption>${esc(rightSrc.label)}</figcaption></figure>
      </div>`;
    }
  }

  // ---- IMGVERIFY CHECKLIST GATE ----
  async function runVerifyChecklist() {
    const sess = activeSession(), sel = S.selectedOutput;
    const sm = sel ? sess?.models.find((m) => m.id === sel.modelId) : null;
    const sp = sm ? sm.samples[`${sel.promptId}|${sel.seed}`] : null;
    const imgUrl = sp?.isVideo ? sp.poster : sp?.url;
    if (!imgUrl?.startsWith("data:")) return toast("Select a generated image first");
    const cfg = resolveJudgeCfg();
    if (!cfg) { openKeysModal(); return toast("Add an OpenAI, Gemini, or Anthropic key for imgverify"); }
    const checklist = $("verify-checks").value.split("\n").map((s) => s.trim()).filter(Boolean);
    if (!checklist.length) return toast("Enter at least one yes/no check");
    const pr = sess.suite.prompts.find((p) => p.id === sel.promptId);
    $("verify-output").innerHTML = `<div class="insp-empty">Verifying ${checklist.length} checks…</div>`;
    try {
      const r = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...cfg, prompt: pr?.prompt, checklist, image_data_url: imgUrl }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
      const badgeColor = d.passed ? "var(--ok)" : "var(--err)";
      $("verify-output").innerHTML = `
        <div class="insp-kv"><span>pass_rate</span><span style="color:${badgeColor}">${Math.round(d.pass_rate * 100)}% (${d.passed_count}/${d.total_count}) · ${esc(d.action)}</span></div>
        ${(d.checks || []).map((c) => `<div class="verify-row"><span class="${c.passed ? "verify-ok" : "verify-fail"}">${c.passed ? "PASS" : "FAIL"}</span><span>${esc(c.question)}${c.reason ? ` — <span class="mono-sub">${esc(c.reason)}</span>` : ""}</span></div>`).join("")}
        ${d.fix_hint ? `<div class="mono-sub" style="color:var(--warn)">fix_hint: ${esc(d.fix_hint)}</div>` : ""}`;
    } catch (err) {
      $("verify-output").innerHTML = `<div class="mono-sub" style="color:var(--err)">${esc(err.message || err)}</div>`;
    }
  }

  function openLightbox(modelId, promptId, seed) {
    const sess = activeSession(), m = sess?.models.find((x) => x.id === modelId);
    const sp = m?.samples[`${promptId}|${seed}`];
    if (!sp?.url) return;
    $("lb-title").textContent = `${m.label} / ${promptId} (seed ${seed})`;
    $("lb-media").innerHTML = sp.isVideo ? `<video src="${sp.url}" controls autoplay loop></video>` : `<img src="${sp.url}" alt="${esc(m.label)}">`;
    $("lightbox").classList.remove("hidden");
  }

  // ---- ARENA ----
  function loadArenaNext() {
    const sess = activeSession(), done = (sess?.models || []).filter((m) => m.status === "done");
    if (!sess || done.length < 2) { $("arena-empty").classList.remove("hidden"); $("arena-wrap").classList.add("hidden"); return; }
    $("arena-empty").classList.add("hidden"); $("arena-wrap").classList.remove("hidden");
    const cands = [];
    for (let i = 0; i < done.length; i++) for (let j = i + 1; j < done.length; j++) for (const pr of sess.suite.prompts) for (const sd of sess.seeds) cands.push([done[i].id, done[j].id, pr.id, sd]);
    const counts = {};
    for (const v of sess.votes || []) { const k = `${[v.left_model, v.right_model].sort().join("|")}|${v.prompt_id}|${v.seed}`; counts[k] = (counts[k] || 0) + 1; }
    const minC = Math.min(...cands.map(([a, b, p, s]) => counts[`${[a, b].sort().join("|")}|${p}|${s}`] || 0));
    const pool = cands.filter(([a, b, p, s]) => (counts[`${[a, b].sort().join("|")}|${p}|${s}`] || 0) === minC);
    const [a, b, pid, sd] = pool[Math.floor(Math.random() * pool.length)];
    S.arenaPair = Math.random() < 0.5 ? { left_model: a, right_model: b, prompt_id: pid, seed: sd } : { left_model: b, right_model: a, prompt_id: pid, seed: sd };
    const pr = sess.suite.prompts.find((p) => p.id === pid);
    const spL = sess.models.find((m) => m.id === S.arenaPair.left_model)?.samples[`${pid}|${sd}`];
    const spR = sess.models.find((m) => m.id === S.arenaPair.right_model)?.samples[`${pid}|${sd}`];
    $("arena-prompt").textContent = pr?.prompt || pid;
    const mh = (sp) => sp?.isVideo ? `<video src="${sp.url}" autoplay muted loop playsinline controls></video>` : `<img src="${sp?.url || ""}" alt="Candidate">`;
    $("arena-left-media").innerHTML = mh(spL); $("arena-right-media").innerHTML = mh(spR);
    $("arena-left-reveal").textContent = ""; $("arena-right-reveal").textContent = "";
  }

  function submitArenaVote(choice) {
    const sess = activeSession(); if (!sess || !S.arenaPair) return;
    const p = S.arenaPair;
    if ($("arena-reveal").checked) {
      $("arena-left-reveal").textContent = sess.models.find((m) => m.id === p.left_model)?.label || p.left_model;
      $("arena-right-reveal").textContent = sess.models.find((m) => m.id === p.right_model)?.label || p.right_model;
    }
    sess.votes.push({ ...p, choice, ts: new Date().toISOString() });
    saveSessions(); renderCanvasAndInspector();
    setTimeout(loadArenaNext, $("arena-reveal").checked ? 550 : 60);
  }

  // ---- SHAREABLE LINKS & EXPORT CARD ----
  async function downscaleThumb(dataUrl, maxSide = 220) {
    if (!dataUrl || !dataUrl.startsWith("data:image")) return dataUrl;
    const im = await new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = dataUrl; });
    if (!im) return dataUrl;
    const sc = Math.min(1, maxSide / Math.max(im.width, im.height));
    const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(im.width * sc)); c.height = Math.max(1, Math.round(im.height * sc));
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.68);
  }
  async function compressJson(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    let bytes = raw;
    if (typeof CompressionStream !== "undefined") {
      const cs = new CompressionStream("gzip"), w = cs.writable.getWriter(); w.write(raw); w.close();
      bytes = new Uint8Array(await new Response(cs.readable).arrayBuffer());
    }
    let bin = ""; for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  async function decompressJson(b64u) {
    const b64 = b64u.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64u.length + 3) % 4);
    const bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    if (typeof DecompressionStream !== "undefined" && bytes[0] === 0x1f && bytes[1] === 0x8b) {
      const ds = new DecompressionStream("gzip"), w = ds.writable.getWriter(); w.write(bytes); w.close();
      return JSON.parse(await new Response(ds.readable).text());
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  async function copyShareLink(stage = "stream") {
    const sess = activeSession(); if (!sess) return toast("Run an evaluation first");
    const compact = {
      id: sess.id, mode: sess.mode, created_at: sess.created_at, status: sess.status,
      source_image: sess.source_image ? await downscaleThumb(sess.source_image, 200) : null,
      suite: sess.suite, seeds: sess.seeds, votes: sess.votes || [],
      models: await Promise.all(sess.models.map(async (m) => {
        const samples = {};
        for (const [k, sp] of Object.entries(m.samples || {})) {
          const u = sp.url?.startsWith("blob:") ? await downscaleThumb(sp.poster, 220) : (sp.url?.startsWith("data:image") ? await downscaleThumb(sp.url, 220) : sp.url);
          samples[k] = { url: u, poster: sp.poster ? await downscaleThumb(sp.poster, 220) : null, isVideo: sp.isVideo && !sp.url?.startsWith("blob:"), latency_s: sp.latency_s, cost_usd: sp.cost_usd, vlm: sp.vlm };
        }
        return { id: m.id, label: m.label, backend: m.backend, pipeline: m.pipeline, status: m.status, telemetry: m.telemetry, vlm: m.vlm, samples };
      })),
    };
    const token = await compressJson({ stage, session: compact });
    const url = `${location.origin}${location.pathname}#share=${token}`;
    if (url.length > 60000) { exportJson(); return; }
    await navigator.clipboard.writeText(url);
    history.replaceState(null, "", `#share=${token}`);
    toast("Copied shareable link");
  }
  function exportJson() {
    const sess = activeSession(); if (!sess) return;
    const a = document.createElement("a"); a.download = `${sess.id}.diffeval.json`;
    a.href = URL.createObjectURL(new Blob([JSON.stringify(sess, null, 2)], { type: "application/json" })); a.click();
    toast("Exported .diffeval.json");
  }

  function buildMarkdown(sess) {
    const eloMap = Object.fromEntries(computeElo(sess).map((r) => [r.model_id, r]));
    const lines = [`# diffeval / ${sess.suite.name}`, "", "| Model | vlm_judge | Latency | Cost | Elo |", "| --- | --- | --- | --- | --- |"];
    for (const m of sess.models) {
      const t = m.telemetry || {};
      lines.push(`| ${m.label} | ${m.vlm?.status === "ok" ? m.vlm.mean.toFixed(3) : (m.vlm?.status || "—")} | ${t.mean_latency_s != null ? t.mean_latency_s.toFixed(2) + "s" : "—"} | ${t.cost_per_image_usd != null ? "$" + t.cost_per_image_usd.toFixed(4) : "—"} | ${eloMap[m.id]?.matches ? eloMap[m.id].elo : "—"} |`);
    }
    return lines.join("\n") + "\n";
  }

  async function renderCardStudio() {
    const sess = activeSession();
    if (!sess) { $("card-empty").classList.remove("hidden"); $("card-wrap").classList.add("hidden"); return; }
    $("card-empty").classList.add("hidden"); $("card-wrap").classList.remove("hidden");
    if ($("card-prompt").dataset.sid !== sess.id) {
      $("card-prompt").dataset.sid = sess.id;
      $("card-prompt").innerHTML = `<option value="__all__">Top 3 prompts</option>` + sess.suite.prompts.map((p) => `<option value="${esc(p.id)}">${esc(p.id)}</option>`).join("");
    }
    $("card-md-preview").textContent = buildMarkdown(sess);
    const models = sess.models.filter((m) => m.status === "done");
    if (!models.length) return;
    const selPid = $("card-prompt").value, prompts = sess.suite.prompts.filter((p) => selPid === "__all__" || p.id === selPid).slice(0, 3);
    const seed = (sess.seeds || [0])[0], dark = $("card-theme").value === "dark";
    const eloMap = Object.fromEntries(computeElo(sess).map((r) => [r.model_id, r]));
    const tile = 256, gap = 14, pad = 24, hdr = 68, rowH = tile + 76, ftr = 34;
    const w = pad * 2 + models.length * tile + (models.length - 1) * gap, h = hdr + prompts.length * rowH + pad + ftr;
    const canvas = $("card-canvas"); canvas.width = w * 2; canvas.height = h * 2;
    const ctx = canvas.getContext("2d"); ctx.scale(2, 2);
    ctx.fillStyle = dark ? "#0c0c0d" : "#fafafa"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = dark ? "#f4f4f5" : "#0c0c0d"; ctx.font = "600 18px Geist, -apple-system, sans-serif";
    ctx.fillText(`diffeval / ${sess.suite.name}`, pad, 32);
    ctx.fillStyle = "#71717a"; ctx.font = "400 11px 'Geist Mono', monospace";
    ctx.fillText(`${models.length} models · ${sess.mode} · seed ${seed}`, pad, 50);
    const loadImg = (u) => new Promise((res) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
    for (let ri = 0; ri < prompts.length; ri++) {
      const pr = prompts[ri], y0 = hdr + ri * rowH;
      ctx.fillStyle = dark ? "#a1a1aa" : "#3f3f46"; ctx.font = "400 11px 'Geist Mono', monospace";
      ctx.fillText(`${pr.id}: ${pr.prompt.slice(0, 96)}`, pad, y0 + 10);
      for (let ci = 0; ci < models.length; ci++) {
        const m = models[ci], x = pad + ci * (tile + gap), y = y0 + 20;
        ctx.fillStyle = dark ? "#141416" : "#ffffff"; ctx.strokeStyle = dark ? "rgba(255,255,255,0.09)" : "#e4e4e7"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(x, y, tile, tile + 44, 7); ctx.fill(); ctx.stroke();
        const sp = m.samples[`${pr.id}|${seed}`], src = sp?.isVideo ? sp.poster : sp?.url;
        if (src) { const im = await loadImg(src); if (im) ctx.drawImage(im, x + 1, y + 1, tile - 2, tile - 2); }
        ctx.fillStyle = dark ? "#f4f4f5" : "#0c0c0d"; ctx.font = "600 12px Geist, sans-serif"; ctx.fillText(m.label.slice(0, 26), x + 9, y + tile + 17);
        const parts = [];
        if ($("card-show-scores").checked && m.vlm?.status === "ok") parts.push(`vlm ${m.vlm.mean.toFixed(2)}`);
        if ($("card-show-meta").checked && m.telemetry?.mean_latency_s != null) parts.push(`${m.telemetry.mean_latency_s.toFixed(1)}s`);
        if ($("card-show-meta").checked && m.telemetry?.cost_per_image_usd != null) parts.push(`$${m.telemetry.cost_per_image_usd.toFixed(3)}`);
        if ($("card-show-elo").checked && eloMap[m.id]?.matches) parts.push(`Elo ${Math.round(eloMap[m.id].elo)}`);
        ctx.fillStyle = "#71717a"; ctx.font = "400 10.5px 'Geist Mono', monospace"; ctx.fillText((parts.join(" · ") || m.backend).slice(0, 34), x + 9, y + tile + 33);
      }
    }
    ctx.fillStyle = "#71717a"; ctx.font = "400 10px 'Geist Mono', monospace";
    ctx.fillText("diffeval-studio.vercel.app · github.com/woletee/diffeval", pad, h - 12);
  }

  // ---- CMD+K PALETTE ----
  const COMMANDS = [
    { label: "New evaluation thread", key: "N", run: () => { S.activeSessionId = null; setStage("stream"); renderAll(); $("prompt-input").focus(); } },
    { label: "Switch mode: Image", key: "t2i", run: () => setMode("t2i") },
    { label: "Switch mode: Image Editing", key: "edit", run: () => setMode("edit") },
    { label: "Switch mode: Synced Video", key: "video", run: () => setMode("video") },
    { label: "Open Visual Diff (Swipe / Blink / Heatmap)", key: "D", run: () => setStage("diff") },
    { label: "Open Blind A/B Arena", key: "A", run: () => setStage("arena") },
    { label: "Open Export Comparison Card", key: "C", run: () => setStage("card") },
    { label: "Configure BYO API Keys", key: "K", run: () => openKeysModal() },
    { label: "Copy Shareable Session Link", key: "S", run: () => copyShareLink(S.stage) },
    { label: "Copy Claude Code MCP command", key: "MCP", run: async () => { await navigator.clipboard.writeText($("mcp-cmd").textContent); toast("Copied MCP command"); } },
    ...SUITES.map((s) => ({ label: `Load suite: ${s.name}`, key: s.mode, run: () => { setMode(s.mode); $("prompt-input").value = s.prompts.map((p) => `${p.id} | ${p.prompt}`).join("\n"); updateCost(); $("prompt-input").focus(); } })),
  ];

  function openCmdK() {
    $("cmdk-input").value = "";
    renderCmdK();
    $("cmdk-modal").classList.remove("hidden");
    $("cmdk-input").focus();
  }
  function renderCmdK() {
    const q = ($("cmdk-input").value || "").trim().toLowerCase();
    const list = COMMANDS.filter((c) => !q || c.label.toLowerCase().includes(q));
    $("cmdk-list").innerHTML = list.map((c, i) => `<div class="cmdk-item" data-ci="${i}"><span>${esc(c.label)}</span><kbd>${esc(c.key)}</kbd></div>`).join("");
    $("cmdk-list").querySelectorAll("[data-ci]").forEach((el) => {
      el.onclick = () => { $("cmdk-modal").classList.add("hidden"); list[Number(el.dataset.ci)].run(); };
    });
  }

  function openKeysModal() {
    $("keys-form").innerHTML = KEY_FIELDS.map((k) => {
      const val = S.keys[k] || "";
      const mask = val ? (k.includes("KEY") || k.includes("TOKEN") ? `${val.slice(0, 4)}…${val.slice(-4)}` : val) : "";
      return `<label class="key-row"><div class="key-row-top"><span>${esc(k)}</span><span style="color:${val ? "var(--ok)" : "var(--fg-3)"}">${val ? esc(mask) : "unset"}</span></div><input data-key-var="${esc(k)}" type="${k.includes("KEY") || k.includes("TOKEN") ? "password" : "text"}" placeholder="${val ? "Keep current" : "Paste key…"}"></label>`;
    }).join("");
    $("keys-modal").classList.remove("hidden");
  }

  async function init() {
    updateKeyIndicator();
    setMode("t2i");
    renderStarters();
    renderAll();

    $("btn-home").onclick = () => { S.activeSessionId = null; setStage("stream"); renderAll(); };
    $("btn-new-thread").onclick = $("btn-home").onclick;
    $("btn-cmdk").onclick = openCmdK;
    $("cmdk-input").oninput = renderCmdK;
    $("btn-toggle-inspector").onclick = () => { $("workbench").classList.toggle("no-inspector"); $("btn-toggle-inspector").classList.toggle("active"); };
    $("stage-tabs").querySelectorAll("[data-stage]").forEach((b) => (b.onclick = () => setStage(b.dataset.stage)));
    $("mode-switch").querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
    $("speed-switch").querySelectorAll("[data-speed]").forEach((b) => (b.onclick = () => {
      S.speed = b.dataset.speed;
      $("speed-switch").querySelectorAll("[data-speed]").forEach((x) => x.classList.toggle("active", x === b));
      toast(`Speed tier: ${b.textContent}`);
    }));
    $("btn-model-trigger").onclick = (e) => { e.stopPropagation(); $("opts-popover").classList.add("hidden"); $("model-popover").classList.toggle("hidden"); if (!$("model-popover").classList.contains("hidden")) $("model-search").focus(); };
    $("btn-opts-trigger").onclick = (e) => { e.stopPropagation(); $("model-popover").classList.add("hidden"); $("opts-popover").classList.toggle("hidden"); };
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#model-popover") && !e.target.closest("#btn-model-trigger")) $("model-popover").classList.add("hidden");
      if (!e.target.closest("#opts-popover") && !e.target.closest("#btn-opts-trigger")) $("opts-popover").classList.add("hidden");
    });
    $("model-search").oninput = renderPopoverList;
    $("btn-sync-models").onclick = () => discoverLiveModels(true, true);
    $("btn-custom-toggle").onclick = () => $("custom-form").classList.toggle("hidden");
    $("btn-add-custom").onclick = () => {
      const backend = $("ct-backend").value, pipeline = $("ct-pipeline").value.trim() || backend, label = $("ct-label").value.trim() || pipeline;
      S.selectedTargets.push({ id: `${backend}-${Date.now().toString(36)}`, label, backend, pipeline, cost: 0.04, env: envForBackend(backend), config: { pipeline } });
      renderModelTrigger(); renderPopoverList(); updateCost(); toast(`Added ${label}`);
    };
    $("prompt-input").oninput = () => {
      $("prompt-input").style.height = "auto";
      $("prompt-input").style.height = Math.min(180, $("prompt-input").scrollHeight) + "px";
      updateCost();
    };
    $("run-seeds").oninput = updateCost;
    $("btn-send").onclick = () => runEvaluation();
    $("btn-keys").onclick = openKeysModal;
    $("btn-mcp").onclick = () => $("mcp-modal").classList.remove("hidden");
    $("btn-copy-mcp").onclick = async () => { await navigator.clipboard.writeText($("mcp-cmd").textContent); toast("Copied MCP command"); };
    $("btn-save-keys").onclick = async () => {
      $("keys-form").querySelectorAll("[data-key-var]").forEach((i) => { if (i.value.trim()) S.keys[i.dataset.keyVar] = i.value.trim(); });
      localStorage.setItem(LS_KEYS, JSON.stringify(S.keys));
      updateKeyIndicator();
      if (S.selectedTargets.every((t) => t.backend === "demo")) {
        S.selectedTargets = pickDefaultTargets(S.mode);
      }
      renderModelTrigger(); renderPopoverList(); updateCost();
      $("keys-modal").classList.add("hidden");
      toast("Keys saved · syncing live models…");
      const live = await discoverLiveModels(true, false);
      const labels = S.selectedTargets.map((t) => t.label).join(", ");
      toast(live.length ? `Synced ${live.length} live models · ready: ${labels}` : `Keys saved · ready: ${labels}`);
    };
    $("btn-clear-keys").onclick = () => { S.keys = {}; S.liveModels = []; rebuildPresets(); localStorage.removeItem(LS_KEYS); updateKeyIndicator(); renderPopoverList(); openKeysModal(); toast("Cleared"); };
    $("btn-clear-sessions").onclick = () => { S.sessions = []; S.activeSessionId = null; saveSessions(); renderAll(); };
    $("btn-upload-source").onclick = () => $("source-file-input").click();
    $("btn-sample-source").onclick = () => { setEditSource(makeSampleSourceImage()); toast("Sample loaded"); };
    $("source-file-input").onchange = (e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => setEditSource(r.result); r.readAsDataURL(f); };
    $("btn-import").onclick = () => $("import-file-input").click();
    $("import-file-input").onchange = async (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      try { const s = JSON.parse(await f.text()); S.sessions.unshift(s); S.activeSessionId = s.id; saveSessions(); renderAll(); toast("Imported"); } catch { toast("Invalid JSON"); }
    };
    $("btn-save-shared").onclick = () => { if (!S.sharedSession) return; S.sessions.unshift(S.sharedSession); S.sharedSession = null; saveSessions(); renderAll(); toast("Saved"); };
    $("btn-share-top").onclick = () => copyShareLink(S.stage);
    $("btn-share-arena").onclick = () => copyShareLink("arena");
    $("btn-export-json").onclick = exportJson;
    $("btn-run-verify").onclick = runVerifyChecklist;
    $("diff-left").onchange = renderDiffView;
    $("diff-right").onchange = renderDiffView;
    $("diff-prompt").onchange = renderDiffView;
    $("diff-mode").querySelectorAll("[data-dmode]").forEach((b) => (b.onclick = () => {
      S.diffMode = b.dataset.dmode;
      $("diff-mode").querySelectorAll("[data-dmode]").forEach((x) => x.classList.toggle("active", x === b));
      renderDiffView();
    }));
    $("diff-slider").oninput = () => {
      S.diffPos = Number($("diff-slider").value);
      const tw = $("diff-top-wrap"), ln = $("diff-line");
      if (tw) tw.style.clipPath = `inset(0 ${100 - S.diffPos}% 0 0)`;
      if (ln) ln.style.left = `${S.diffPos}%`;
    };
    $("diff-gain").oninput = () => { S.diffGain = Number($("diff-gain").value); renderDiffView(); };
    $("btn-arena-skip").onclick = loadArenaNext;
    document.querySelectorAll("[data-vote]").forEach((b) => (b.onclick = () => submitArenaVote(b.dataset.vote)));
    ["card-prompt", "card-theme", "card-show-scores", "card-show-meta", "card-show-elo"].forEach((id) => ($(id).onchange = renderCardStudio));
    $("btn-dl-canvas").onclick = () => { const a = document.createElement("a"); a.download = `diffeval-${S.activeSessionId || "card"}.png`; a.href = $("card-canvas").toDataURL("image/png"); a.click(); };
    $("btn-copy-md").onclick = async () => { await navigator.clipboard.writeText($("card-md-preview").textContent); toast("Copied Markdown"); };
    $("btn-vid-play").onclick = () => {
      const vids = Array.from(document.querySelectorAll("#turns-container video"));
      S.vidPlaying = !S.vidPlaying; $("btn-vid-play").textContent = S.vidPlaying ? "Pause all" : "Play all";
      vids.forEach((v) => { v.playbackRate = S.vidSpeed; v.loop = $("vid-loop").checked; S.vidPlaying ? v.play().catch(() => {}) : v.pause(); });
    };
    $("btn-vid-restart").onclick = () => { document.querySelectorAll("#turns-container video").forEach((v) => (v.currentTime = 0)); $("vid-scrubber").value = 0; };
    $("vid-scrubber").oninput = () => { const r = Number($("vid-scrubber").value) / 1000; document.querySelectorAll("#turns-container video").forEach((v) => { if (v.duration) v.currentTime = v.duration * r; }); };
    $("vid-speed").querySelectorAll("[data-speed]").forEach((b) => (b.onclick = () => {
      S.vidSpeed = Number(b.dataset.speed);
      $("vid-speed").querySelectorAll(".seg-item").forEach((x) => x.classList.toggle("active", x === b));
      document.querySelectorAll("#turns-container video").forEach((v) => (v.playbackRate = S.vidSpeed));
    }));
    document.querySelectorAll("[data-close]").forEach((el) => (el.onclick = () => $(el.dataset.close).classList.add("hidden")));

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmdK(); }
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && S.stage === "stream") { e.preventDefault(); runEvaluation(); }
      if (e.key === "Escape") { ["cmdk-modal", "keys-modal", "mcp-modal", "lightbox", "model-popover", "opts-popover"].forEach((id) => $(id).classList.add("hidden")); }
      if (!["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        if (S.stage === "arena") {
          if (e.key === "1" || e.key === "ArrowLeft") submitArenaVote("left");
          else if (e.key === "2" || e.key === "ArrowRight") submitArenaVote("right");
          else if (e.key.toLowerCase() === "t") submitArenaVote("tie");
          else if (e.key.toLowerCase() === "b") submitArenaVote("both_bad");
          else if (e.key.toLowerCase() === "s") loadArenaNext();
        } else if (S.stage === "diff" && e.key === " ") {
          e.preventDefault(); S.diffBlink = !S.diffBlink; renderDiffView();
        } else if (e.key.toLowerCase() === "a") setStage("arena");
        else if (e.key.toLowerCase() === "d") setStage("diff");
      }
    });

    if (location.hash.startsWith("#share=")) {
      try {
        const p = await decompressJson(location.hash.slice(7));
        const sess = p.session || p;
        S.sharedSession = sess; S.activeSessionId = sess.id;
        setStage(p.stage === "arena" ? "arena" : "stream");
        renderAll();
      } catch {}
    }
    if (keyForEnv(["OPENAI_API_KEY"]) || keyForEnv(["GEMINI_API_KEY", "GOOGLE_API_KEY"])) {
      discoverLiveModels(true, false);
    }
  }

  init();
})();
