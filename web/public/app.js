(() => {
  const PRESETS_BY_MODE = {
    t2i: [
      { id: "openai-gpt-image-1", label: "GPT Image 1", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-1", env: ["OPENAI_API_KEY"], cost: 0.04 },
      { id: "openai-gpt-image-1-5", label: "GPT Image 1.5", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-1.5", env: ["OPENAI_API_KEY"], cost: 0.042 },
      { id: "google-imagen-4", label: "Imagen 4", provider: "Google", backend: "google", pipeline: "imagen-4.0-generate-001", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.04 },
      { id: "google-gemini-image", label: "Gemini 2.5 Image", provider: "Google", backend: "google", pipeline: "gemini-2.5-flash-image-preview", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.039 },
      { id: "bfl-flux-1-1-pro", label: "FLUX 1.1 Pro", provider: "BFL", backend: "bfl", pipeline: "flux-pro-1.1", env: ["BFL_API_KEY"], cost: 0.04 },
      { id: "bfl-flux-ultra", label: "FLUX Ultra", provider: "BFL", backend: "bfl", pipeline: "flux-pro-1.1-ultra", env: ["BFL_API_KEY"], cost: 0.06 },
      { id: "ideogram-v3", label: "Ideogram v3", provider: "Ideogram", backend: "ideogram", pipeline: "V_3", env: ["IDEOGRAM_API_KEY"], cost: 0.06 },
      { id: "recraft-v3", label: "Recraft v3", provider: "Recraft", backend: "recraft", pipeline: "recraftv3", env: ["RECRAFT_API_KEY"], cost: 0.04 },
      { id: "fal-flux-pro", label: "fal FLUX Pro", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/flux-pro/v1.1", env: ["FAL_KEY"], cost: 0.04 },
      { id: "replicate-flux-pro", label: "Replicate FLUX", provider: "Replicate", backend: "replicate", pipeline: "black-forest-labs/flux-1.1-pro", env: ["REPLICATE_API_TOKEN"], cost: 0.04 },
      { id: "demo-a", label: "Preview A", provider: "No key", backend: "demo", pipeline: "swiss-a", env: [], cost: 0.0 },
      { id: "demo-b", label: "Preview B", provider: "No key", backend: "demo", pipeline: "swiss-b", env: [], cost: 0.0 },
    ],
    edit: [
      { id: "bfl-kontext-pro", label: "FLUX Kontext Pro", provider: "BFL", backend: "bfl", pipeline: "flux-kontext-pro", env: ["BFL_API_KEY"], cost: 0.04 },
      { id: "bfl-kontext-max", label: "FLUX Kontext Max", provider: "BFL", backend: "bfl", pipeline: "flux-kontext-max", env: ["BFL_API_KEY"], cost: 0.08 },
      { id: "openai-gpt-edit", label: "GPT Image Edit", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-1", env: ["OPENAI_API_KEY"], cost: 0.042 },
      { id: "google-gemini-edit", label: "Gemini 2.5 Edit", provider: "Google", backend: "google", pipeline: "gemini-2.5-flash-image-preview", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.039 },
      { id: "fal-kontext", label: "fal Kontext", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/flux-pro/kontext", env: ["FAL_KEY"], cost: 0.04 },
      { id: "fal-qwen-edit", label: "Qwen-Image-Edit", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/qwen-image-edit", env: ["FAL_KEY"], cost: 0.03 },
      { id: "replicate-kontext", label: "Replicate Kontext", provider: "Replicate", backend: "replicate", pipeline: "black-forest-labs/flux-kontext-pro", env: ["REPLICATE_API_TOKEN"], cost: 0.04 },
      { id: "demo-edit-a", label: "Edit Preview A", provider: "No key", backend: "demo", pipeline: "edit-warm", env: [], cost: 0.0 },
      { id: "demo-edit-b", label: "Edit Preview B", provider: "No key", backend: "demo", pipeline: "edit-mono", env: [], cost: 0.0 },
    ],
    video: [
      { id: "google-veo-2", label: "Google Veo 2", provider: "Google", backend: "google", pipeline: "veo-2.0-generate-001", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.35 },
      { id: "google-veo-3", label: "Google Veo 3", provider: "Google", backend: "google", pipeline: "veo-3.0-generate-001", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.45 },
      { id: "fal-kling-21", label: "Kling v2.1 Master", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/kling-video/v2.1/master/text-to-video", env: ["FAL_KEY"], cost: 0.35 },
      { id: "fal-wan-21", label: "Wan 2.1 T2V", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/wan/v2.1/1.3b/text-to-video", env: ["FAL_KEY"], cost: 0.20 },
      { id: "fal-ltx-video", label: "LTX-Video", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/ltx-video", env: ["FAL_KEY"], cost: 0.12 },
      { id: "replicate-ltx", label: "Replicate LTX", provider: "Replicate", backend: "replicate", pipeline: "lightricks/ltx-video", env: ["REPLICATE_API_TOKEN"], cost: 0.15 },
      { id: "demo-vid-a", label: "Video Preview A", provider: "No key", backend: "demo", pipeline: "vid-orbit", env: [], cost: 0.0 },
      { id: "demo-vid-b", label: "Video Preview B", provider: "No key", backend: "demo", pipeline: "vid-grid", env: [], cost: 0.0 },
    ],
  };

  const SUITES_BY_MODE = {
    t2i: [
      { name: "typography", label: "Pack: Typography", prompts: [
        { id: "swiss_poster", prompt: "Minimalist Swiss typographic exhibition poster reading 'DIFFEVAL 2026' in bold black grotesk on warm archival cream paper with a single vermilion circle" },
        { id: "neon_ramen", prompt: "Rainy Tokyo alleyway at night with a glowing neon sign clearly reading 'OPEN 24H RAMEN' above a wooden doorway, wet asphalt reflections, 35mm film" },
      ]},
      { name: "ecommerce", label: "Pack: E-commerce", prompts: [
        { id: "running_shoe", prompt: "Commercial studio product photo of a matte obsidian knit running shoe on wet basalt stone, crisp directional rim light, 85mm lens" },
        { id: "glass_perfume", prompt: "Luxury minimalist amber glass perfume bottle with a brushed brass cap standing on travertine marble, natural caustic light refraction" },
      ]},
      { name: "ui_design", label: "Pack: UI & Icons", prompts: [
        { id: "app_icon", prompt: "Tactile macOS squircle app icon of a minimalist obsidian and titanium optical lens on a pure dark studio background" },
        { id: "isometric_cloud", prompt: "Clean isometric 3D technical illustration of a modular distributed compute cluster on matte dark slate, crisp architectural lighting" },
      ]},
      { name: "brand_logos", label: "Pack: Brand Logos", prompts: [
        { id: "monogram", prompt: "Minimalist monochrome geometric monogram logo combining D and E inside a rounded square, crisp black vector on pure white" },
        { id: "wordmark", prompt: "Ultra-clean minimalist wordmark logo reading 'ORBITAL' in wide-tracked geometric sans-serif typography, black on pure white" },
      ]},
      { name: "photorealism", label: "Pack: Photorealism", prompts: [
        { id: "potter_hands", prompt: "Close-up natural-light documentary photo of an artisan potter's clay-covered hands shaping a stoneware bowl on a spinning wheel, 50mm" },
        { id: "brutalist_water", prompt: "Architectural photo of a serene brutalist concrete pavilion reflected in a still infinity pool surrounded by misty pines at dawn" },
      ]},
      { name: "core", label: "Pack: Core (smoke)", prompts: [
        { id: "red_cube", prompt: "a red cube" },
        { id: "blue_sphere", prompt: "a blue sphere" },
      ]},
    ],
    edit: [
      { name: "studio-edits", label: "Pack: Studio Edits", prompts: [
        { id: "golden_hour", prompt: "Transform the lighting into warm golden-hour sunset with long dramatic shadows while preserving exact subject geometry" },
        { id: "minimal_ad", prompt: "Place the subject on a travertine marble plinth with crisp minimalist luxury studio lighting" },
      ]},
    ],
    video: [
      { name: "video_physics", label: "Pack: Video Physics", prompts: [
        { id: "espresso_pour", prompt: "Slow-motion macro shot of hot golden espresso pouring smoothly into a clear glass cup with swirling crema ripples, morning sunbeams, 24fps" },
        { id: "ocean_cliff", prompt: "Sweeping aerial drone shot gliding over dark volcanic sea cliffs as white ocean waves crash below under overcast dawn light" },
      ]},
    ],
  };

  const QUICK_EXAMPLES = {
    t2i: [
      { label: "Swiss typography poster", text: "swiss_poster | Minimalist Swiss typographic exhibition poster reading 'DIFFEVAL 2026' in bold black grotesk on warm archival cream paper" },
      { label: "Obsidian running shoe", text: "running_shoe | Commercial studio product photo of a matte obsidian knit running shoe on wet dark basalt stone, 85mm editorial lighting" },
      { label: "Titanium lens app icon", text: "app_icon | Tactile macOS squircle app icon of a minimalist obsidian and brushed titanium camera lens on pure dark studio backdrop" },
      { label: "Artisan potter hands", text: "potter_hands | Close-up documentary photo of an artisan potter's clay-covered hands shaping a stoneware bowl on a spinning wheel, 50mm" },
    ],
    edit: [
      { label: "Golden hour lighting", text: "golden_hour | Transform lighting into warm golden-hour sunset with crisp directional shadows while keeping exact subject geometry" },
      { label: "Travertine studio plinth", text: "marble_plinth | Place the subject on a minimalist travertine marble plinth in an architectural daylight studio" },
    ],
    video: [
      { label: "Slow-mo espresso pour", text: "espresso_pour | Slow-motion macro shot of hot espresso pouring smoothly into a clear glass cup with swirling crema ripples, 24fps" },
      { label: "Volcanic cliff drone", text: "ocean_cliff | Sweeping aerial drone shot gliding over dark volcanic sea cliffs as white waves crash below at dawn" },
    ],
  };

  const KEY_FIELDS = [
    "OPENAI_API_KEY", "GEMINI_API_KEY", "BFL_API_KEY", "IDEOGRAM_API_KEY",
    "RECRAFT_API_KEY", "FAL_KEY", "REPLICATE_API_TOKEN", "ANTHROPIC_API_KEY",
    "DIFFEVAL_JUDGE_PROVIDER", "DIFFEVAL_JUDGE_MODEL",
  ];
  const LS_KEYS = "diffeval_studio_keys_v1";
  const LS_SESSIONS = "diffeval_studio_sessions_v1";

  const S = {
    mode: "t2i",
    keys: JSON.parse(localStorage.getItem(LS_KEYS) || "{}"),
    sessions: JSON.parse(localStorage.getItem(LS_SESSIONS) || "[]"),
    sharedSession: null,
    selectedTargets: [],
    fleetFilter: "all",
    editSourceDataUrl: null,
    activeSessionId: null,
    activeSeed: 0,
    tileSize: 280,
    arenaPair: null,
    vidPlaying: false,
    vidSpeed: 1,
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function saveSessions() {
    try { localStorage.setItem(LS_SESSIONS, JSON.stringify(S.sessions.slice(0, 10))); }
    catch { try { localStorage.setItem(LS_SESSIONS, JSON.stringify(S.sessions.slice(0, 3))); } catch {} }
  }

  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function activeSession() {
    if (S.sharedSession && S.activeSessionId === S.sharedSession.id) return S.sharedSession;
    return S.sessions.find((x) => x.id === S.activeSessionId) || null;
  }

  function setView(name) {
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${name}`));
    document.querySelectorAll(".nav-tab").forEach((t) => t.classList.toggle("active", t.dataset.view === name));
    if (name === "arena") loadArenaNext();
    if (name === "card") renderCardStudio();
  }

  function keyForEnv(envList) {
    for (const k of envList || []) if (S.keys[k]?.trim()) return S.keys[k].trim();
    return "";
  }
  function envForBackend(b) {
    return { openai: ["OPENAI_API_KEY"], google: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], bfl: ["BFL_API_KEY"], ideogram: ["IDEOGRAM_API_KEY"], recraft: ["RECRAFT_API_KEY"], fal: ["FAL_KEY"], replicate: ["REPLICATE_API_TOKEN"] }[b] || [];
  }
  function hasKey(envList) {
    if (!envList || !envList.length) return "local";
    return keyForEnv(envList) ? "ok" : "missing";
  }

  function updateKeyBadge() {
    const count = KEY_FIELDS.filter((k) => (k.endsWith("_KEY") || k.endsWith("_TOKEN")) && S.keys[k]?.trim()).length;
    const b = $("keys-badge");
    b.textContent = `${count} set`;
    b.className = `rail-meta ${count > 0 ? "ok" : ""}`;
  }

  function makeSampleSourceImage() {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#121215"; ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = "#1c1c21"; ctx.fillRect(0, 340, 512, 172);
    ctx.strokeStyle = "#27272a"; ctx.beginPath(); ctx.moveTo(0, 340); ctx.lineTo(512, 340); ctx.stroke();
    const g = ctx.createLinearGradient(176, 130, 336, 360);
    g.addColorStop(0, "#e4e4e7"); g.addColorStop(1, "#71717a");
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(176, 146, 160, 212, 18); ctx.fill();
    ctx.strokeStyle = "#a1a1aa"; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(338, 252, 36, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.fillStyle = "#18181b"; ctx.font = "600 16px 'JetBrains Mono', monospace"; ctx.fillText("DIFFEVAL", 214, 260);
    return c.toDataURL("image/png");
  }

  function setEditSource(dataUrl) {
    S.editSourceDataUrl = dataUrl;
    $("edit-source-img").src = dataUrl;
  }

  function setMode(mode) {
    S.mode = mode;
    $("mode-switch").querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
    $("edit-source-box").classList.toggle("hidden", mode !== "edit");
    $("est-unit").textContent = mode === "video" ? "clips" : mode === "edit" ? "edits" : "images";
    $("run-rubric").value = mode === "video"
      ? "prompt_adherence, motion_physics, visual_consistency"
      : mode === "edit"
        ? "edit_accuracy, identity_preservation, visual_quality"
        : "prompt_adherence, text_rendering, style_brand";
    if (mode === "edit" && !S.editSourceDataUrl) setEditSource(makeSampleSourceImage());
    const suites = SUITES_BY_MODE[mode];
    $("suite-select").innerHTML = suites.map((s) => `<option value="${esc(s.name)}">${esc(s.label)}</option>`).join("");
    loadSuiteIntoComposer(suites[0].name);
    const presets = PRESETS_BY_MODE[mode];
    const configured = presets.filter((p) => p.env.length > 0 && hasKey(p.env) === "ok");
    S.selectedTargets = (configured.length ? configured.slice(0, 3) : presets.filter((p) => p.backend === "demo"))
      .map((p) => ({ ...p, config: { pipeline: p.pipeline } }));
    renderFleet();
    renderQuickPrompts();
  }

  function renderQuickPrompts() {
    const items = QUICK_EXAMPLES[S.mode] || [];
    $("quick-prompts").innerHTML = items.map((q, i) => `<button class="qp-btn" data-qp="${i}">${esc(q.label)}</button>`).join("");
    $("quick-prompts").querySelectorAll("[data-qp]").forEach((b) => {
      b.onclick = () => {
        $("run-prompts").value = items[Number(b.dataset.qp)].text;
        updateCostEstimate();
        $("run-prompts").focus();
      };
    });
  }

  function renderFleet() {
    const presets = (PRESETS_BY_MODE[S.mode] || []).filter((p) => S.fleetFilter === "cloud" ? p.env.length > 0 : S.fleetFilter === "demo" ? p.env.length === 0 : true);
    const selIds = new Set(S.selectedTargets.map((t) => t.id));
    $("preset-grid").innerHTML = presets.map((p) => {
      const kState = hasKey(p.env);
      const costStr = p.cost > 0 ? `$${p.cost.toFixed(2)}` : "free";
      return `<div class="fleet-item ${selIds.has(p.id) ? "selected" : ""}" data-preset="${esc(p.id)}" title="${esc(p.pipeline)}">
        <div class="fleet-item-left">
          <div class="fleet-name">${esc(p.label)}</div>
          <div class="fleet-sub">${esc(p.provider)} · ${costStr}</div>
        </div>
        <span class="dot ${kState}"></span>
      </div>`;
    }).join("");
    $("preset-grid").querySelectorAll(".fleet-item").forEach((el) => (el.onclick = () => togglePreset(el.dataset.preset)));
    renderSelectedChips();
    updateCostEstimate();
  }

  function togglePreset(id) {
    const idx = S.selectedTargets.findIndex((t) => t.id === id);
    if (idx >= 0) S.selectedTargets.splice(idx, 1);
    else {
      const p = (PRESETS_BY_MODE[S.mode] || []).find((x) => x.id === id);
      if (p) S.selectedTargets.push({ ...p, config: { pipeline: p.pipeline } });
    }
    renderFleet();
  }

  function renderSelectedChips() {
    $("selected-chips").innerHTML = S.selectedTargets.map((t, i) =>
      `<span class="mchip" data-rm="${i}"><span class="dot ${hasKey(t.env)}"></span>${esc(t.label)} <span class="mchip-x">×</span></span>`
    ).join("");
    $("selected-chips").querySelectorAll("[data-rm]").forEach((el) => {
      el.onclick = () => { S.selectedTargets.splice(Number(el.dataset.rm), 1); renderFleet(); };
    });
  }

  function parsePromptsInput() {
    return $("run-prompts").value.split("\n").map((l) => l.trim()).filter(Boolean).map((line, i) => {
      const bar = line.indexOf("|");
      return bar > 0 && bar < 36 ? { id: line.slice(0, bar).trim(), prompt: line.slice(bar + 1).trim() } : { id: `prompt_${i + 1}`, prompt: line };
    });
  }
  function parseSeedsInput() {
    return $("run-seeds").value.split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => !Number.isNaN(n));
  }
  function updateCostEstimate() {
    const nPrompts = parsePromptsInput().length, nSeeds = Math.max(1, parseSeedsInput().length);
    $("est-images").textContent = nPrompts * nSeeds * S.selectedTargets.length;
    const cost = S.selectedTargets.reduce((sum, t) => sum + (Number(t.cost) || 0) * nPrompts * nSeeds, 0);
    $("est-cost").textContent = `$${cost.toFixed(3)}`;
  }

  function loadSuiteIntoComposer(name) {
    const s = (SUITES_BY_MODE[S.mode] || []).find((x) => x.name === name);
    if (!s) return;
    $("run-name").value = s.name;
    $("run-prompts").value = s.prompts.map((p) => `${p.id} | ${p.prompt}`).join("\n");
    updateCostEstimate();
  }

  // ---- TASTEFUL MONOCHROME / SWISS BROWSER PREVIEWS (WHEN NO API KEYS SET) ----
  function renderDemoImage(prompt, seed, variant) {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    const isB = variant.endsWith("b");
    ctx.fillStyle = isB ? "#121215" : "#f4f2ec";
    ctx.fillRect(0, 0, 512, 512);
    // Crisp architectural Swiss grid
    ctx.strokeStyle = isB ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
    ctx.lineWidth = 1;
    for (let x = 64; x < 512; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke(); }
    for (let y = 64; y < 512; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }
    // Editorial geometric focal composition
    ctx.fillStyle = isB ? "#fafafa" : "#111113";
    ctx.beginPath();
    if (isB) { ctx.roundRect(128, 128, 256, 256, 20); ctx.fill(); ctx.fillStyle = "#121215"; ctx.beginPath(); ctx.arc(256, 256, 68, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.arc(286, 214, 92, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(198, 276, 42, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = isB ? "#a1a1aa" : "#52525b";
    ctx.font = "500 11px 'JetBrains Mono', monospace";
    ctx.fillText(`PREVIEW (${variant.toUpperCase()}) · ADD API KEYS FOR LIVE MODELS`, 32, 42);
    ctx.fillStyle = isB ? "#fafafa" : "#111113";
    ctx.font = "600 15px Inter, sans-serif";
    ctx.fillText(prompt.slice(0, 48), 32, 468);
    return c.toDataURL("image/jpeg", 0.9);
  }

  async function renderDemoEdit(sourceUrl, prompt, variant) {
    const im = await new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = sourceUrl; });
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    ctx.filter = variant === "edit-warm" ? "contrast(1.08) sepia(0.24) brightness(1.04)" : "grayscale(1) contrast(1.22)";
    ctx.drawImage(im, 0, 0, 512, 512);
    ctx.filter = "none";
    ctx.fillStyle = "rgba(9,9,11,0.78)"; ctx.fillRect(0, 464, 512, 48);
    ctx.fillStyle = "#fafafa"; ctx.font = "500 11.5px 'JetBrains Mono', monospace";
    ctx.fillText(`PREVIEW · ${prompt.slice(0, 46)}`, 18, 492);
    return c.toDataURL("image/jpeg", 0.9);
  }

  async function renderDemoVideo(prompt, variant) {
    const c = document.createElement("canvas");
    c.width = 480; c.height = 270;
    const ctx = c.getContext("2d");
    const hasRec = typeof MediaRecorder !== "undefined" && typeof c.captureStream === "function";
    const drawFrame = (t) => {
      ctx.fillStyle = "#0d0d10"; ctx.fillRect(0, 0, 480, 270);
      ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 1;
      for (let x = 40; x < 480; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 270); ctx.stroke(); }
      ctx.strokeStyle = "#fafafa"; ctx.lineWidth = 1.5;
      if (variant === "vid-orbit") {
        const a = t * Math.PI * 2;
        ctx.beginPath(); ctx.ellipse(240, 135, 96, 44, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#fafafa";
        ctx.beginPath(); ctx.arc(240 + Math.cos(a) * 96, 135 + Math.sin(a) * 44, 9, 0, Math.PI * 2); ctx.fill();
      } else {
        for (let i = 0; i < 9; i++) {
          const h = 24 + Math.abs(Math.sin(t * Math.PI * 2 + i * 0.55)) * 78;
          ctx.fillStyle = i % 2 === 0 ? "#fafafa" : "#52525b";
          ctx.fillRect(104 + i * 32, 135 - h / 2, 14, h);
        }
      }
      ctx.fillStyle = "#71717a"; ctx.font = "500 11px 'JetBrains Mono', monospace";
      ctx.fillText(`PREVIEW · ${(t * 3).toFixed(2)}s`, 18, 26);
      ctx.fillStyle = "#d4d4d8"; ctx.fillText(prompt.slice(0, 56), 18, 250);
    };
    drawFrame(0.35);
    const poster = c.toDataURL("image/jpeg", 0.86);
    if (!hasRec) return { url: poster, poster, isVideo: false };
    const stream = c.captureStream(24);
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 900000 });
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    const done = new Promise((res) => (rec.onstop = () => res(URL.createObjectURL(new Blob(chunks, { type: mime })))));
    rec.start();
    for (let f = 0; f < 48; f++) { drawFrame(f / 48); await new Promise((r) => setTimeout(r, 30)); }
    rec.stop();
    return { url: await done, poster, isVideo: true };
  }

  function resolveJudgeCfg() {
    const explicit = (S.keys.DIFFEVAL_JUDGE_PROVIDER || "").trim().toLowerCase();
    const order = explicit ? [explicit] : ["openai", "google", "anthropic"];
    const map = { openai: ["OPENAI_API_KEY"], google: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], anthropic: ["ANTHROPIC_API_KEY"] };
    for (const prov of order) {
      const key = keyForEnv(map[prov]);
      if (key) return { provider: prov, model: S.keys.DIFFEVAL_JUDGE_MODEL || undefined, api_key: key };
    }
    return null;
  }

  async function runOneVideoCloud(m, pr, aspect, api_key, cost) {
    const t0 = performance.now();
    const startRes = await fetch("/api/video", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "start", backend: m.backend, model: m.pipeline, prompt: pr.prompt, aspect_ratio: aspect, api_key }),
    });
    const started = await startRes.json();
    if (!startRes.ok) throw new Error(started.error || `HTTP ${startRes.status}`);
    let job = started.job;
    for (let i = 0; i < 90; i++) {
      await new Promise((r) => setTimeout(r, 3000));
      const pollRes = await fetch("/api/video", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "poll", job, api_key, cost_per_image: cost }),
      });
      const polled = await pollRes.json();
      if (!pollRes.ok) throw new Error(polled.error || `HTTP ${pollRes.status}`);
      if (polled.status === "done") return { url: polled.video_url, isVideo: true, latency_s: Number(((performance.now() - t0) / 1000).toFixed(2)), cost_usd: polled.cost_usd };
      job = polled.job;
    }
    throw new Error("Video generation timed out");
  }

  async function launchParallelRun() {
    const prompts = parsePromptsInput();
    if (!prompts.length) return toast("Add at least one prompt.");
    if (!S.selectedTargets.length) return toast("Select at least one model.");
    if (S.mode === "edit" && !S.editSourceDataUrl) return toast("Upload or pick a source image.");
    const seeds = parseSeedsInput().length ? parseSeedsInput() : [0];
    const [width, height] = $("run-res").value.split("x").map(Number);
    const aspect = width > height ? "16:9" : height > width ? "9:16" : "1:1";
    const brief = $("run-brief").value.trim() || null;
    const criteria = $("run-rubric").value.split(",").map((s) => s.trim()).filter(Boolean);
    const wantJudge = $("enable-vlm-judge").checked;
    const judgeCfg = wantJudge ? resolveJudgeCfg() : null;

    const sid = `${new Date().toISOString().replace(/[-:T.]/g, "").slice(0, 14)}-${($("run-name").value.trim() || "run").replace(/[^a-zA-Z0-9_-]+/g, "-")}`;
    const sess = {
      id: sid, mode: S.mode, created_at: new Date().toISOString(), status: "running",
      source_image: S.mode === "edit" ? S.editSourceDataUrl : null,
      suite: { name: $("run-name").value.trim() || "run", width, height, prompts },
      seeds, brief, criteria, votes: [],
      models: S.selectedTargets.map((t) => ({ id: t.id, label: t.label, backend: t.backend, pipeline: t.pipeline, cost: t.cost, status: "running", error: null, samples: {}, telemetry: {}, vlm: null })),
    };
    S.sharedSession = null;
    S.sessions.unshift(sess);
    S.activeSessionId = sid;
    S.activeSeed = seeds[0];
    saveSessions(); renderSessionsList(); setView("grid"); renderGridView();

    await Promise.all(sess.models.map(async (m, idx) => {
      const target = S.selectedTargets[idx];
      const lats = [], costs = [], vlmSamples = [];
      try {
        const jobs = [];
        for (const seed of seeds) for (const pr of prompts) jobs.push({ seed, pr });
        await Promise.all(jobs.map(async ({ seed, pr }) => {
          const key = `${pr.id}|${seed}`;
          let sp = null;
          if (sess.mode === "video") {
            if (m.backend === "demo") {
              const t0 = performance.now();
              const dv = await renderDemoVideo(pr.prompt, m.pipeline || m.id);
              sp = { url: dv.url, poster: dv.poster, isVideo: dv.isVideo, latency_s: Number(((performance.now() - t0) / 1000).toFixed(2)), cost_usd: 0.0, vlm: null };
            } else {
              const api_key = keyForEnv(envForBackend(m.backend));
              if (!api_key) throw new Error(`Missing ${envForBackend(m.backend).join(" / ")} in API keys`);
              sp = { ...(await runOneVideoCloud(m, pr, aspect, api_key, target.cost)), vlm: null };
            }
          } else if (sess.mode === "edit") {
            if (m.backend === "demo") {
              const t0 = performance.now();
              await new Promise((r) => setTimeout(r, 180 + Math.random() * 180));
              sp = { url: await renderDemoEdit(sess.source_image, pr.prompt, m.pipeline || "edit-warm"), latency_s: Number(((performance.now() - t0) / 1000).toFixed(3)), cost_usd: 0.0, vlm: null };
            } else {
              const api_key = keyForEnv(envForBackend(m.backend));
              if (!api_key) throw new Error(`Missing ${envForBackend(m.backend).join(" / ")} in API keys`);
              const res = await fetch("/api/edit", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ backend: m.backend, model: m.pipeline, prompt: pr.prompt, input_image_data_url: sess.source_image, width, height, seed, api_key }),
              });
              const data = await res.json();
              if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
              sp = { url: data.image_data_url, latency_s: data.latency_s, cost_usd: data.cost_usd, vlm: null };
            }
          } else {
            if (m.backend === "demo") {
              const t0 = performance.now();
              await new Promise((r) => setTimeout(r, 160 + Math.random() * 200));
              sp = { url: renderDemoImage(pr.prompt, seed, m.pipeline || m.id), latency_s: Number(((performance.now() - t0) / 1000).toFixed(3)), cost_usd: 0.0, vlm: null };
            } else {
              const api_key = keyForEnv(envForBackend(m.backend));
              if (!api_key) throw new Error(`Missing ${envForBackend(m.backend).join(" / ")} in API keys`);
              const res = await fetch("/api/generate", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ backend: m.backend, model: m.pipeline, prompt: pr.prompt, width, height, seed, api_key, ...(target.config || {}) }),
              });
              const data = await res.json();
              if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
              sp = { url: data.image_data_url, latency_s: data.latency_s, cost_usd: data.cost_usd, vlm: null };
            }
          }
          m.samples[key] = sp; lats.push(sp.latency_s); costs.push(sp.cost_usd);
          renderGridView();
          const judgeImg = sp.isVideo ? sp.poster : sp.url;
          if (wantJudge && judgeCfg && judgeImg && judgeImg.startsWith("data:")) {
            const jRes = await fetch("/api/judge", {
              method: "POST", headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...judgeCfg, prompt: pr.prompt, brief, criteria, image_data_url: judgeImg }),
            });
            const jData = await jRes.json();
            if (jRes.ok) { sp.vlm = jData; vlmSamples.push(jData); renderGridView(); }
          }
        }));
        m.telemetry = {
          num_images: lats.length,
          mean_latency_s: lats.length ? lats.reduce((a, b) => a + b, 0) / lats.length : null,
          cost_per_image_usd: costs.length ? costs.reduce((a, b) => a + b, 0) / costs.length : null,
          total_cost_usd: costs.length ? costs.reduce((a, b) => a + b, 0) : null,
        };
        if (wantJudge) {
          if (!judgeCfg) m.vlm = { status: "skipped", reason: "No VLM judge API key set" };
          else if (vlmSamples.length) {
            const by_criterion = {};
            for (const c of criteria) {
              const vals = vlmSamples.map((x) => x.criteria?.[c]).filter((v) => v != null);
              by_criterion[c] = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
            }
            m.vlm = { status: "ok", mean: vlmSamples.reduce((a, b) => a + b.overall, 0) / vlmSamples.length, by_criterion };
          }
        }
        m.status = "done";
      } catch (err) {
        m.status = "error"; m.error = err.message || String(err);
      }
      renderGridView(); saveSessions();
    }));

    sess.status = sess.models.some((m) => m.status === "done") ? "done" : "error";
    saveSessions(); renderSessionsList(); renderGridView();
    toast("Run complete");
  }

  // ---- SYNCED VIDEO CONTROLS ----
  function allGridVideos() { return Array.from(document.querySelectorAll("#image-matrix video")); }
  function syncPlayToggle() {
    const vids = allGridVideos();
    if (!vids.length) return;
    S.vidPlaying = !S.vidPlaying;
    $("btn-vid-play").textContent = S.vidPlaying ? "Pause all" : "Play all";
    vids.forEach((v) => { v.playbackRate = S.vidSpeed; v.loop = $("vid-loop").checked; S.vidPlaying ? v.play().catch(() => {}) : v.pause(); });
  }
  function syncRestart() {
    allGridVideos().forEach((v) => { v.currentTime = 0; });
    $("vid-scrubber").value = 0; $("vid-time").textContent = "0.0s";
  }

  // ---- SHAREABLE URL (#share=...) & JSON EXPORT ----
  async function downscaleThumb(dataUrl, maxSide = 220) {
    if (!dataUrl || !dataUrl.startsWith("data:image")) return dataUrl;
    const im = await new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = dataUrl; });
    if (!im) return dataUrl;
    const scale = Math.min(1, maxSide / Math.max(im.width, im.height));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(im.width * scale)); c.height = Math.max(1, Math.round(im.height * scale));
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.68);
  }
  async function compressJson(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    let bytes = raw;
    if (typeof CompressionStream !== "undefined") {
      const cs = new CompressionStream("gzip");
      const w = cs.writable.getWriter(); w.write(raw); w.close();
      bytes = new Uint8Array(await new Response(cs.readable).arrayBuffer());
    }
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  async function decompressJson(b64u) {
    const b64 = b64u.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64u.length + 3) % 4);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    if (typeof DecompressionStream !== "undefined" && bytes[0] === 0x1f && bytes[1] === 0x8b) {
      const ds = new DecompressionStream("gzip");
      const w = ds.writable.getWriter(); w.write(bytes); w.close();
      return JSON.parse(await new Response(ds.readable).text());
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  async function copyShareLink(targetTab = "grid") {
    const sess = activeSession();
    if (!sess) return toast("No active run to share");
    const compact = {
      id: sess.id, mode: sess.mode || "t2i", created_at: sess.created_at, status: sess.status,
      source_image: sess.source_image ? await downscaleThumb(sess.source_image, 200) : null,
      suite: sess.suite, seeds: sess.seeds, brief: sess.brief, criteria: sess.criteria, votes: sess.votes || [],
      models: await Promise.all(sess.models.map(async (m) => {
        const samples = {};
        for (const [k, sp] of Object.entries(m.samples || {})) {
          const shareUrl = sp.url?.startsWith("blob:") ? await downscaleThumb(sp.poster, 220) : (sp.url?.startsWith("data:image") ? await downscaleThumb(sp.url, 220) : sp.url);
          samples[k] = { url: shareUrl, poster: sp.poster ? await downscaleThumb(sp.poster, 220) : null, isVideo: sp.isVideo && !sp.url?.startsWith("blob:"), latency_s: sp.latency_s, cost_usd: sp.cost_usd, vlm: sp.vlm };
        }
        return { id: m.id, label: m.label, backend: m.backend, pipeline: m.pipeline, status: m.status, error: m.error, telemetry: m.telemetry, vlm: m.vlm, samples };
      })),
    };
    const token = await compressJson({ tab: targetTab, session: compact });
    const url = `${location.origin}${location.pathname}#share=${token}`;
    if (url.length > 60000) { exportSessionJson(); return toast("Exported .diffeval.json snapshot"); }
    await navigator.clipboard.writeText(url);
    history.replaceState(null, "", `#share=${token}`);
    toast(targetTab === "arena" ? "Copied Blind Arena link" : "Copied shareable link");
  }

  function exportSessionJson() {
    const sess = activeSession();
    if (!sess) return;
    const a = document.createElement("a");
    a.download = `${sess.id}.diffeval.json`;
    a.href = URL.createObjectURL(new Blob([JSON.stringify(sess, null, 2)], { type: "application/json" }));
    a.click();
    toast("Exported .diffeval.json");
  }

  async function tryLoadFromHash() {
    if (!location.hash.startsWith("#share=")) return false;
    try {
      const payload = await decompressJson(location.hash.slice(7));
      const sess = payload.session || payload;
      S.sharedSession = sess; S.activeSessionId = sess.id; S.activeSeed = (sess.seeds || [0])[0];
      renderSessionsList(); setView(payload.tab === "arena" ? "arena" : "grid"); renderGridView();
      toast("Loaded shared session");
      return true;
    } catch { return false; }
  }

  // ---- ELO, SIDEBAR, GRID, ARENA, EXPORT ----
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
    return Object.values(rows).map((r) => ({ ...r, elo: Number(r.elo.toFixed(1)), win_rate: r.matches ? r.wins / r.matches : null }))
      .sort((a, b) => b.elo - a.elo || b.wins - a.wins);
  }

  function renderSessionsList() {
    $("session-list").innerHTML = S.sessions.map((s) => `
      <div class="session-item ${s.id === S.activeSessionId ? "active" : ""}" data-sid="${esc(s.id)}">
        <div class="session-item-top">
          <span>${esc(s.suite?.name || s.id)}</span>
          <span class="dot ${s.status === "done" ? "ok" : s.status === "error" ? "err" : "warn"}"></span>
        </div>
        <div class="session-item-sub">${esc(s.mode || "t2i")} · ${s.models.length} models · ${s.suite.prompts.length}p</div>
      </div>`).join("") || `<div class="muted" style="padding:8px;font-size:12px">No runs yet</div>`;
    $("session-list").querySelectorAll(".session-item").forEach((el) => {
      el.onclick = () => {
        S.activeSessionId = el.dataset.sid;
        const s = activeSession(); S.activeSeed = (s?.seeds || [0])[0];
        renderSessionsList(); setView("grid"); renderGridView();
      };
    });
  }

  function renderGridView() {
    const sess = activeSession();
    if (!sess) { $("grid-empty").classList.remove("hidden"); $("grid-content").classList.add("hidden"); return; }
    $("grid-empty").classList.add("hidden"); $("grid-content").classList.remove("hidden");
    const isShared = Boolean(S.sharedSession && sess.id === S.sharedSession.id && !S.sessions.some((x) => x.id === sess.id));
    $("shared-banner").classList.toggle("hidden", !isShared);
    const isVideo = sess.mode === "video";
    $("video-sync-bar").classList.toggle("hidden", !isVideo);
    $("matrix-heading").textContent = isVideo ? "Synced video outputs" : sess.mode === "edit" ? "Image edits" : "Outputs";
    $("workspace-title").textContent = sess.suite.name;
    $("workspace-meta").textContent = `${(sess.mode || "t2i").toUpperCase()} · ${sess.models.length} models · ${sess.suite.prompts.length} prompts`;

    const eloMap = Object.fromEntries(computeElo(sess).map((r) => [r.model_id, r]));
    $("live-status-strip").innerHTML = sess.models.map((m) =>
      `<span class="status-tag" title="${esc(m.error || "")}"><span class="dot ${m.status === "done" ? "ok" : m.status === "error" ? "err" : "warn"}"></span>${esc(m.label)}</span>`
    ).join("");

    const vlmOk = sess.models.filter((m) => m.vlm?.status === "ok").map((m) => m.vlm.mean);
    const bestVlm = vlmOk.length ? Math.max(...vlmOk) : null;
    $("scorecard-table").innerHTML = `<thead><tr><th>Model</th><th>Status</th><th>vlm_judge</th><th>Latency</th><th>Cost / unit</th><th>Total</th><th>Elo</th></tr></thead><tbody>` +
      sess.models.map((m) => {
        const tel = m.telemetry || {};
        let vlmCell = `<td class="num">—</td>`;
        if (m.vlm?.status === "skipped") vlmCell = `<td class="num" title="${esc(m.vlm.reason)}"><span class="dot warn" style="display:inline-block;margin-right:6px"></span>skipped</td>`;
        else if (m.vlm?.status === "ok") {
          const best = bestVlm != null && Math.abs(m.vlm.mean - bestVlm) < 1e-6;
          const sub = Object.entries(m.vlm.by_criterion || {}).filter(([, v]) => v != null).map(([k, v]) => `${k.slice(0, 4)}:${v.toFixed(2)}`).join(" ");
          vlmCell = `<td class="num ${best ? "best" : ""}">${m.vlm.mean.toFixed(3)}<span class="sub-line">${esc(sub)}</span></td>`;
        }
        const elo = eloMap[m.id]?.matches ? `${eloMap[m.id].elo} (${eloMap[m.id].wins}–${eloMap[m.id].losses})` : "—";
        return `<tr>
          <td><strong>${esc(m.label)}</strong><span class="sub-line">${esc(m.backend)}</span></td>
          <td class="num" title="${esc(m.error || "")}"><span class="dot ${m.status === "done" ? "ok" : m.status === "error" ? "err" : "warn"}" style="display:inline-block;margin-right:6px"></span>${esc(m.status)}</td>
          ${vlmCell}
          <td class="num">${tel.mean_latency_s != null ? `${tel.mean_latency_s.toFixed(2)}s` : "—"}</td>
          <td class="num">${tel.cost_per_image_usd != null ? `$${tel.cost_per_image_usd.toFixed(4)}` : "—"}</td>
          <td class="num">${tel.total_cost_usd != null ? `$${tel.total_cost_usd.toFixed(4)}` : "—"}</td>
          <td class="num">${esc(elo)}</td>
        </tr>`;
      }).join("") + `</tbody>`;

    $("seed-tabs").innerHTML = sess.seeds.map((sd) => `<button class="mini-tab ${Number(sd) === Number(S.activeSeed) ? "active" : ""}" data-seed="${sd}">seed ${sd}</button>`).join("");
    $("seed-tabs").querySelectorAll("[data-seed]").forEach((b) => (b.onclick = () => { S.activeSeed = Number(b.dataset.seed); renderGridView(); }));

    $("image-matrix").style.setProperty("--tile-size", `${S.tileSize}px`);
    $("image-matrix").innerHTML = sess.suite.prompts.map((pr) => {
      const sourceTile = sess.mode === "edit" && sess.source_image ? `<div class="tile source">
        <div class="tile-media"><img src="${sess.source_image}" alt="Original"></div>
        <div class="tile-foot"><span class="tile-name">Original</span><span class="tile-meta">input</span></div>
      </div>` : "";
      const tiles = sess.models.map((m) => {
        const sp = m.samples[`${pr.id}|${S.activeSeed}`];
        let media = `<div class="tile-empty">${m.status === "error" ? esc((m.error || "error").slice(0, 72)) : "Generating…"}</div>`;
        if (sp?.url) media = sp.isVideo ? `<video src="${sp.url}" poster="${sp.poster || ""}" muted playsinline loop></video>` : `<img src="${sp.url}" alt="${esc(m.label)}">`;
        const meta = [sp?.vlm ? `vlm ${sp.vlm.overall.toFixed(2)}` : null, sp?.latency_s != null ? `${sp.latency_s.toFixed(2)}s` : null, sp?.cost_usd != null ? `$${sp.cost_usd.toFixed(3)}` : null].filter(Boolean).join(" · ");
        return `<div class="tile" data-lb-model="${esc(m.id)}" data-lb-prompt="${esc(pr.id)}">
          <div class="tile-media">${media}</div>
          <div class="tile-foot"><span class="tile-name">${esc(m.label)}</span><span class="tile-meta">${esc(meta || m.backend)}</span></div>
        </div>`;
      }).join("");
      return `<div><div class="prompt-head"><span class="prompt-id">${esc(pr.id)}</span><span class="prompt-body">${esc(pr.prompt)}</span></div><div class="tile-strip">${sourceTile}${tiles}</div></div>`;
    }).join("");
    $("image-matrix").querySelectorAll("[data-lb-model]").forEach((el) => (el.onclick = () => openLightbox(el.dataset.lbModel, el.dataset.lbPrompt)));
    const firstVid = allGridVideos()[0];
    if (firstVid) {
      firstVid.ontimeupdate = () => {
        if (firstVid.duration) {
          $("vid-scrubber").value = Math.round((firstVid.currentTime / firstVid.duration) * 1000);
          $("vid-time").textContent = `${firstVid.currentTime.toFixed(1)}s / ${firstVid.duration.toFixed(1)}s`;
        }
      };
    }
  }

  function openLightbox(modelId, promptId) {
    const sess = activeSession();
    const m = sess?.models.find((x) => x.id === modelId), pr = sess?.suite.prompts.find((x) => x.id === promptId);
    const sp = m?.samples[`${promptId}|${S.activeSeed}`];
    if (!sp?.url) return;
    $("lb-title").textContent = `${m.label} / ${pr.id} (seed ${S.activeSeed})`;
    $("lb-media").innerHTML = sp.isVideo ? `<video src="${sp.url}" controls autoplay loop></video>` : `<img src="${sp.url}" alt="${esc(m.label)}">`;
    const crit = sp.vlm ? `<div><div class="muted" style="font-size:11px;margin-bottom:4px">VLM JUDGE</div><div class="mono">${sp.vlm.overall.toFixed(3)} · ${Object.entries(sp.vlm.criteria || {}).map(([k, v]) => `${k}:${v == null ? "n/a" : v.toFixed(2)}`).join(" ")}</div><p class="muted" style="margin:6px 0 0;font-size:12.5px">${esc(sp.vlm.rationale || "")}</p></div>` : "";
    $("lb-details").innerHTML = `<div><div class="muted" style="font-size:11px;margin-bottom:4px">PROMPT</div><div>${esc(pr.prompt)}</div></div><div class="mono muted">backend: ${esc(m.backend)}<br>latency: ${sp.latency_s != null ? sp.latency_s.toFixed(2) + "s" : "—"}<br>cost: ${sp.cost_usd != null ? "$" + sp.cost_usd.toFixed(4) : "—"}</div>${crit}`;
    $("lightbox").classList.remove("hidden");
  }

  function loadArenaNext() {
    const sess = activeSession();
    const done = (sess?.models || []).filter((m) => m.status === "done");
    if (!sess || done.length < 2) { $("arena-empty").classList.remove("hidden"); $("arena-content").classList.add("hidden"); return; }
    $("arena-empty").classList.add("hidden"); $("arena-content").classList.remove("hidden");
    $("arena-source-strip").classList.toggle("hidden", !(sess.mode === "edit" && sess.source_image));
    if (sess.source_image) $("arena-source-thumb").src = sess.source_image;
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
    $("arena-prompt-box").innerHTML = `<span class="mono muted">${esc(pid)} · seed ${sd}</span><div style="margin-top:4px">${esc(pr?.prompt || "")}</div>`;
    const mediaHtml = (sp) => sp?.isVideo ? `<video src="${sp.url}" autoplay muted loop playsinline controls></video>` : `<img src="${sp?.url || ""}" alt="Candidate">`;
    $("arena-left-media").innerHTML = mediaHtml(spL); $("arena-right-media").innerHTML = mediaHtml(spR);
    $("arena-left-reveal").textContent = ""; $("arena-right-reveal").textContent = "";
    renderArenaBoard(sess);
  }

  function submitArenaVote(choice) {
    const sess = activeSession();
    if (!sess || !S.arenaPair) return;
    const p = S.arenaPair;
    if ($("arena-reveal").checked) {
      $("arena-left-reveal").textContent = sess.models.find((m) => m.id === p.left_model)?.label || p.left_model;
      $("arena-right-reveal").textContent = sess.models.find((m) => m.id === p.right_model)?.label || p.right_model;
    }
    sess.votes.push({ ...p, choice, ts: new Date().toISOString() });
    saveSessions(); renderArenaBoard(sess); renderGridView();
    setTimeout(loadArenaNext, $("arena-reveal").checked ? 600 : 80);
  }

  function renderArenaBoard(sess) {
    const labels = Object.fromEntries(sess.models.map((m) => [m.id, m.label]));
    const rows = computeElo(sess);
    $("arena-vote-count").textContent = `${sess.votes.length} votes`;
    $("arena-table").innerHTML = `<thead><tr><th>#</th><th>Model</th><th>Elo</th><th>W-L-T</th><th>Win rate</th><th>Matches</th></tr></thead><tbody>` +
      rows.map((r, i) => `<tr><td class="num">${i + 1}</td><td><strong>${esc(labels[r.model_id] || r.model_id)}</strong></td><td class="num ${i === 0 && r.matches ? "best" : ""}">${r.elo.toFixed(1)}</td><td class="num">${r.wins}-${r.losses}-${r.ties}</td><td class="num">${r.win_rate != null ? `${(r.win_rate * 100).toFixed(1)}%` : "—"}</td><td class="num">${r.matches}</td></tr>`).join("") + `</tbody>`;
  }

  function buildMarkdown(sess) {
    const eloMap = Object.fromEntries(computeElo(sess).map((r) => [r.model_id, r]));
    const lines = [`# diffeval: ${sess.suite.name} (${(sess.mode || "t2i").toUpperCase()})`, "", "| Model | Backend | vlm_judge | Latency | Cost | Elo |", "| --- | --- | --- | --- | --- | --- |"];
    for (const m of sess.models) {
      const tel = m.telemetry || {};
      lines.push(`| ${m.label} | ${m.backend} | ${m.vlm?.status === "ok" ? m.vlm.mean.toFixed(3) : (m.vlm?.status || "—")} | ${tel.mean_latency_s != null ? tel.mean_latency_s.toFixed(2) + "s" : "—"} | ${tel.cost_per_image_usd != null ? "$" + tel.cost_per_image_usd.toFixed(4) : "—"} | ${eloMap[m.id]?.matches ? eloMap[m.id].elo : "—"} |`);
    }
    return lines.join("\n") + "\n";
  }

  async function renderCardStudio() {
    const sess = activeSession();
    if (!sess) { $("card-empty").classList.remove("hidden"); $("card-content").classList.add("hidden"); return; }
    $("card-empty").classList.add("hidden"); $("card-content").classList.remove("hidden");
    if ($("card-prompt").dataset.sid !== sess.id) {
      $("card-prompt").dataset.sid = sess.id;
      $("card-prompt").innerHTML = `<option value="__all__">Top 3 prompts</option>` + sess.suite.prompts.map((p) => `<option value="${esc(p.id)}">${esc(p.id)}</option>`).join("");
      $("card-seed").innerHTML = sess.seeds.map((sd) => `<option value="${sd}">seed ${sd}</option>`).join("");
    }
    $("card-md-preview").textContent = buildMarkdown(sess);
    await drawCardCanvas();
  }

  async function drawCardCanvas() {
    const sess = activeSession();
    const models = (sess?.models || []).filter((m) => m.status === "done");
    if (!sess || !models.length) return;
    const selPid = $("card-prompt").value;
    const prompts = sess.suite.prompts.filter((p) => selPid === "__all__" || p.id === selPid).slice(0, 3);
    const seed = Number($("card-seed").value || 0), dark = $("card-theme").value === "dark";
    const showScores = $("card-show-scores").checked, showMeta = $("card-show-meta").checked, showElo = $("card-show-elo").checked;
    const eloMap = Object.fromEntries(computeElo(sess).map((r) => [r.model_id, r]));
    const tile = 264, gap = 16, pad = 28, hdr = 74, rowH = tile + 82, ftr = 36;
    const w = pad * 2 + models.length * tile + (models.length - 1) * gap, h = hdr + prompts.length * rowH + pad + ftr;
    const canvas = $("card-canvas"); canvas.width = w * 2; canvas.height = h * 2;
    const ctx = canvas.getContext("2d"); ctx.scale(2, 2);
    ctx.fillStyle = dark ? "#09090b" : "#fafafa"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = dark ? "#fafafa" : "#09090b"; ctx.font = "600 19px Inter, -apple-system, sans-serif";
    ctx.fillText(`diffeval / ${sess.suite.name}`, pad, 34);
    ctx.fillStyle = dark ? "#71717a" : "#52525b"; ctx.font = "400 11.5px 'JetBrains Mono', monospace";
    ctx.fillText(`${models.length} models · ${(sess.mode || "t2i").toUpperCase()} · seed ${seed}`, pad, 54);
    const loadImg = (u) => new Promise((res) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
    for (let ri = 0; ri < prompts.length; ri++) {
      const pr = prompts[ri], y0 = hdr + ri * rowH;
      ctx.fillStyle = dark ? "#a1a1aa" : "#3f3f46"; ctx.font = "500 11.5px 'JetBrains Mono', monospace";
      ctx.fillText(`${pr.id}: ${pr.prompt.slice(0, 102)}`, pad, y0 + 12);
      for (let ci = 0; ci < models.length; ci++) {
        const m = models[ci], x = pad + ci * (tile + gap), y = y0 + 22;
        ctx.fillStyle = dark ? "#111113" : "#ffffff"; ctx.strokeStyle = dark ? "#242429" : "#e4e4e7"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(x, y, tile, tile + 48, 10); ctx.fill(); ctx.stroke();
        const sp = m.samples[`${pr.id}|${seed}`];
        const imgSrc = sp?.isVideo ? sp.poster : sp?.url;
        if (imgSrc) { const im = await loadImg(imgSrc); if (im) ctx.drawImage(im, x + 1, y + 1, tile - 2, tile - 2); }
        ctx.fillStyle = dark ? "#fafafa" : "#09090b"; ctx.font = "600 12.5px Inter, -apple-system, sans-serif";
        ctx.fillText(m.label.slice(0, 26), x + 10, y + tile + 19);
        const parts = [];
        if (showScores && m.vlm?.status === "ok") parts.push(`vlm ${m.vlm.mean.toFixed(2)}`);
        if (showMeta && m.telemetry?.mean_latency_s != null) parts.push(`${m.telemetry.mean_latency_s.toFixed(1)}s`);
        if (showMeta && m.telemetry?.cost_per_image_usd != null) parts.push(`$${m.telemetry.cost_per_image_usd.toFixed(3)}`);
        if (showElo && eloMap[m.id]?.matches) parts.push(`Elo ${Math.round(eloMap[m.id].elo)}`);
        ctx.fillStyle = dark ? "#71717a" : "#52525b"; ctx.font = "400 10.5px 'JetBrains Mono', monospace";
        ctx.fillText((parts.join(" · ") || m.backend).slice(0, 36), x + 10, y + tile + 36);
      }
    }
    ctx.fillStyle = "#71717a"; ctx.font = "400 10.5px 'JetBrains Mono', monospace";
    ctx.fillText("diffeval-studio.vercel.app · github.com/woletee/diffeval", pad, h - 14);
  }

  function openKeysModal() {
    $("keys-form").innerHTML = KEY_FIELDS.map((k) => {
      const val = S.keys[k] || "";
      const mask = val ? (k.includes("KEY") || k.includes("TOKEN") ? `${val.slice(0, 4)}…${val.slice(-4)}` : val) : "";
      return `<label class="key-row"><div class="key-row-top"><span>${esc(k)}</span><span style="color:${val ? "var(--ok)" : "var(--text-3)"}">${val ? esc(mask) : "unset"}</span></div><input data-key-var="${esc(k)}" type="${k.includes("KEY") || k.includes("TOKEN") ? "password" : "text"}" placeholder="${val ? "Leave blank to keep" : "Paste key…"}"></label>`;
    }).join("");
    $("keys-modal").classList.remove("hidden");
  }

  async function init() {
    updateKeyBadge();
    setMode("t2i");
    renderSessionsList();

    $("brand-home").onclick = () => { $("workspace-title").textContent = "New run"; $("workspace-meta").textContent = "BYO keys · zero markup"; setView("composer"); };
    $("btn-new-run").onclick = $("brand-home").onclick;
    $("btn-empty-new").onclick = $("brand-home").onclick;
    $("mode-switch").querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
    document.querySelectorAll(".nav-tab").forEach((t) => (t.onclick = () => setView(t.dataset.view)));
    $("suite-select").onchange = () => loadSuiteIntoComposer($("suite-select").value);
    $("btn-toggle-settings").onclick = () => { $("dock-settings").classList.toggle("hidden"); $("btn-toggle-settings").classList.toggle("active"); };
    $("btn-toggle-models").onclick = () => $("model-picker-panel").classList.toggle("hidden");
    $("btn-toggle-custom").onclick = () => $("custom-endpoint-box").classList.toggle("hidden");
    $("btn-copy-install").onclick = async () => { await navigator.clipboard.writeText($("install-cmd").textContent); toast("Copied MCP command"); };
    $("btn-keys").onclick = openKeysModal;
    $("btn-local-cli").onclick = () => $("cli-modal").classList.remove("hidden");
    $("btn-upload-source").onclick = () => $("source-file-input").click();
    $("btn-sample-source").onclick = () => { setEditSource(makeSampleSourceImage()); toast("Loaded sample image"); };
    $("source-file-input").onchange = (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const r = new FileReader(); r.onload = () => { setEditSource(r.result); toast(`Loaded ${f.name}`); }; r.readAsDataURL(f);
    };
    $("btn-import-session").onclick = () => $("import-file-input").click();
    $("import-file-input").onchange = async (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      try {
        const sess = JSON.parse(await f.text());
        S.sessions.unshift(sess); S.activeSessionId = sess.id; S.activeSeed = (sess.seeds || [0])[0];
        saveSessions(); renderSessionsList(); setView("grid"); renderGridView(); toast("Imported session");
      } catch { toast("Invalid snapshot file"); }
    };
    $("btn-save-shared").onclick = () => {
      if (!S.sharedSession) return;
      S.sessions.unshift(S.sharedSession); S.sharedSession = null;
      saveSessions(); renderSessionsList(); renderGridView(); toast("Saved locally");
    };
    $("btn-save-keys").onclick = () => {
      $("keys-form").querySelectorAll("[data-key-var]").forEach((i) => { if (i.value.trim()) S.keys[i.dataset.keyVar] = i.value.trim(); });
      localStorage.setItem(LS_KEYS, JSON.stringify(S.keys));
      updateKeyBadge(); renderFleet(); $("keys-modal").classList.add("hidden"); toast("Keys saved locally");
    };
    $("btn-clear-keys").onclick = () => { S.keys = {}; localStorage.removeItem(LS_KEYS); updateKeyBadge(); renderFleet(); openKeysModal(); toast("Cleared keys"); };
    $("btn-clear-sessions").onclick = () => { S.sessions = []; S.activeSessionId = null; saveSessions(); renderSessionsList(); renderGridView(); toast("Cleared history"); };
    $("btn-launch").onclick = launchParallelRun;
    $("btn-go-arena").onclick = () => setView("arena");
    $("btn-go-card").onclick = () => setView("card");
    $("btn-share-grid").onclick = () => copyShareLink("grid");
    $("btn-share-arena").onclick = () => copyShareLink("arena");
    $("btn-share-card").onclick = () => copyShareLink("grid");
    $("btn-export-json").onclick = exportSessionJson;
    $("btn-arena-skip").onclick = loadArenaNext;
    $("btn-vid-play").onclick = syncPlayToggle;
    $("btn-vid-restart").onclick = syncRestart;
    $("vid-scrubber").oninput = () => { const r = Number($("vid-scrubber").value) / 1000; allGridVideos().forEach((v) => { if (v.duration) v.currentTime = v.duration * r; }); };
    $("vid-speed").querySelectorAll("[data-speed]").forEach((b) => (b.onclick = () => {
      S.vidSpeed = Number(b.dataset.speed);
      $("vid-speed").querySelectorAll(".mini-tab").forEach((x) => x.classList.toggle("active", x === b));
      allGridVideos().forEach((v) => (v.playbackRate = S.vidSpeed));
    }));
    $("run-prompts").oninput = updateCostEstimate;
    $("run-seeds").oninput = updateCostEstimate;
    $("fleet-filter").querySelectorAll("[data-filter]").forEach((b) => (b.onclick = () => {
      S.fleetFilter = b.dataset.filter;
      $("fleet-filter").querySelectorAll(".mini-tab").forEach((x) => x.classList.toggle("active", x === b));
      renderFleet();
    }));
    $("zoom-controls").querySelectorAll("[data-size]").forEach((b) => (b.onclick = () => {
      S.tileSize = Number(b.dataset.size);
      $("zoom-controls").querySelectorAll(".mini-tab").forEach((x) => x.classList.toggle("active", x === b));
      renderGridView();
    }));
    $("btn-add-custom").onclick = () => {
      const backend = $("ct-backend").value, pipeline = $("ct-pipeline").value.trim() || backend;
      const label = $("ct-label").value.trim() || pipeline;
      const cost = $("ct-cost").value ? Number($("ct-cost").value) : 0.04;
      S.selectedTargets.push({ id: `${backend}-${Date.now().toString(36)}`, label, backend, pipeline, cost, env: envForBackend(backend), config: { pipeline } });
      renderFleet(); toast(`Added ${label}`);
    };
    document.querySelectorAll("[data-vote]").forEach((b) => (b.onclick = () => submitArenaVote(b.dataset.vote)));
    ["card-prompt", "card-seed", "card-theme", "card-show-scores", "card-show-meta", "card-show-elo"].forEach((id) => ($(id).onchange = drawCardCanvas));
    $("btn-dl-canvas").onclick = () => { const a = document.createElement("a"); a.download = `diffeval-${S.activeSessionId || "card"}.png`; a.href = $("card-canvas").toDataURL("image/png"); a.click(); };
    $("btn-copy-md").onclick = async () => { await navigator.clipboard.writeText($("card-md-preview").textContent); toast("Copied Markdown"); };
    document.querySelectorAll("[data-close-modal]").forEach((el) => (el.onclick = () => $(el.dataset.closeModal).classList.add("hidden")));

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && $("view-composer").classList.contains("active")) { e.preventDefault(); launchParallelRun(); }
      if (e.key === "Escape") { $("lightbox").classList.add("hidden"); $("keys-modal").classList.add("hidden"); $("cli-modal").classList.add("hidden"); }
      if (!["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        if (e.key.toLowerCase() === "n" && !$("view-arena").classList.contains("active")) { setView("composer"); $("run-prompts").focus(); }
        if ($("view-arena").classList.contains("active")) {
          if (e.key === "1" || e.key === "ArrowLeft") submitArenaVote("left");
          else if (e.key === "2" || e.key === "ArrowRight") submitArenaVote("right");
          else if (e.key.toLowerCase() === "t") submitArenaVote("tie");
          else if (e.key.toLowerCase() === "b") submitArenaVote("both_bad");
          else if (e.key.toLowerCase() === "s") loadArenaNext();
        }
      }
    });

    await tryLoadFromHash();
  }

  init();
})();
