(() => {
  const S = {
    meta: null,
    sessions: [],
    selectedTargets: [],
    selectedMetrics: new Set(["vlm_judge", "clip_score"]),
    fleetFilter: "all",
    activeSessionId: null,
    activeBundle: null,
    activeSeed: null,
    tileSize: 270,
    sse: null,
    liveImages: {},
    liveStatus: {},
    arenaPair: null,
    lightboxCtx: null,
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  async function api(url, opts) {
    const res = await fetch(url, opts);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  function setView(name) {
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${name}`));
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.view === name));
    if (name === "arena" && S.activeBundle) loadArenaNext();
    if (name === "card" && S.activeBundle) renderCardStudio();
  }

  function hasKey(envList) {
    if (!envList || !envList.length) return "local";
    return envList.some((k) => S.meta?.keys?.[k]?.configured) ? "ok" : "missing";
  }

  function updateKeyBadge() {
    const keys = S.meta?.keys || {};
    const count = Object.entries(keys).filter(([k, v]) => k.endsWith("_KEY") || k.endsWith("_TOKEN") ? v.configured : false).length;
    const b = $("keys-badge");
    b.textContent = `${count} set`;
    b.className = `pill ${count > 0 ? "pill-ok" : "pill-muted"}`;
  }

  function renderFleet() {
    const presets = (S.meta?.presets || []).filter((p) => {
      if (S.fleetFilter === "cloud") return p.env.length > 0;
      if (S.fleetFilter === "local") return p.env.length === 0;
      return true;
    });
    const selIds = new Set(S.selectedTargets.map((t) => t.id));
    $("preset-grid").innerHTML = presets.map((p) => {
      const kState = hasKey(p.env);
      const kTitle = kState === "local" ? "Local backend (no cloud key needed)" : kState === "ok" ? `Key detected (${p.env.join("/")})` : `Missing ${p.env.join(" or ")}`;
      const costStr = p.cost > 0 ? `~$${p.cost.toFixed(3)}/img` : "local $0";
      return `<div class="preset-card ${selIds.has(p.id) ? "selected" : ""}" data-preset="${esc(p.id)}">
        <div class="preset-top">
          <span class="preset-name">${esc(p.label)}</span>
          <span class="key-dot ${kState}" title="${esc(kTitle)}"></span>
        </div>
        <div class="preset-prov">${esc(p.provider)} · <code>${esc(p.backend)}</code></div>
        <div class="preset-foot"><span>${esc(p.pipeline.slice(0, 22))}</span><span>${costStr}</span></div>
      </div>`;
    }).join("");
    $("preset-grid").querySelectorAll(".preset-card").forEach((el) => {
      el.onclick = () => togglePreset(el.dataset.preset);
    });
    renderSelectedChips();
    updateCostEstimate();
  }

  function togglePreset(id) {
    const idx = S.selectedTargets.findIndex((t) => t.id === id);
    if (idx >= 0) {
      S.selectedTargets.splice(idx, 1);
    } else {
      const p = S.meta.presets.find((x) => x.id === id);
      if (p) S.selectedTargets.push({ id: p.id, label: p.label, backend: p.backend, pipeline: p.pipeline, cost: p.cost, config: { pipeline: p.pipeline } });
    }
    renderFleet();
  }

  function renderSelectedChips() {
    $("selected-count").textContent = S.selectedTargets.length;
    $("selected-chips").innerHTML = S.selectedTargets.map((t, i) =>
      `<span class="chip active" data-rm="${i}">${esc(t.label)} <span class="chip-x">×</span></span>`
    ).join("") || `<span class="meta-text">Click models above to build your parallel fleet</span>`;
    $("selected-chips").querySelectorAll("[data-rm]").forEach((el) => {
      el.onclick = () => { S.selectedTargets.splice(Number(el.dataset.rm), 1); renderFleet(); };
    });
  }

  function parsePromptsInput() {
    return $("run-prompts").value.split("\n").map((l) => l.trim()).filter(Boolean).map((line, i) => {
      const bar = line.indexOf("|");
      if (bar > 0 && bar < 36) return { id: line.slice(0, bar).trim(), prompt: line.slice(bar + 1).trim() };
      return { id: `prompt_${i + 1}`, prompt: line };
    });
  }

  function parseSeedsInput() {
    return $("run-seeds").value.split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => !Number.isNaN(n));
  }

  function updateCostEstimate() {
    const nPrompts = parsePromptsInput().length;
    const nSeeds = Math.max(1, parseSeedsInput().length);
    const totalImgs = nPrompts * nSeeds * S.selectedTargets.length;
    const cost = S.selectedTargets.reduce((sum, t) => sum + (Number(t.cost) || 0) * nPrompts * nSeeds, 0);
    $("est-images").textContent = totalImgs;
    $("est-cost").textContent = `$${cost.toFixed(3)}`;
  }

  function renderMetricsPills() {
    const list = S.meta?.metrics || [];
    $("metric-pills").innerHTML = list.map((m) =>
      `<span class="chip ${S.selectedMetrics.has(m.name) ? "active" : ""}" data-metric="${esc(m.name)}" title="${esc(m.description)}">${esc(m.name)}</span>`
    ).join("");
    $("metric-pills").querySelectorAll("[data-metric]").forEach((el) => {
      el.onclick = () => {
        const name = el.dataset.metric;
        S.selectedMetrics.has(name) ? S.selectedMetrics.delete(name) : S.selectedMetrics.add(name);
        renderMetricsPills();
      };
    });
  }

  function loadSuiteIntoComposer(name) {
    const s = (S.meta?.suites || []).find((x) => x.name === name);
    if (!s) return;
    $("run-name").value = s.name;
    $("run-seeds").value = (s.seeds || [0]).join(",");
    $("run-prompts").value = (s.prompts || []).map((p) => `${p.id} | ${p.prompt}`).join("\n");
    updateCostEstimate();
    toast(`Loaded suite "${s.name}" (${s.prompts.length} prompts)`);
  }

  async function refreshSessions() {
    const data = await api("/api/sessions");
    S.sessions = data.sessions || [];
    $("session-list").innerHTML = S.sessions.map((s) => `
      <div class="session-item ${s.id === S.activeSessionId ? "active" : ""}" data-sid="${esc(s.id)}">
        <div class="session-item-top">
          <span>${esc(s.suite_name)}</span>
          <span class="pill ${s.status === "running" ? "pill-run" : s.status === "done" ? "pill-ok" : "pill-err"}">${esc(s.status)}</span>
        </div>
        <div class="session-item-sub">${s.num_models} models · ${s.num_prompts} prompts · ${esc(s.id.slice(0, 15))}</div>
      </div>`).join("") || `<div class="meta-text" style="padding:12px 6px">No runs yet. Launch one!</div>`;
    $("session-list").querySelectorAll(".session-item").forEach((el) => {
      el.onclick = () => openSession(el.dataset.sid);
    });
  }

  async function launchParallelRun() {
    const prompts = parsePromptsInput();
    if (!prompts.length) return toast("Add at least one prompt.");
    if (!S.selectedTargets.length) return toast("Select at least one model in the fleet.");
    const [w, h] = $("run-res").value.split("x").map(Number);
    const payload = {
      name: $("run-name").value.trim() || "eval",
      prompts,
      seeds: parseSeedsInput().length ? parseSeedsInput() : [0],
      width: w, height: h,
      metrics: Array.from(S.selectedMetrics),
      brand_brief: $("run-brief").value.trim() || null,
      rubric: $("run-rubric").value.trim() || null,
      targets: S.selectedTargets.map((t) => ({ id: t.id, label: t.label, backend: t.backend, config: t.config })),
    };
    const res = await api("/api/runs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    toast(`Launched ${S.selectedTargets.length} models in parallel!`);
    await refreshSessions();
    await openSession(res.session_id, true);
  }

  async function openSession(sid, watchStream = false) {
    if (S.sse) { S.sse.close(); S.sse = null; }
    S.activeSessionId = sid;
    S.liveImages = {};
    S.liveStatus = {};
    await refreshSessions();
    try {
      S.activeBundle = await api(`/api/sessions/${encodeURIComponent(sid)}`);
    } catch {
      setTimeout(() => openSession(sid, watchStream), 400);
      return;
    }
    const sess = S.activeBundle.session;
    S.activeSeed = (sess.seeds || [0])[0];
    $("workspace-title").textContent = `${sess.suite?.name || sid}`;
    $("workspace-meta").textContent = `${sess.models.length} models · ${(sess.suite?.prompts || []).length} prompts · ${sess.id}`;
    setView("grid");
    renderGridView();
    if (watchStream || sess.status === "running") connectSSE(sid);
  }

  function connectSSE(sid) {
    const es = new EventSource(`/api/sessions/${encodeURIComponent(sid)}/events`);
    S.sse = es;
    es.onmessage = async (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.type === "model_start") S.liveStatus[msg.model_id] = "running";
      if (msg.type === "model_done") S.liveStatus[msg.model_id] = msg.status;
      if (msg.type === "sample") {
        S.liveImages[`${msg.model_id}|${msg.prompt_id}|${msg.seed}`] = msg;
      }
      if (msg.type === "session_done" || msg.type === "model_done") {
        S.activeBundle = await api(`/api/sessions/${encodeURIComponent(sid)}`);
        await refreshSessions();
      }
      renderGridView();
      if (msg.type === "session_done") { es.close(); S.sse = null; toast("Parallel evaluation complete!"); }
    };
  }

  function sampleFor(sess, model, promptId, seed) {
    const live = S.liveImages[`${model.id}|${promptId}|${seed}`];
    if (live) return { url: `/files/${encodeURIComponent(sess.id)}/${live.path}`, latency_s: live.latency_s, cost_usd: live.cost_usd };
    const perSeed = model.results?.per_seed || [];
    const sr = perSeed.find((r) => Number(r.seed) === Number(seed));
    const sp = sr?.samples?.find((s) => s.prompt_id === promptId);
    if (!sp?.path) return null;
    const rel = model.legacy ? sp.path : `models/${model.id}/${sp.path}`;
    const vlm = sr?.metrics?.find((m) => m.name === "vlm_judge" && m.status === "ok");
    const vSample = vlm?.details?.per_sample?.find((x) => x.prompt_id === promptId);
    return { url: `/files/${encodeURIComponent(sess.id)}/${rel}`, latency_s: sp.latency_s, cost_usd: sp.cost_usd, vlm: vSample };
  }

  function renderGridView() {
    if (!S.activeBundle) {
      $("grid-empty").classList.remove("hidden");
      $("grid-content").classList.add("hidden");
      return;
    }
    $("grid-empty").classList.add("hidden");
    $("grid-content").classList.remove("hidden");
    const { session: sess, arena } = S.activeBundle;
    const models = sess.models || [];
    const eloMap = Object.fromEntries((arena?.leaderboard || []).map((r) => [r.model_id, r]));

    $("live-status-strip").innerHTML = models.map((m) => {
      const st = S.liveStatus[m.id] || m.status;
      const cls = st === "done" ? "pill-ok" : st === "error" ? "pill-err" : "pill-run";
      return `<span class="pill ${cls}" title="${esc(m.error || "")}">${esc(m.label)} · ${esc(st)}</span>`;
    }).join("");

    // Scorecard table
    const metricNames = Array.from(new Set(models.flatMap((m) => Object.keys(m.aggregate || {}))));
    const bestByMetric = {};
    for (const mn of metricNames) {
      const vals = models.map((m) => m.aggregate?.[mn]).filter((r) => r?.status === "ok" && r.mean != null);
      if (vals.length) {
        const hi = vals[0].higher_is_better !== false;
        bestByMetric[mn] = hi ? Math.max(...vals.map((v) => v.mean)) : Math.min(...vals.map((v) => v.mean));
      }
    }
    const headerCells = ["Model", "Status", ...metricNames, "Latency", "Cost / img", "Total $", "Arena Elo"]
      .map((h) => `<th>${esc(h)}</th>`).join("");
    const bodyRows = models.map((m) => {
      const tel = m.telemetry || {};
      const st = S.liveStatus[m.id] || m.status;
      const mCells = metricNames.map((mn) => {
        const r = m.aggregate?.[mn];
        if (!r) return `<td class="num">—</td>`;
        if (r.status !== "ok") {
          const reason = m.results?.per_seed?.[0]?.metrics?.find((x) => x.name === mn)?.error || r.status;
          return `<td><span class="pill ${r.status === "skipped" ? "pill-warn" : "pill-err"}" title="${esc(reason)}">${esc(r.status)}</span></td>`;
        }
        const isBest = bestByMetric[mn] != null && Math.abs(r.mean - bestByMetric[mn]) < 1e-6;
        let sub = "";
        if (mn === "vlm_judge") {
          const bc = m.results?.per_seed?.[0]?.metrics?.find((x) => x.name === "vlm_judge")?.details?.by_criterion;
          if (bc) sub = `<span class="sub-crit">${Object.entries(bc).filter(([, v]) => v != null).map(([k, v]) => `${k.slice(0, 4)}:${v.toFixed(2)}`).join(" ")}</span>`;
        }
        const std = r.std != null ? ` ±${r.std.toFixed(2)}` : "";
        return `<td class="num ${isBest ? "best" : ""}">${r.mean.toFixed(3)}${std}${sub}</td>`;
      }).join("");
      const elo = eloMap[m.id]?.matches ? `${eloMap[m.id].elo} (${eloMap[m.id].wins}W-${eloMap[m.id].losses}L)` : "—";
      return `<tr>
        <td><strong>${esc(m.label)}</strong><div class="sub-crit">${esc(m.backend)}</div></td>
        <td><span class="pill ${st === "done" ? "pill-ok" : st === "error" ? "pill-err" : "pill-run"}" title="${esc(m.error || "")}">${esc(st)}</span></td>
        ${mCells}
        <td class="num">${tel.mean_latency_s != null ? `${tel.mean_latency_s.toFixed(2)}s` : "—"}</td>
        <td class="num">${tel.cost_per_image_usd != null ? `$${tel.cost_per_image_usd.toFixed(4)}` : "—"}</td>
        <td class="num">${tel.total_cost_usd != null ? `$${tel.total_cost_usd.toFixed(4)}` : "—"}</td>
        <td class="num">${esc(elo)}</td>
      </tr>`;
    }).join("");
    $("scorecard-table").innerHTML = `<thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody>`;

    // Seed tabs
    const seeds = sess.seeds?.length ? sess.seeds : [0];
    $("seed-tabs").innerHTML = seeds.map((sd) =>
      `<button class="seg-btn ${Number(sd) === Number(S.activeSeed) ? "active" : ""}" data-seed="${sd}">Seed ${sd}</button>`
    ).join("");
    $("seed-tabs").querySelectorAll("[data-seed]").forEach((b) => {
      b.onclick = () => { S.activeSeed = Number(b.dataset.seed); renderGridView(); };
    });

    // Image matrix
    const prompts = sess.suite?.prompts || [];
    $("image-matrix").style.setProperty("--tile-size", `${S.tileSize}px`);
    $("image-matrix").innerHTML = prompts.map((pr) => {
      const tiles = models.map((m) => {
        const sp = sampleFor(sess, m, pr.id, S.activeSeed);
        const st = S.liveStatus[m.id] || m.status;
        const inner = sp
          ? `<img src="${sp.url}" loading="lazy" alt="${esc(m.label)}">`
          : `<div class="img-placeholder">${st === "error" ? `Error: ${esc((m.error || "").slice(0, 70))}` : "Generating..."}</div>`;
        const stats = [
          sp?.vlm ? `VLM ${sp.vlm.overall.toFixed(2)}` : null,
          sp?.latency_s != null ? `${sp.latency_s.toFixed(2)}s` : null,
          sp?.cost_usd != null ? `$${sp.cost_usd.toFixed(3)}` : null,
        ].filter(Boolean).join(" · ") || m.backend;
        return `<div class="img-tile" data-lb-model="${esc(m.id)}" data-lb-prompt="${esc(pr.id)}">
          <div class="img-box">${inner}</div>
          <div class="tile-meta">
            <div class="tile-model">${esc(m.label)}</div>
            <div class="tile-stats">${esc(stats)}</div>
          </div>
        </div>`;
      }).join("");
      return `<div>
        <div class="prompt-row-head"><span class="prompt-id">${esc(pr.id)}</span><span class="prompt-text">${esc(pr.prompt)}</span></div>
        <div class="tile-row">${tiles}</div>
      </div>`;
    }).join("");
    $("image-matrix").querySelectorAll(".img-tile").forEach((el) => {
      el.onclick = () => openLightbox(el.dataset.lbModel, el.dataset.lbPrompt);
    });
  }

  function openLightbox(modelId, promptId) {
    const sess = S.activeBundle?.session;
    if (!sess) return;
    const model = sess.models.find((m) => m.id === modelId);
    const pr = sess.suite.prompts.find((p) => p.id === promptId);
    const sp = model && pr ? sampleFor(sess, model, promptId, S.activeSeed) : null;
    if (!sp) return;
    S.lightboxCtx = { modelId, promptId };
    $("lb-title").textContent = `${model.label} · ${pr.id} (seed ${S.activeSeed})`;
    $("lb-img").src = sp.url;
    const critHtml = sp.vlm ? `<div class="panel" style="padding:10px;margin:0">
      <strong>VLM Judge: ${sp.vlm.overall.toFixed(3)}</strong>
      <div class="sub-crit" style="margin-top:6px">${Object.entries(sp.vlm.criteria || {}).map(([k, v]) => `${k}: ${v == null ? "N/A" : v.toFixed(2)}`).join(" · ")}</div>
      <p style="margin:8px 0 0;color:#cbd5e1;font-size:12px">${esc(sp.vlm.rationale || "")}</p>
    </div>` : "";
    $("lb-details").innerHTML = `
      <div><span class="label-sm">Prompt</span><p style="margin:4px 0 0">${esc(pr.prompt)}</p></div>
      <div class="mono">Backend: ${esc(model.backend)}<br>Latency: ${sp.latency_s != null ? sp.latency_s.toFixed(3) + "s" : "—"}<br>Cost: ${sp.cost_usd != null ? "$" + sp.cost_usd.toFixed(4) : "—"}</div>
      ${critHtml}
      <div class="meta-text">Tip: Use ← / → arrows to flip models, Esc to close.</div>`;
    $("lightbox").classList.remove("hidden");
  }

  // ---- BLIND A/B ARENA ----
  async function loadArenaNext() {
    const sess = S.activeBundle?.session;
    const doneCount = (sess?.models || []).filter((m) => m.status === "done").length;
    if (!sess || doneCount < 2) {
      $("arena-empty").classList.remove("hidden");
      $("arena-content").classList.add("hidden");
      return;
    }
    $("arena-empty").classList.add("hidden");
    $("arena-content").classList.remove("hidden");
    const data = await api(`/api/sessions/${encodeURIComponent(sess.id)}/arena/next`);
    S.activeBundle.arena = data.arena;
    S.arenaPair = data.pair;
    renderArenaPair();
    renderArenaBoard(data.arena);
  }

  function renderArenaPair() {
    const sess = S.activeBundle?.session;
    const pair = S.arenaPair;
    if (!sess || !pair) return;
    const pr = sess.suite.prompts.find((p) => p.id === pair.prompt_id);
    const mL = sess.models.find((m) => m.id === pair.left_model);
    const mR = sess.models.find((m) => m.id === pair.right_model);
    const sL = sampleFor(sess, mL, pair.prompt_id, pair.seed);
    const sR = sampleFor(sess, mR, pair.prompt_id, pair.seed);
    $("arena-prompt-box").innerHTML = `<span class="prompt-id">${esc(pair.prompt_id)} (seed ${pair.seed})</span> &nbsp; ${esc(pr?.prompt || "")}`;
    $("arena-left-img").src = sL?.url || "";
    $("arena-right-img").src = sR?.url || "";
    $("arena-left-reveal").textContent = "";
    $("arena-right-reveal").textContent = "";
  }

  async function submitArenaVote(choice) {
    if (!S.arenaPair || !S.activeBundle) return;
    const sess = S.activeBundle.session;
    const pair = S.arenaPair;
    if ($("arena-reveal").checked) {
      const mL = sess.models.find((m) => m.id === pair.left_model);
      const mR = sess.models.find((m) => m.id === pair.right_model);
      $("arena-left-reveal").textContent = mL?.label || pair.left_model;
      $("arena-right-reveal").textContent = mR?.label || pair.right_model;
    }
    const res = await api(`/api/sessions/${encodeURIComponent(sess.id)}/arena/vote`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...pair, choice }),
    });
    S.activeBundle.arena = res.arena;
    renderArenaBoard(res.arena);
    renderGridView();
    setTimeout(() => { S.arenaPair = res.next_pair; renderArenaPair(); }, $("arena-reveal").checked ? 700 : 80);
  }

  function renderArenaBoard(arena) {
    const sess = S.activeBundle?.session;
    const labels = Object.fromEntries((sess?.models || []).map((m) => [m.id, m.label]));
    const rows = arena?.leaderboard || [];
    $("arena-vote-count").textContent = `${(arena?.votes || []).length} blind votes`;
    $("arena-table").innerHTML = `<thead><tr><th>#</th><th>Model</th><th>Elo</th><th>W-L-T</th><th>Win Rate</th><th>Matches</th></tr></thead><tbody>` +
      rows.map((r, i) => `<tr>
        <td class="num">${i + 1}</td>
        <td><strong>${esc(labels[r.model_id] || r.model_id)}</strong></td>
        <td class="num ${i === 0 && r.matches ? "best" : ""}">${r.elo.toFixed(1)}</td>
        <td class="num">${r.wins}-${r.losses}-${r.ties}</td>
        <td class="num">${r.win_rate != null ? `${(r.win_rate * 100).toFixed(1)}%` : "—"}</td>
        <td class="num">${r.matches}</td>
      </tr>`).join("") + `</tbody>`;
  }

  // ---- SHAREABLE COMPARISON CARD STUDIO ----
  async function renderCardStudio() {
    if (!S.activeBundle) {
      $("card-empty").classList.remove("hidden");
      $("card-content").classList.add("hidden");
      return;
    }
    $("card-empty").classList.add("hidden");
    $("card-content").classList.remove("hidden");
    const sess = S.activeBundle.session;
    const prompts = sess.suite?.prompts || [];
    const seeds = sess.seeds?.length ? sess.seeds : [0];
    if (!$("card-prompt").options.length || $("card-prompt").dataset.sid !== sess.id) {
      $("card-prompt").dataset.sid = sess.id;
      $("card-prompt").innerHTML = `<option value="__all__">Top 3 Prompts</option>` + prompts.map((p) => `<option value="${esc(p.id)}">${esc(p.id)}: ${esc(p.prompt.slice(0, 48))}</option>`).join("");
      $("card-seed").innerHTML = seeds.map((sd) => `<option value="${sd}">Seed ${sd}</option>`).join("");
    }
    const mdRes = await fetch(`/api/sessions/${encodeURIComponent(sess.id)}/card.md`);
    $("card-md-preview").textContent = await mdRes.text();
    await drawCardCanvas();
  }

  async function drawCardCanvas() {
    const { session: sess, arena } = S.activeBundle;
    const models = sess.models.filter((m) => m.status === "done");
    if (!models.length) return;
    const selPid = $("card-prompt").value;
    const prompts = (sess.suite?.prompts || []).filter((p) => selPid === "__all__" || p.id === selPid).slice(0, 3);
    const seed = Number($("card-seed").value || 0);
    const dark = $("card-theme").value === "dark";
    const showScores = $("card-show-scores").checked;
    const showMeta = $("card-show-meta").checked;
    const showElo = $("card-show-elo").checked;
    const eloMap = Object.fromEntries((arena?.leaderboard || []).map((r) => [r.model_id, r]));

    const tile = 260, gap = 16, pad = 28, hdr = 78, rowH = tile + 86, ftr = 38;
    const w = pad * 2 + models.length * tile + (models.length - 1) * gap;
    const h = hdr + prompts.length * rowH + pad + ftr;
    const canvas = $("card-canvas");
    canvas.width = w * 2; canvas.height = h * 2;
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);

    ctx.fillStyle = dark ? "#0b0d13" : "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = dark ? "#f8fafc" : "#0f172a";
    ctx.font = "700 21px -apple-system, Inter, sans-serif";
    ctx.fillText(`diffeval · ${sess.suite?.name || sess.id}`, pad, 34);
    ctx.fillStyle = dark ? "#94a3b8" : "#475569";
    ctx.font = "500 12px ui-monospace, monospace";
    ctx.fillText(`${models.length} models · seed ${seed} · BYO-key local benchmark`, pad, 56);

    const loadImg = (url) => new Promise((resolve) => {
      const im = new Image(); im.crossOrigin = "anonymous";
      im.onload = () => resolve(im); im.onerror = () => resolve(null);
      im.src = url;
    });

    for (let ri = 0; ri < prompts.length; ri++) {
      const pr = prompts[ri];
      const y0 = hdr + ri * rowH;
      ctx.fillStyle = dark ? "#cbd5e1" : "#334155";
      ctx.font = "600 12px ui-monospace, monospace";
      ctx.fillText(`${pr.id}: ${pr.prompt.slice(0, 105)}`, pad, y0 + 12);
      for (let ci = 0; ci < models.length; ci++) {
        const m = models[ci];
        const x = pad + ci * (tile + gap), y = y0 + 22;
        ctx.fillStyle = dark ? "#151924" : "#ffffff";
        ctx.strokeStyle = dark ? "#2a3144" : "#cbd5e1";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(x, y, tile, tile + 54, 10); ctx.fill(); ctx.stroke();

        const sp = sampleFor(sess, m, pr.id, seed);
        if (sp?.url) {
          const im = await loadImg(sp.url);
          if (im) ctx.drawImage(im, x + 6, y + 6, tile - 12, tile - 12);
        }
        ctx.fillStyle = dark ? "#f1f5f9" : "#0f172a";
        ctx.font = "700 13px -apple-system, Inter, sans-serif";
        ctx.fillText(m.label.slice(0, 28), x + 10, y + tile + 19);

        const parts = [];
        if (showScores) {
          for (const k of ["vlm_judge", "clip_score", "geneval2", "ocr_accuracy"]) {
            const r = m.aggregate?.[k];
            if (r?.status === "ok" && r.mean != null) { parts.push(`${k.slice(0, 4)} ${r.mean.toFixed(2)}`); break; }
          }
        }
        if (showMeta && m.telemetry?.mean_latency_s != null) parts.push(`${m.telemetry.mean_latency_s.toFixed(1)}s`);
        if (showMeta && m.telemetry?.cost_per_image_usd != null) parts.push(`$${m.telemetry.cost_per_image_usd.toFixed(3)}`);
        if (showElo && eloMap[m.id]?.matches) parts.push(`Elo ${Math.round(eloMap[m.id].elo)}`);
        ctx.fillStyle = dark ? "#94a3b8" : "#475569";
        ctx.font = "500 11px ui-monospace, monospace";
        ctx.fillText((parts.join(" · ") || m.backend).slice(0, 36), x + 10, y + tile + 38);
      }
    }
    ctx.fillStyle = dark ? "#64748b" : "#64748b";
    ctx.font = "500 11px ui-monospace, monospace";
    ctx.fillText("Generated locally with diffeval · github.com/woletee/diffeval", pad, h - 14);
  }

  // ---- KEYS MODAL ----
  function openKeysModal() {
    const keys = S.meta?.keys || {};
    $("keys-form").innerHTML = Object.entries(keys).map(([k, info]) => `
      <label class="key-field">
        <div class="key-field-top">
          <strong>${esc(k)}</strong>
          <span class="pill ${info.configured ? "pill-ok" : "pill-muted"}">${info.configured ? esc(info.masked) : "not set"}</span>
        </div>
        <input data-key-var="${esc(k)}" type="${k.includes("KEY") || k.includes("TOKEN") ? "password" : "text"}" placeholder="${info.configured ? "Leave blank to keep current" : "Enter value..."}">
      </label>`).join("");
    $("keys-modal").classList.remove("hidden");
  }

  async function saveKeys() {
    const updates = {};
    $("keys-form").querySelectorAll("[data-key-var]").forEach((inp) => {
      if (inp.value.trim()) updates[inp.dataset.keyVar] = inp.value.trim();
    });
    const res = await api("/api/keys", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keys: updates, persist: $("keys-persist").checked }),
    });
    S.meta.keys = res.keys;
    updateKeyBadge();
    renderFleet();
    $("keys-modal").classList.add("hidden");
    toast("BYO API keys updated locally");
  }

  // ---- INIT & EVENTS ----
  async function init() {
    S.meta = await api("/api/meta");
    $("version-label").textContent = `diffeval v${S.meta.version}`;
    updateKeyBadge();

    $("ct-backend").innerHTML = (S.meta.backends || []).map((b) => `<option value="${esc(b.name)}">${esc(b.name)}</option>`).join("");
    $("suite-select").innerHTML = (S.meta.suites || []).map((s) => `<option value="${esc(s.name)}">${esc(s.name)} (${s.prompts.length} prompts)</option>`).join("");

    // Default to 2 smoke models so new users can test immediately in 1 click without keys!
    S.selectedTargets = S.meta.presets.filter((p) => p.id === "dummy-a" || p.id === "dummy-b")
      .map((p) => ({ id: p.id, label: p.label, backend: p.backend, pipeline: p.pipeline, cost: p.cost, config: { pipeline: p.pipeline } }));
    renderFleet();
    renderMetricsPills();
    loadSuiteIntoComposer("core");
    await refreshSessions();
    const initSid = new URLSearchParams(location.search).get("session");
    if (initSid && S.sessions.some((s) => s.id === initSid)) await openSession(initSid, false);

    document.querySelectorAll(".tab").forEach((t) => (t.onclick = () => setView(t.dataset.view)));
    $("btn-new-run").onclick = () => { $("workspace-title").textContent = "New Parallel Run"; setView("composer"); };
    $("btn-keys").onclick = openKeysModal;
    $("btn-save-keys").onclick = saveKeys;
    $("btn-refresh-sessions").onclick = refreshSessions;
    $("btn-load-suite").onclick = () => loadSuiteIntoComposer($("suite-select").value);
    $("btn-launch").onclick = launchParallelRun;
    $("btn-go-arena").onclick = () => setView("arena");
    $("btn-go-card").onclick = () => setView("card");
    $("btn-arena-skip").onclick = loadArenaNext;
    $("run-prompts").oninput = updateCostEstimate;
    $("run-seeds").oninput = updateCostEstimate;

    $("fleet-filter").querySelectorAll("[data-filter]").forEach((b) => {
      b.onclick = () => {
        S.fleetFilter = b.dataset.filter;
        $("fleet-filter").querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
        renderFleet();
      };
    });

    $("zoom-controls").querySelectorAll("[data-size]").forEach((b) => {
      b.onclick = () => {
        S.tileSize = Number(b.dataset.size);
        $("zoom-controls").querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
        renderGridView();
      };
    });

    $("btn-add-custom").onclick = () => {
      const backend = $("ct-backend").value;
      const pipeline = $("ct-pipeline").value.trim() || undefined;
      const label = $("ct-label").value.trim() || pipeline || backend;
      const cfg = {};
      if (pipeline) cfg.pipeline = pipeline;
      if ($("ct-lora").value.trim()) cfg.lora = $("ct-lora").value.trim();
      if ($("ct-lora-scale").value) cfg.lora_scale = Number($("ct-lora-scale").value);
      if ($("ct-steps").value) cfg.steps = Number($("ct-steps").value);
      if ($("ct-guidance").value) cfg.guidance = Number($("ct-guidance").value);
      if ($("ct-workflow").value.trim()) cfg.workflow = $("ct-workflow").value.trim();
      if ($("ct-cost").value) cfg.cost_per_image = Number($("ct-cost").value);
      const id = `${backend}-${label}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) + `-${Date.now().toString(36).slice(-3)}`;
      S.selectedTargets.push({ id, label, backend, pipeline: pipeline || backend, cost: cfg.cost_per_image || 0, config: cfg });
      renderFleet();
      toast(`Added "${label}" to fleet`);
    };

    document.querySelectorAll("[data-vote]").forEach((b) => (b.onclick = () => submitArenaVote(b.dataset.vote)));
    ["card-prompt", "card-seed", "card-theme", "card-show-scores", "card-show-meta", "card-show-elo"].forEach((id) => {
      $(id).onchange = drawCardCanvas;
    });
    $("btn-dl-canvas").onclick = () => {
      const a = document.createElement("a");
      a.download = `diffeval-${S.activeSessionId || "card"}.png`;
      a.href = $("card-canvas").toDataURL("image/png");
      a.click();
    };
    $("btn-copy-md").onclick = async () => {
      await navigator.clipboard.writeText($("card-md-preview").textContent);
      toast("Copied Markdown scorecard to clipboard!");
    };
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.onclick = () => $(el.dataset.closeModal).classList.add("hidden");
    });

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && $("view-composer").classList.contains("active")) {
        e.preventDefault(); launchParallelRun();
      }
      if (e.key === "Escape") {
        $("lightbox").classList.add("hidden");
        $("keys-modal").classList.add("hidden");
      }
      if (!$("lightbox").classList.contains("hidden") && S.lightboxCtx && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        const ms = S.activeBundle.session.models;
        const idx = ms.findIndex((m) => m.id === S.lightboxCtx.modelId);
        const next = ms[(idx + (e.key === "ArrowRight" ? 1 : -1) + ms.length) % ms.length];
        openLightbox(next.id, S.lightboxCtx.promptId);
      }
      if ($("view-arena").classList.contains("active") && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        if (e.key === "1" || e.key === "ArrowLeft") submitArenaVote("left");
        else if (e.key === "2" || e.key === "ArrowRight") submitArenaVote("right");
        else if (e.key.toLowerCase() === "t") submitArenaVote("tie");
        else if (e.key.toLowerCase() === "b") submitArenaVote("both_bad");
        else if (e.key.toLowerCase() === "s") loadArenaNext();
      }
    });
  }

  init().catch((err) => toast(`Init error: ${err.message}`));
})();
