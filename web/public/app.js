(() => {
  const PRESETS = [
    { id: "openai-gpt-image-1", label: "GPT Image 1", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-1", env: ["OPENAI_API_KEY"], cost: 0.04 },
    { id: "openai-gpt-image-1-5", label: "GPT Image 1.5", provider: "OpenAI", backend: "openai", pipeline: "gpt-image-1.5", env: ["OPENAI_API_KEY"], cost: 0.042 },
    { id: "google-imagen-4", label: "Imagen 4", provider: "Google", backend: "google", pipeline: "imagen-4.0-generate-001", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.04 },
    { id: "google-gemini-image", label: "Gemini 2.5 Flash Image", provider: "Google", backend: "google", pipeline: "gemini-2.5-flash-image-preview", env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: 0.039 },
    { id: "bfl-flux-1-1-pro", label: "FLUX 1.1 Pro", provider: "Black Forest Labs", backend: "bfl", pipeline: "flux-pro-1.1", env: ["BFL_API_KEY"], cost: 0.04 },
    { id: "bfl-flux-ultra", label: "FLUX 1.1 Pro Ultra", provider: "Black Forest Labs", backend: "bfl", pipeline: "flux-pro-1.1-ultra", env: ["BFL_API_KEY"], cost: 0.06 },
    { id: "ideogram-v3", label: "Ideogram v3", provider: "Ideogram", backend: "ideogram", pipeline: "V_3", env: ["IDEOGRAM_API_KEY"], cost: 0.06 },
    { id: "recraft-v3", label: "Recraft v3", provider: "Recraft", backend: "recraft", pipeline: "recraftv3", env: ["RECRAFT_API_KEY"], cost: 0.04 },
    { id: "fal-flux-pro", label: "fal.ai FLUX Pro", provider: "fal.ai", backend: "fal", pipeline: "fal-ai/flux-pro/v1.1", env: ["FAL_KEY"], cost: 0.04 },
    { id: "replicate-flux-pro", label: "Replicate FLUX 1.1 Pro", provider: "Replicate", backend: "replicate", pipeline: "black-forest-labs/flux-1.1-pro", env: ["REPLICATE_API_TOKEN"], cost: 0.04 },
    { id: "demo-a", label: "Zero-Key Demo A", provider: "Instant Browser", backend: "demo", pipeline: "studio-a", env: [], cost: 0.0 },
    { id: "demo-b", label: "Zero-Key Demo B", provider: "Instant Browser", backend: "demo", pipeline: "studio-b", env: [], cost: 0.0 },
  ];

  const SUITES = [
    {
      name: "typography",
      prompts: [
        { id: "swiss_poster", prompt: "Minimalist Swiss typographic exhibition poster reading 'DIFFEVAL STUDIO 2026' in bold black Helvetica on warm archival cream paper with a single vermilion geometric circle" },
        { id: "neon_ramen", prompt: "Rainy Tokyo alleyway at night with a glowing red and cyan neon sign clearly reading 'OPEN 24H RAMEN' above a wooden doorway, wet asphalt reflections, 35mm film" },
        { id: "book_cover", prompt: "Hardcover art book cover design titled 'LIGHT & LATENTS' with subtitle 'A FIELD GUIDE TO VISUAL AI' in gold foil serif lettering embossed on deep navy linen cloth" },
      ],
    },
    {
      name: "ecommerce",
      prompts: [
        { id: "running_shoe", prompt: "Commercial studio product photo of a matte obsidian knit running shoe resting on wet dark basalt stone, subtle electric cyan rim light, 85mm lens" },
        { id: "glass_perfume", prompt: "Luxury minimalist amber glass perfume bottle with a brushed brass cap standing on travertine marble, crisp caustic light refraction and warm shadow" },
        { id: "espresso_cup", prompt: "Overhead flat-lay product photography of a speckled stoneware espresso cup with rich crema beside roasted coffee beans on oatmeal linen, soft window light" },
      ],
    },
    {
      name: "ui_design",
      prompts: [
        { id: "saas_hero", prompt: "Sleek dark-mode developer tool hero visual showing translucent layered glass cards floating over an obsidian grid with indigo and cyan volumetric light accents" },
        { id: "app_icon", prompt: "Tactile macOS-style squircle app icon of a minimalist obsidian and titanium optical lens with iridescent sapphire reflection, centered on pure dark studio backdrop" },
        { id: "isometric_cloud", prompt: "Clean isometric 3D technical illustration of a modular distributed compute cluster connected by glowing optical fiber pipes on a matte slate canvas" },
      ],
    },
    {
      name: "brand_logos",
      prompts: [
        { id: "geometric_monogram", prompt: "Minimalist monochrome geometric monogram logo combining the letters D and E inside a clean rounded square, crisp black vector lines on pure white" },
        { id: "wordmark_clean", prompt: "Ultra-clean minimalist wordmark logo reading 'ORBITAL' in wide-tracked geometric sans-serif typography with a small orbital ring above the I, black on white" },
      ],
    },
    {
      name: "photorealism",
      prompts: [
        { id: "potter_hands", prompt: "Close-up natural-light documentary photograph of an artisan potter's clay-covered hands shaping a stoneware bowl on a spinning wheel, shallow depth of field, 50mm" },
        { id: "brutalist_water", prompt: "Architectural photograph of a serene brutalist concrete pavilion reflected in a still infinity pool surrounded by misty pine trees at dawn, tilt-shift lens" },
      ],
    },
    {
      name: "core",
      prompts: [
        { id: "red_cube", prompt: "a red cube" },
        { id: "blue_sphere", prompt: "a blue sphere" },
        { id: "green_triangle", prompt: "a green triangle" },
        { id: "yellow_star", prompt: "a yellow star" },
      ],
    },
  ];

  const KEY_FIELDS = [
    "OPENAI_API_KEY", "GEMINI_API_KEY", "BFL_API_KEY", "IDEOGRAM_API_KEY",
    "RECRAFT_API_KEY", "FAL_KEY", "REPLICATE_API_TOKEN", "ANTHROPIC_API_KEY",
    "DIFFEVAL_JUDGE_PROVIDER", "DIFFEVAL_JUDGE_MODEL",
  ];

  const LS_KEYS = "diffeval_studio_keys_v1";
  const LS_SESSIONS = "diffeval_studio_sessions_v1";

  const S = {
    keys: JSON.parse(localStorage.getItem(LS_KEYS) || "{}"),
    sessions: JSON.parse(localStorage.getItem(LS_SESSIONS) || "[]"),
    selectedTargets: [],
    fleetFilter: "all",
    activeSessionId: null,
    activeSeed: 0,
    tileSize: 270,
    arenaPair: null,
    lightboxCtx: null,
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function saveSessions() {
    try { localStorage.setItem(LS_SESSIONS, JSON.stringify(S.sessions.slice(0, 12))); }
    catch { try { localStorage.setItem(LS_SESSIONS, JSON.stringify(S.sessions.slice(0, 4))); } catch {} }
  }

  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function activeSession() { return S.sessions.find((x) => x.id === S.activeSessionId) || null; }

  function setView(name) {
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${name}`));
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.view === name));
    if (name === "arena") loadArenaNext();
    if (name === "card") renderCardStudio();
  }

  function keyForEnv(envList) {
    for (const k of envList || []) if (S.keys[k]?.trim()) return S.keys[k].trim();
    return "";
  }

  function hasKey(envList) {
    if (!envList || !envList.length) return "local";
    return keyForEnv(envList) ? "ok" : "missing";
  }

  function updateKeyBadge() {
    const count = KEY_FIELDS.filter((k) => (k.endsWith("_KEY") || k.endsWith("_TOKEN")) && S.keys[k]?.trim()).length;
    const b = $("keys-badge");
    b.textContent = `${count} set`;
    b.className = `pill ${count > 0 ? "pill-ok" : "pill-muted"}`;
  }

  function renderFleet() {
    const presets = PRESETS.filter((p) => S.fleetFilter === "cloud" ? p.env.length > 0 : S.fleetFilter === "demo" ? p.env.length === 0 : true);
    const selIds = new Set(S.selectedTargets.map((t) => t.id));
    $("preset-grid").innerHTML = presets.map((p) => {
      const kState = hasKey(p.env);
      const kTitle = kState === "local" ? "Instant browser demo (no key needed)" : kState === "ok" ? `Key set (${p.env.join("/")})` : `Add ${p.env.join(" or ")} in API Keys`;
      const costStr = p.cost > 0 ? `~$${p.cost.toFixed(3)}/img` : "free demo";
      return `<div class="preset-card ${selIds.has(p.id) ? "selected" : ""}" data-preset="${esc(p.id)}">
        <div class="preset-top"><span class="preset-name">${esc(p.label)}</span><span class="key-dot ${kState}" title="${esc(kTitle)}"></span></div>
        <div class="preset-prov">${esc(p.provider)} · <code>${esc(p.backend)}</code></div>
        <div class="preset-foot"><span>${esc(p.pipeline.slice(0, 22))}</span><span>${costStr}</span></div>
      </div>`;
    }).join("");
    $("preset-grid").querySelectorAll(".preset-card").forEach((el) => (el.onclick = () => togglePreset(el.dataset.preset)));
    renderSelectedChips();
    updateCostEstimate();
  }

  function togglePreset(id) {
    const idx = S.selectedTargets.findIndex((t) => t.id === id);
    if (idx >= 0) S.selectedTargets.splice(idx, 1);
    else {
      const p = PRESETS.find((x) => x.id === id);
      if (p) S.selectedTargets.push({ ...p, config: { pipeline: p.pipeline } });
    }
    renderFleet();
  }

  function renderSelectedChips() {
    $("selected-count").textContent = S.selectedTargets.length;
    $("selected-chips").innerHTML = S.selectedTargets.map((t, i) => `<span class="chip active" data-rm="${i}">${esc(t.label)} <span class="chip-x">×</span></span>`).join("")
      || `<span class="meta-text">Click models above to build your parallel fleet</span>`;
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
    const nPrompts = parsePromptsInput().length;
    const nSeeds = Math.max(1, parseSeedsInput().length);
    $("est-images").textContent = nPrompts * nSeeds * S.selectedTargets.length;
    const cost = S.selectedTargets.reduce((sum, t) => sum + (Number(t.cost) || 0) * nPrompts * nSeeds, 0);
    $("est-cost").textContent = `$${cost.toFixed(3)}`;
  }

  function loadSuiteIntoComposer(name) {
    const s = SUITES.find((x) => x.name === name);
    if (!s) return;
    $("run-name").value = s.name;
    $("run-prompts").value = s.prompts.map((p) => `${p.id} | ${p.prompt}`).join("\n");
    updateCostEstimate();
  }

  function renderDemoImage(prompt, seed, variant) {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    let h = 2166136261;
    const str = `${prompt}|${seed}|${variant}`;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    const hue1 = Math.abs(h) % 360;
    const hue2 = (hue1 + (variant.endsWith("b") ? 135 : 55)) % 360;
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, `hsl(${hue1}, 58%, 18%)`);
    grad.addColorStop(1, `hsl(${hue2}, 62%, 11%)`);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6; i++) {
      const rx = ((Math.abs(h >> (i * 3)) % 340) + 86);
      const ry = ((Math.abs(h >> (i * 4 + 1)) % 320) + 96);
      const r = 42 + ((Math.abs(h + i * 71) % 95));
      ctx.fillStyle = `hsla(${(hue2 + i * 28) % 360}, 82%, 62%, 0.28)`;
      ctx.beginPath(); ctx.arc(rx, ry, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, 464, 464);
    ctx.fillStyle = "#f8fafc"; ctx.font = "700 22px -apple-system, Inter, sans-serif";
    ctx.fillText(variant.toUpperCase(), 42, 72);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "500 15px ui-monospace, monospace";
    const words = prompt.split(" ");
    let line = "", y = 410;
    for (const w of words) {
      if ((line + w).length > 36) { ctx.fillText(line, 42, y); line = w + " "; y += 22; if (y > 475) break; }
      else line += w + " ";
    }
    if (y <= 475 && line) ctx.fillText(line, 42, y);
    return c.toDataURL("image/png");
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

  function envForBackend(backend) {
    return { openai: ["OPENAI_API_KEY"], google: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], bfl: ["BFL_API_KEY"], ideogram: ["IDEOGRAM_API_KEY"], recraft: ["RECRAFT_API_KEY"], fal: ["FAL_KEY"], replicate: ["REPLICATE_API_TOKEN"] }[backend] || [];
  }

  async function launchParallelRun() {
    const prompts = parsePromptsInput();
    if (!prompts.length) return toast("Add at least one prompt.");
    if (!S.selectedTargets.length) return toast("Select at least one model.");
    const seeds = parseSeedsInput().length ? parseSeedsInput() : [0];
    const [width, height] = $("run-res").value.split("x").map(Number);
    const brief = $("run-brief").value.trim() || null;
    const criteria = $("run-rubric").value.split(",").map((s) => s.trim()).filter(Boolean);
    const wantJudge = $("enable-vlm-judge").checked;
    const judgeCfg = wantJudge ? resolveJudgeCfg() : null;

    const sid = `${new Date().toISOString().replace(/[-:T.]/g, "").slice(0, 14)}-${($("run-name").value.trim() || "eval").replace(/[^a-zA-Z0-9_-]+/g, "-")}`;
    const sess = {
      id: sid, created_at: new Date().toISOString(), status: "running",
      suite: { name: $("run-name").value.trim() || "eval", width, height, prompts },
      seeds, brief, criteria, votes: [],
      models: S.selectedTargets.map((t) => ({ id: t.id, label: t.label, backend: t.backend, pipeline: t.pipeline, status: "running", error: null, samples: {}, telemetry: {}, vlm: null })),
    };
    S.sessions.unshift(sess);
    S.activeSessionId = sid;
    S.activeSeed = seeds[0];
    saveSessions();
    renderSessionsList();
    setView("grid");
    renderGridView();
    toast(`Launched ${sess.models.length} models in parallel!`);

    await Promise.all(sess.models.map(async (m, idx) => {
      const target = S.selectedTargets[idx];
      const lats = [], costs = [], vlmSamples = [];
      try {
        const jobs = [];
        for (const seed of seeds) for (const pr of prompts) jobs.push({ seed, pr });
        await Promise.all(jobs.map(async ({ seed, pr }) => {
          const key = `${pr.id}|${seed}`;
          if (m.backend === "demo") {
            const t0 = performance.now();
            await new Promise((r) => setTimeout(r, 220 + Math.random() * 280));
            const url = renderDemoImage(pr.prompt, seed, m.pipeline || m.id);
            const latency_s = Number(((performance.now() - t0) / 1000).toFixed(3));
            m.samples[key] = { url, latency_s, cost_usd: 0.0, vlm: null };
            lats.push(latency_s); costs.push(0.0);
          } else {
            const api_key = keyForEnv(envForBackend(m.backend));
            if (!api_key) throw new Error(`Missing ${envForBackend(m.backend).join(" / ")} — click "API Keys" in sidebar.`);
            const res = await fetch("/api/generate", {
              method: "POST", headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ backend: m.backend, model: m.pipeline, prompt: pr.prompt, width, height, seed, api_key, ...(target.config || {}) }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
            m.samples[key] = { url: data.image_data_url, latency_s: data.latency_s, cost_usd: data.cost_usd, vlm: null };
            lats.push(data.latency_s); costs.push(data.cost_usd);
          }
          renderGridView();
          if (wantJudge && judgeCfg && m.samples[key]?.url) {
            const jRes = await fetch("/api/judge", {
              method: "POST", headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...judgeCfg, prompt: pr.prompt, brief, criteria, image_data_url: m.samples[key].url }),
            });
            const jData = await jRes.json();
            if (jRes.ok) { m.samples[key].vlm = jData; vlmSamples.push(jData); renderGridView(); }
          }
        }));
        m.telemetry = {
          num_images: lats.length,
          mean_latency_s: lats.length ? lats.reduce((a, b) => a + b, 0) / lats.length : null,
          cost_per_image_usd: costs.length ? costs.reduce((a, b) => a + b, 0) / costs.length : null,
          total_cost_usd: costs.length ? costs.reduce((a, b) => a + b, 0) : null,
        };
        if (wantJudge) {
          if (!judgeCfg) m.vlm = { status: "skipped", reason: "No VLM judge API key set (OpenAI, Gemini, or Anthropic)" };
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
        m.status = "error";
        m.error = err.message || String(err);
      }
      renderGridView();
      saveSessions();
    }));

    sess.status = sess.models.some((m) => m.status === "done") ? "done" : "error";
    saveSessions();
    renderSessionsList();
    renderGridView();
    toast("Parallel run complete!");
  }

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
      if (v.choice === "left") { ra.wins++; rb.losses++; }
      else if (v.choice === "right") { rb.wins++; ra.losses++; }
      else { ra.ties++; rb.ties++; }
    }
    return Object.values(rows).map((r) => ({ ...r, elo: Number(r.elo.toFixed(1)), win_rate: r.matches ? r.wins / r.matches : null }))
      .sort((a, b) => b.elo - a.elo || b.wins - a.wins);
  }

  function renderSessionsList() {
    $("session-list").innerHTML = S.sessions.map((s) => `
      <div class="session-item ${s.id === S.activeSessionId ? "active" : ""}" data-sid="${esc(s.id)}">
        <div class="session-item-top">
          <span>${esc(s.suite?.name || s.id)}</span>
          <span class="pill ${s.status === "running" ? "pill-run" : s.status === "done" ? "pill-ok" : "pill-err"}">${esc(s.status)}</span>
        </div>
        <div class="session-item-sub">${s.models.length} models · ${s.suite.prompts.length} prompts</div>
      </div>`).join("") || `<div class="meta-text" style="padding:12px 6px">No runs yet. Click Launch!</div>`;
    $("session-list").querySelectorAll(".session-item").forEach((el) => {
      el.onclick = () => {
        S.activeSessionId = el.dataset.sid;
        const s = activeSession();
        S.activeSeed = (s?.seeds || [0])[0];
        renderSessionsList();
        setView("grid");
        renderGridView();
      };
    });
  }

  function renderGridView() {
    const sess = activeSession();
    if (!sess) { $("grid-empty").classList.remove("hidden"); $("grid-content").classList.add("hidden"); return; }
    $("grid-empty").classList.add("hidden"); $("grid-content").classList.remove("hidden");
    $("workspace-title").textContent = sess.suite.name;
    $("workspace-meta").textContent = `${sess.models.length} models · ${sess.suite.prompts.length} prompts · ${sess.id}`;

    const eloMap = Object.fromEntries(computeElo(sess).map((r) => [r.model_id, r]));
    $("live-status-strip").innerHTML = sess.models.map((m) =>
      `<span class="pill ${m.status === "done" ? "pill-ok" : m.status === "error" ? "pill-err" : "pill-run"}" title="${esc(m.error || "")}">${esc(m.label)} · ${esc(m.status)}</span>`
    ).join("");

    const vlmOk = sess.models.filter((m) => m.vlm?.status === "ok").map((m) => m.vlm.mean);
    const bestVlm = vlmOk.length ? Math.max(...vlmOk) : null;
    $("scorecard-table").innerHTML = `<thead><tr><th>Model</th><th>Status</th><th>vlm_judge</th><th>Latency</th><th>Cost / img</th><th>Total $</th><th>Arena Elo</th></tr></thead><tbody>` +
      sess.models.map((m) => {
        const tel = m.telemetry || {};
        let vlmCell = `<td class="num">—</td>`;
        if (m.vlm?.status === "skipped") vlmCell = `<td><span class="pill pill-warn" title="${esc(m.vlm.reason)}">skipped</span></td>`;
        else if (m.vlm?.status === "ok") {
          const best = bestVlm != null && Math.abs(m.vlm.mean - bestVlm) < 1e-6;
          const sub = Object.entries(m.vlm.by_criterion || {}).filter(([, v]) => v != null).map(([k, v]) => `${k.slice(0, 4)}:${v.toFixed(2)}`).join(" ");
          vlmCell = `<td class="num ${best ? "best" : ""}">${m.vlm.mean.toFixed(3)}<span class="sub-crit">${esc(sub)}</span></td>`;
        }
        const elo = eloMap[m.id]?.matches ? `${eloMap[m.id].elo} (${eloMap[m.id].wins}W-${eloMap[m.id].losses}L)` : "—";
        return `<tr>
          <td><strong>${esc(m.label)}</strong><div class="sub-crit">${esc(m.backend)}</div></td>
          <td><span class="pill ${m.status === "done" ? "pill-ok" : m.status === "error" ? "pill-err" : "pill-run"}" title="${esc(m.error || "")}">${esc(m.status)}</span></td>
          ${vlmCell}
          <td class="num">${tel.mean_latency_s != null ? `${tel.mean_latency_s.toFixed(2)}s` : "—"}</td>
          <td class="num">${tel.cost_per_image_usd != null ? `$${tel.cost_per_image_usd.toFixed(4)}` : "—"}</td>
          <td class="num">${tel.total_cost_usd != null ? `$${tel.total_cost_usd.toFixed(4)}` : "—"}</td>
          <td class="num">${esc(elo)}</td>
        </tr>`;
      }).join("") + `</tbody>`;

    $("seed-tabs").innerHTML = sess.seeds.map((sd) => `<button class="seg-btn ${Number(sd) === Number(S.activeSeed) ? "active" : ""}" data-seed="${sd}">Seed ${sd}</button>`).join("");
    $("seed-tabs").querySelectorAll("[data-seed]").forEach((b) => (b.onclick = () => { S.activeSeed = Number(b.dataset.seed); renderGridView(); }));

    $("image-matrix").style.setProperty("--tile-size", `${S.tileSize}px`);
    $("image-matrix").innerHTML = sess.suite.prompts.map((pr) => {
      const tiles = sess.models.map((m) => {
        const sp = m.samples[`${pr.id}|${S.activeSeed}`];
        const inner = sp?.url ? `<img src="${sp.url}" alt="${esc(m.label)}">` : `<div class="img-placeholder">${m.status === "error" ? `Error: ${esc((m.error || "").slice(0, 72))}` : "Generating..."}</div>`;
        const stats = [sp?.vlm ? `VLM ${sp.vlm.overall.toFixed(2)}` : null, sp?.latency_s != null ? `${sp.latency_s.toFixed(2)}s` : null, sp?.cost_usd != null ? `$${sp.cost_usd.toFixed(3)}` : null].filter(Boolean).join(" · ") || m.backend;
        return `<div class="img-tile" data-lb-model="${esc(m.id)}" data-lb-prompt="${esc(pr.id)}">
          <div class="img-box">${inner}</div>
          <div class="tile-meta"><div class="tile-model">${esc(m.label)}</div><div class="tile-stats">${esc(stats)}</div></div>
        </div>`;
      }).join("");
      return `<div><div class="prompt-row-head"><span class="prompt-id">${esc(pr.id)}</span><span class="prompt-text">${esc(pr.prompt)}</span></div><div class="tile-row">${tiles}</div></div>`;
    }).join("");
    $("image-matrix").querySelectorAll(".img-tile").forEach((el) => (el.onclick = () => openLightbox(el.dataset.lbModel, el.dataset.lbPrompt)));
  }

  function openLightbox(modelId, promptId) {
    const sess = activeSession();
    const m = sess?.models.find((x) => x.id === modelId);
    const pr = sess?.suite.prompts.find((x) => x.id === promptId);
    const sp = m?.samples[`${promptId}|${S.activeSeed}`];
    if (!sp?.url) return;
    S.lightboxCtx = { modelId, promptId };
    $("lb-title").textContent = `${m.label} · ${pr.id} (seed ${S.activeSeed})`;
    $("lb-img").src = sp.url;
    const crit = sp.vlm ? `<div class="panel" style="padding:10px;margin:0"><strong>VLM Judge: ${sp.vlm.overall.toFixed(3)}</strong><div class="sub-crit" style="margin-top:6px">${Object.entries(sp.vlm.criteria || {}).map(([k, v]) => `${k}: ${v == null ? "N/A" : v.toFixed(2)}`).join(" · ")}</div><p style="margin:8px 0 0;color:#cbd5e1;font-size:12px">${esc(sp.vlm.rationale || "")}</p></div>` : "";
    $("lb-details").innerHTML = `<div><span class="label-sm">Prompt</span><p style="margin:4px 0 0">${esc(pr.prompt)}</p></div><div class="mono">Backend: ${esc(m.backend)}<br>Latency: ${sp.latency_s != null ? sp.latency_s.toFixed(3) + "s" : "—"}<br>Cost: ${sp.cost_usd != null ? "$" + sp.cost_usd.toFixed(4) : "—"}</div>${crit}`;
    $("lightbox").classList.remove("hidden");
  }

  function loadArenaNext() {
    const sess = activeSession();
    const done = (sess?.models || []).filter((m) => m.status === "done");
    if (!sess || done.length < 2) { $("arena-empty").classList.remove("hidden"); $("arena-content").classList.add("hidden"); return; }
    $("arena-empty").classList.add("hidden"); $("arena-content").classList.remove("hidden");
    const cands = [];
    for (let i = 0; i < done.length; i++) for (let j = i + 1; j < done.length; j++) for (const pr of sess.suite.prompts) for (const sd of sess.seeds) cands.push([done[i].id, done[j].id, pr.id, sd]);
    const counts = {};
    for (const v of sess.votes || []) {
      const k = `${[v.left_model, v.right_model].sort().join("|")}|${v.prompt_id}|${v.seed}`;
      counts[k] = (counts[k] || 0) + 1;
    }
    const minC = Math.min(...cands.map(([a, b, p, s]) => counts[`${[a, b].sort().join("|")}|${p}|${s}`] || 0));
    const pool = cands.filter(([a, b, p, s]) => (counts[`${[a, b].sort().join("|")}|${p}|${s}`] || 0) === minC);
    const [a, b, pid, sd] = pool[Math.floor(Math.random() * pool.length)];
    S.arenaPair = Math.random() < 0.5 ? { left_model: a, right_model: b, prompt_id: pid, seed: sd } : { left_model: b, right_model: a, prompt_id: pid, seed: sd };
    const pr = sess.suite.prompts.find((p) => p.id === pid);
    const mL = sess.models.find((m) => m.id === S.arenaPair.left_model);
    const mR = sess.models.find((m) => m.id === S.arenaPair.right_model);
    $("arena-prompt-box").innerHTML = `<span class="prompt-id">${esc(pid)} (seed ${sd})</span> &nbsp; ${esc(pr?.prompt || "")}`;
    $("arena-left-img").src = mL?.samples[`${pid}|${sd}`]?.url || "";
    $("arena-right-img").src = mR?.samples[`${pid}|${sd}`]?.url || "";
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
    saveSessions();
    renderArenaBoard(sess);
    renderGridView();
    setTimeout(loadArenaNext, $("arena-reveal").checked ? 650 : 80);
  }

  function renderArenaBoard(sess) {
    const labels = Object.fromEntries(sess.models.map((m) => [m.id, m.label]));
    const rows = computeElo(sess);
    $("arena-vote-count").textContent = `${sess.votes.length} blind votes`;
    $("arena-table").innerHTML = `<thead><tr><th>#</th><th>Model</th><th>Elo</th><th>W-L-T</th><th>Win Rate</th><th>Matches</th></tr></thead><tbody>` +
      rows.map((r, i) => `<tr><td class="num">${i + 1}</td><td><strong>${esc(labels[r.model_id] || r.model_id)}</strong></td><td class="num ${i === 0 && r.matches ? "best" : ""}">${r.elo.toFixed(1)}</td><td class="num">${r.wins}-${r.losses}-${r.ties}</td><td class="num">${r.win_rate != null ? `${(r.win_rate * 100).toFixed(1)}%` : "—"}</td><td class="num">${r.matches}</td></tr>`).join("") + `</tbody>`;
  }

  function buildMarkdown(sess) {
    const eloMap = Object.fromEntries(computeElo(sess).map((r) => [r.model_id, r]));
    const lines = [`# diffeval Comparison: ${sess.suite.name}`, "", "| Model | Backend | vlm_judge | Latency | Cost / img | Arena Elo |", "| --- | --- | --- | --- | --- | --- |"];
    for (const m of sess.models) {
      const tel = m.telemetry || {};
      const vlm = m.vlm?.status === "ok" ? m.vlm.mean.toFixed(3) : (m.vlm?.status || "—");
      const lat = tel.mean_latency_s != null ? `${tel.mean_latency_s.toFixed(2)}s` : "—";
      const cost = tel.cost_per_image_usd != null ? `$${tel.cost_per_image_usd.toFixed(4)}` : "—";
      const elo = eloMap[m.id]?.matches ? String(eloMap[m.id].elo) : "—";
      lines.push(`| ${m.label} | ${m.backend} | ${vlm} | ${lat} | ${cost} | ${elo} |`);
    }
    return lines.join("\n") + "\n";
  }

  async function renderCardStudio() {
    const sess = activeSession();
    if (!sess) { $("card-empty").classList.remove("hidden"); $("card-content").classList.add("hidden"); return; }
    $("card-empty").classList.add("hidden"); $("card-content").classList.remove("hidden");
    if ($("card-prompt").dataset.sid !== sess.id) {
      $("card-prompt").dataset.sid = sess.id;
      $("card-prompt").innerHTML = `<option value="__all__">Top 3 Prompts</option>` + sess.suite.prompts.map((p) => `<option value="${esc(p.id)}">${esc(p.id)}: ${esc(p.prompt.slice(0, 48))}</option>`).join("");
      $("card-seed").innerHTML = sess.seeds.map((sd) => `<option value="${sd}">Seed ${sd}</option>`).join("");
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
    const seed = Number($("card-seed").value || 0);
    const dark = $("card-theme").value === "dark";
    const showScores = $("card-show-scores").checked, showMeta = $("card-show-meta").checked, showElo = $("card-show-elo").checked;
    const eloMap = Object.fromEntries(computeElo(sess).map((r) => [r.model_id, r]));

    const tile = 260, gap = 16, pad = 28, hdr = 78, rowH = tile + 86, ftr = 38;
    const w = pad * 2 + models.length * tile + (models.length - 1) * gap;
    const h = hdr + prompts.length * rowH + pad + ftr;
    const canvas = $("card-canvas");
    canvas.width = w * 2; canvas.height = h * 2;
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);

    ctx.fillStyle = dark ? "#0b0d13" : "#f8fafc"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = dark ? "#f8fafc" : "#0f172a"; ctx.font = "700 21px -apple-system, Inter, sans-serif";
    ctx.fillText(`diffeval · ${sess.suite.name}`, pad, 34);
    ctx.fillStyle = dark ? "#94a3b8" : "#475569"; ctx.font = "500 12px ui-monospace, monospace";
    ctx.fillText(`${models.length} models · seed ${seed} · BYO-key benchmark`, pad, 56);

    const loadImg = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
    for (let ri = 0; ri < prompts.length; ri++) {
      const pr = prompts[ri], y0 = hdr + ri * rowH;
      ctx.fillStyle = dark ? "#cbd5e1" : "#334155"; ctx.font = "600 12px ui-monospace, monospace";
      ctx.fillText(`${pr.id}: ${pr.prompt.slice(0, 105)}`, pad, y0 + 12);
      for (let ci = 0; ci < models.length; ci++) {
        const m = models[ci], x = pad + ci * (tile + gap), y = y0 + 22;
        ctx.fillStyle = dark ? "#151924" : "#ffffff"; ctx.strokeStyle = dark ? "#2a3144" : "#cbd5e1"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(x, y, tile, tile + 54, 10); ctx.fill(); ctx.stroke();
        const sp = m.samples[`${pr.id}|${seed}`];
        if (sp?.url) { const im = await loadImg(sp.url); if (im) ctx.drawImage(im, x + 6, y + 6, tile - 12, tile - 12); }
        ctx.fillStyle = dark ? "#f1f5f9" : "#0f172a"; ctx.font = "700 13px -apple-system, Inter, sans-serif";
        ctx.fillText(m.label.slice(0, 28), x + 10, y + tile + 19);
        const parts = [];
        if (showScores && m.vlm?.status === "ok") parts.push(`vlm ${m.vlm.mean.toFixed(2)}`);
        if (showMeta && m.telemetry?.mean_latency_s != null) parts.push(`${m.telemetry.mean_latency_s.toFixed(1)}s`);
        if (showMeta && m.telemetry?.cost_per_image_usd != null) parts.push(`$${m.telemetry.cost_per_image_usd.toFixed(3)}`);
        if (showElo && eloMap[m.id]?.matches) parts.push(`Elo ${Math.round(eloMap[m.id].elo)}`);
        ctx.fillStyle = dark ? "#94a3b8" : "#475569"; ctx.font = "500 11px ui-monospace, monospace";
        ctx.fillText((parts.join(" · ") || m.backend).slice(0, 36), x + 10, y + tile + 38);
      }
    }
    ctx.fillStyle = "#64748b"; ctx.font = "500 11px ui-monospace, monospace";
    ctx.fillText("Generated with diffeval studio · github.com/woletee/diffeval", pad, h - 14);
  }

  function openKeysModal() {
    $("keys-form").innerHTML = KEY_FIELDS.map((k) => {
      const val = S.keys[k] || "";
      const mask = val ? (k.includes("KEY") || k.includes("TOKEN") ? `${val.slice(0, 4)}...${val.slice(-4)}` : val) : "";
      return `<label class="key-field"><div class="key-field-top"><strong>${esc(k)}</strong><span class="pill ${val ? "pill-ok" : "pill-muted"}">${val ? esc(mask) : "not set"}</span></div><input data-key-var="${esc(k)}" type="${k.includes("KEY") || k.includes("TOKEN") ? "password" : "text"}" placeholder="${val ? "Leave blank to keep current" : "Enter value..."}"></label>`;
    }).join("");
    $("keys-modal").classList.remove("hidden");
  }

  function init() {
    updateKeyBadge();
    $("suite-select").innerHTML = SUITES.map((s) => `<option value="${esc(s.name)}">${esc(s.name)} (${s.prompts.length} prompts)</option>`).join("");
    S.selectedTargets = PRESETS.filter((p) => p.id === "demo-a" || p.id === "demo-b").map((p) => ({ ...p, config: { pipeline: p.pipeline } }));
    renderFleet();
    loadSuiteIntoComposer("typography");
    renderSessionsList();

    document.querySelectorAll(".tab").forEach((t) => (t.onclick = () => setView(t.dataset.view)));
    $("btn-new-run").onclick = () => { $("workspace-title").textContent = "New Parallel Run"; setView("composer"); };
    $("btn-keys").onclick = openKeysModal;
    $("btn-local-cli").onclick = () => $("cli-modal").classList.remove("hidden");
    $("btn-save-keys").onclick = () => {
      $("keys-form").querySelectorAll("[data-key-var]").forEach((i) => { if (i.value.trim()) S.keys[i.dataset.keyVar] = i.value.trim(); });
      localStorage.setItem(LS_KEYS, JSON.stringify(S.keys));
      updateKeyBadge(); renderFleet(); $("keys-modal").classList.add("hidden"); toast("API keys saved in browser localStorage");
    };
    $("btn-clear-keys").onclick = () => { S.keys = {}; localStorage.removeItem(LS_KEYS); updateKeyBadge(); renderFleet(); openKeysModal(); toast("Cleared saved keys"); };
    $("btn-clear-sessions").onclick = () => { S.sessions = []; S.activeSessionId = null; saveSessions(); renderSessionsList(); renderGridView(); toast("Cleared local sessions"); };
    $("btn-load-suite").onclick = () => loadSuiteIntoComposer($("suite-select").value);
    $("btn-launch").onclick = launchParallelRun;
    $("btn-go-arena").onclick = () => setView("arena");
    $("btn-go-card").onclick = () => setView("card");
    $("btn-arena-skip").onclick = loadArenaNext;
    $("run-prompts").oninput = updateCostEstimate;
    $("run-seeds").oninput = updateCostEstimate;

    $("fleet-filter").querySelectorAll("[data-filter]").forEach((b) => {
      b.onclick = () => { S.fleetFilter = b.dataset.filter; $("fleet-filter").querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b)); renderFleet(); };
    });
    $("zoom-controls").querySelectorAll("[data-size]").forEach((b) => {
      b.onclick = () => { S.tileSize = Number(b.dataset.size); $("zoom-controls").querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b)); renderGridView(); };
    });
    $("btn-add-custom").onclick = () => {
      const backend = $("ct-backend").value, pipeline = $("ct-pipeline").value.trim() || backend;
      const label = $("ct-label").value.trim() || pipeline;
      const cfg = { pipeline };
      if ($("ct-steps").value) cfg.steps = Number($("ct-steps").value);
      if ($("ct-guidance").value) cfg.guidance = Number($("ct-guidance").value);
      if ($("ct-cost").value) cfg.cost_per_image = Number($("ct-cost").value);
      S.selectedTargets.push({ id: `${backend}-${Date.now().toString(36)}`, label, backend, pipeline, cost: cfg.cost_per_image || 0.04, env: envForBackend(backend), config: cfg });
      renderFleet(); toast(`Added "${label}" to fleet`);
    };
    document.querySelectorAll("[data-vote]").forEach((b) => (b.onclick = () => submitArenaVote(b.dataset.vote)));
    ["card-prompt", "card-seed", "card-theme", "card-show-scores", "card-show-meta", "card-show-elo"].forEach((id) => ($(id).onchange = drawCardCanvas));
    $("btn-dl-canvas").onclick = () => { const a = document.createElement("a"); a.download = `diffeval-${S.activeSessionId || "card"}.png`; a.href = $("card-canvas").toDataURL("image/png"); a.click(); };
    $("btn-copy-md").onclick = async () => { await navigator.clipboard.writeText($("card-md-preview").textContent); toast("Copied Markdown scorecard!"); };
    document.querySelectorAll("[data-close-modal]").forEach((el) => (el.onclick = () => $(el.dataset.closeModal).classList.add("hidden")));

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && $("view-composer").classList.contains("active")) { e.preventDefault(); launchParallelRun(); }
      if (e.key === "Escape") { $("lightbox").classList.add("hidden"); $("keys-modal").classList.add("hidden"); $("cli-modal").classList.add("hidden"); }
      if ($("view-arena").classList.contains("active") && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        if (e.key === "1" || e.key === "ArrowLeft") submitArenaVote("left");
        else if (e.key === "2" || e.key === "ArrowRight") submitArenaVote("right");
        else if (e.key.toLowerCase() === "t") submitArenaVote("tie");
        else if (e.key.toLowerCase() === "b") submitArenaVote("both_bad");
        else if (e.key.toLowerCase() === "s") loadArenaNext();
      }
    });
  }

  init();
})();
