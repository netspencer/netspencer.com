/**
 * Bespoke interactive exhibits for "What compounded — 2026 at Delphi".
 * Every metric, architecture detail, and quote comes directly from Spencer's essay.
 */

function mountArgusReplay(el) {
  let scenario = 'nigeria'
  let improved = false
  let inputPlugin = 'trace'

  const render = () => {
    const isPluginMode = scenario === 'plugins'

    let contentHtml = ''
    if (scenario === 'nigeria') {
      contentHtml = `
        <div class="ex-grid-2">
          <div class="ex-panel">
            <p class="ex-label">Trace Input · Replay ID</p>
            <p class="ex-mono" style="margin:0 0 0.5rem; color: var(--ink-muted);">trace_jan_nigeria_014</p>
            <p style="margin:0 0 0.65rem; font-size:0.9rem;"><strong>User:</strong> “What’s the capital of Nigeria?”</p>
            <p class="ex-caption"><strong>Mind’s source material:</strong> 0 passages mention Nigeria or Abuja.</p>
          </div>
          <div class="ex-panel ex-panel--dark">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.45rem;">
              <p class="ex-label" style="margin:0;">Streamed Output</p>
              <span class="ex-badge ${improved ? 'ex-badge--pass' : 'ex-badge--fail'}" style="background:${improved ? 'rgba(89,179,126,0.22)' : 'rgba(217,79,61,0.24)'}; color:${improved ? '#b7efc9' : '#ffb8ad'};">
                ${improved ? 'PASS · Grounded' : 'FAIL · Source leak'}
              </span>
            </div>
            <p class="trace-stream">
              ${
                improved
                  ? '<span class="is-good">“I haven’t written or spoken about that in my material, so I don’t want to speak for myself on it.”</span>'
                  : '“<span class="is-leak">Abuja</span> — actually, wait, I should stick to what I’ve actually shared, and that isn’t in my material.”'
              }
            </p>
            <p class="ex-caption" style="color:var(--dark-muted); margin-top:0.75rem;">
              ${
                improved
                  ? 'With Argus regression guardrails in place, the model respects the limits of what this person gave us before a single token streams.'
                  : 'The base model knew the fact and blurted it out before self-correcting mid-sentence. By then, it had already streamed to the user.'
              }
            </p>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem;">
          <div class="ex-tabs">
            <button type="button" class="ex-tab ${!improved ? 'is-active' : ''}" data-improved="false">Before grounding eval</button>
            <button type="button" class="ex-tab ${improved ? 'is-active' : ''}" data-improved="true">With Argus regression suite</button>
          </div>
          <span class="ex-caption">Factually right, product-wise wrong.</span>
        </div>
      `
    } else if (scenario === 'retrieval') {
      const ctxPct = improved ? 33 : 100
      contentHtml = `
        <div class="ex-grid-2">
          <div class="ex-panel">
            <p class="ex-label">Multi-Turn Trace</p>
            <p style="margin:0 0 0.4rem; font-size:0.88rem;"><strong>Turn 1:</strong> “Where did you grow up?”</p>
            <p style="margin:0 0 0.7rem; font-size:0.88rem;"><strong>Turn 2:</strong> “What was that like?”</p>
            <p class="ex-label" style="margin-top:0.5rem;">Retrieved Context Volume</p>
            <div class="ex-bar-track" style="margin-bottom:0.35rem;">
              <div class="ex-bar-fill ${improved ? 'ex-bar-fill--pine' : ''}" style="width:${ctxPct}%;"></div>
            </div>
            <p class="ex-mono" style="margin:0; font-size:0.74rem; color:var(--ink-soft);">
              ${improved ? '~33% of prior text (merged & fused · ~2/3 cut)' : '100% raw parallel fan-out (20+ overlapping chunks)'}
            </p>
          </div>
          <div class="ex-panel ex-panel--dark">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.45rem;">
              <p class="ex-label" style="margin:0;">Latency &amp; Conversation Quality</p>
              <span class="ex-badge" style="background:${improved ? 'rgba(89,179,126,0.22)' : 'rgba(242,183,97,0.2)'}; color:${improved ? '#b7efc9' : '#f7d294'};">
                ${improved ? '3–5s budget · Human detail kept' : 'Bloated context · Instruction drift'}
              </span>
            </div>
            <p class="trace-stream">
              ${
                improved
                  ? 'Searches multiple angles, fuses ranks, merges overlapping passages from the same document — <span class="is-good">leaving room for the story about your dad teaching you to surf</span>.'
                  : 'Every query angle brings back overlapping slices of the same documents. The model reads a wall of text, ignores tone instructions, and gives a sprawling answer.'
              }
            </p>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem;">
          <div class="ex-tabs">
            <button type="button" class="ex-tab ${!improved ? 'is-active' : ''}" data-improved="false">Raw parallel retrieval</button>
            <button type="button" class="ex-tab ${improved ? 'is-active' : ''}" data-improved="true">Fused &amp; merged (−2/3 text)</button>
          </div>
          <span class="ex-caption">Target budget: 3–5 seconds total, retrieval included.</span>
        </div>
      `
    } else if (isPluginMode) {
      const isRed = inputPlugin === 'redteam'
      contentHtml = `
        <div class="trace-pipeline">
          <div class="trace-node ${isRed ? 'is-swapped' : ''}">
            <span class="ex-label" style="margin-bottom:0.2rem;">Plugin 1 · Inputs</span>
            <strong>${isRed ? 'Sarosh’s Red-Teaming Agent' : 'Recorded Production Traces'}</strong>
            <span class="ex-caption">${isRed ? 'Active participant trying to break the mind across multi-turn traps.' : 'Real customer complaints & ~20-question regression runs.'}</span>
          </div>
          <div class="trace-node">
            <span class="ex-label" style="margin-bottom:0.2rem;">Plugin 2 · System Under Test</span>
            <strong>Conversational Agent</strong>
            <span class="ex-caption">Swap retriever, prompt, or model without touching the harness.</span>
          </div>
          <div class="trace-node">
            <span class="ex-label" style="margin-bottom:0.2rem;">Plugin 3 · Evaluator</span>
            <strong>Nightly &amp; PR Evals</strong>
            <span class="ex-caption">Scores grounding, retrieval recall, and conversational fidelity.</span>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem;">
          <div class="ex-tabs">
            <button type="button" class="ex-tab ${!isRed ? 'is-active' : ''}" data-input-plugin="trace">Input: Recorded traces</button>
            <button type="button" class="ex-tab ${isRed ? 'is-active' : ''}" data-input-plugin="redteam">Input: Red-teaming agent</button>
          </div>
          <span class="ex-caption">First proof that January’s tool could compound for someone else.</span>
        </div>
      `
    }

    el.innerHTML = `
      <div class="ex-tabs" role="tablist" aria-label="Argus scenarios">
        <button type="button" class="ex-tab ${scenario === 'nigeria' ? 'is-active' : ''}" data-scenario="nigeria">1. The Nigeria test</button>
        <button type="button" class="ex-tab ${scenario === 'retrieval' ? 'is-active' : ''}" data-scenario="retrieval">2. Retrieval −2/3</button>
        <button type="button" class="ex-tab ${scenario === 'plugins' ? 'is-active' : ''}" data-scenario="plugins">3. Plugin architecture</button>
      </div>
      ${contentHtml}
    `
  }

  el.addEventListener('click', (e) => {
    const sc = e.target.closest('[data-scenario]')
    if (sc) {
      scenario = sc.dataset.scenario
      render()
      return
    }
    const imp = e.target.closest('[data-improved]')
    if (imp) {
      improved = imp.dataset.improved === 'true'
      render()
      return
    }
    const pl = e.target.closest('[data-input-plugin]')
    if (pl) {
      inputPlugin = pl.dataset.inputPlugin
      render()
    }
  })

  render()
}

function mountDomainOnion(el) {
  let tab = 'domain'
  let modelView = 'new'
  let week = 6

  const weekDetails = (w) => {
    if (w <= 3) {
      return {
        phase: 'Inner core & schema',
        team: 'Small core team · Rest of team still shipping features',
        desc: 'Iterating on the user-centered schema, core domain module, OpenAPI client generation, and first working vertical slice (create account → log back in).',
        rings: ['active', 'locked', 'locked'],
      }
    }
    if (w <= 6) {
      return {
        phase: 'Two-repo spec factory opens up',
        team: 'Expanding to full engineering team (~Week 6)',
        desc: 'Old-repo agents extract behavior & edge cases into specs. New-repo agents implement cleanly against the working vertical slice. Around this handoff, Spencer deletes Slack for 8 days in Turks & Caicos.',
        rings: ['done', 'active', 'locked'],
      }
    }
    if (w <= 10) {
      return {
        phase: 'Outer creator & premium layers + side-by-side browser tests',
        team: 'Full engineering team on rebuild',
        desc: 'Outer creator features plug cleanly onto stabilized inner layers. Old and new UIs run side by side in the browser; staging DB drops and rebuilds continuously from snapshots.',
        rings: ['done', 'done', 'active'],
      }
    }
    return {
      phase: 'Production audits & Week 12 DNS cutover',
      team: 'Full team · Zero-downtime launch',
      desc: 'Production snapshot audits catch final edge cases; Debezium/Kafka CDC keeps the new database current for days. DNS flips in Week 12 with zero downtime and every high-paying customer retained.',
      rings: ['done', 'done', 'done'],
    }
  }

  const render = () => {
    let bodyHtml = ''

    if (tab === 'domain') {
      const isNew = modelView === 'new'
      bodyHtml = `
        <div class="ex-tabs">
          <button type="button" class="ex-tab ${!isNew ? 'is-active' : ''}" data-model="old">Old model: You owned a Delphi</button>
          <button type="button" class="ex-tab ${isNew ? 'is-active' : ''}" data-model="new">New model: You are your Delphi</button>
        </div>
        <div class="ex-grid-2">
          <div class="ex-panel">
            <p class="ex-label">Identity Question: “Who owns this username?”</p>
            ${
              isNew
                ? `
                  <div style="display:flex; flex-direction:column; gap:0.45rem; font-size:0.84rem;">
                    <div class="cutover-box is-pine"><strong>User (Center)</strong></div>
                    <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:0.4rem;">
                      <div class="cutover-box">Auth Account</div>
                      <div class="cutover-box">Profile (visit you)</div>
                      <div class="cutover-box">Digital Mind</div>
                      <div class="cutover-box">Entitlements</div>
                    </div>
                    <div class="cutover-box">Threads &amp; Messages</div>
                  </div>
                `
                : `
                  <div style="display:flex; flex-direction:column; gap:0.45rem; font-size:0.84rem;">
                    <div class="cutover-box is-highlight">User ↔ Many “Clones” ↔ Many Managers</div>
                    <p class="ex-caption">Which clone is active? Which is default? Which pieces of state belong to the user vs. the clone? Even a simple React component needed a whole theory of Delphi’s history.</p>
                  </div>
                `
            }
          </div>
          <div class="ex-panel">
            <p class="ex-label">Two-Repository Agent Bridge</p>
            <div style="display:flex; flex-direction:column; gap:0.5rem;">
              <div class="cutover-box"><strong>Old Repo Agents</strong><br/><span style="opacity:0.75;">Interrogate legacy code &amp; edge cases</span></div>
              <div style="text-align:center;" class="cutover-arrow">&darr; Written Spec &amp; Acceptance Criteria &darr;</div>
              <div class="cutover-box is-pine"><strong>New Repo Agents</strong><br/><span style="opacity:0.8;">Fresh context · Zero legacy patterns</span></div>
            </div>
            <p class="ex-caption" style="margin-top:0.65rem;">
              The old system knew what to build. The new one knew how to build it.
            </p>
          </div>
        </div>
      `
    } else {
      const info = weekDetails(week)
      const ringCls = (s) => (s === 'done' ? 'is-done' : s === 'active' ? 'is-active' : '')
      bodyHtml = `
        <div class="week-slider-wrap">
          <div class="week-slider-head">
            <strong style="font-family:var(--font-display); font-size:1.05rem;">Week ${week} of 12 — ${info.phase}</strong>
            <span class="ex-mono" style="color:var(--accent);">${week === 6 ? 'Turks & Caicos · 8 days off Slack' : info.team}</span>
          </div>
          <input type="range" min="1" max="12" step="1" value="${week}" class="week-slider" aria-label="Rebuild week" />
        </div>

        <div class="onion-rings">
          <div class="onion-ring ${ringCls(info.rings[0])}">
            <p class="ex-label" style="margin-bottom:0.2rem;">Ring 1 · Core</p>
            <strong style="font-size:0.85rem;">Auth, Users, Minds, Chat</strong>
            <p class="ex-caption" style="margin-top:0.25rem;">Must stabilize first so outer work never invents inner abstractions.</p>
          </div>
          <div class="onion-ring ${ringCls(info.rings[1])}">
            <p class="ex-label" style="margin-bottom:0.2rem;">Ring 2 · Vertical Slice</p>
            <strong style="font-size:0.85rem;">Specs + OpenAPI + Design System</strong>
            <p class="ex-caption" style="margin-top:0.25rem;">Working example lets the full team &amp; coding agents fan out safely.</p>
          </div>
          <div class="onion-ring ${ringCls(info.rings[2])}">
            <p class="ex-label" style="margin-bottom:0.2rem;">Ring 3 · Outer Shell</p>
            <strong style="font-size:0.85rem;">Creator &amp; Premium Features</strong>
            <p class="ex-caption" style="margin-top:0.25rem;">Side-by-side browser verification against legacy production.</p>
          </div>
        </div>
        <p class="ex-caption">${info.desc}</p>
      `
    }

    el.innerHTML = `
      <div class="ex-tabs">
        <button type="button" class="ex-tab ${tab === 'domain' ? 'is-active' : ''}" data-tab="domain">Domain flip &amp; two-repo bridge</button>
        <button type="button" class="ex-tab ${tab === 'onion' ? 'is-active' : ''}" data-tab="onion">12-week onion sequencer</button>
      </div>
      ${bodyHtml}
    `
  }

  el.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab]')
    if (t) {
      tab = t.dataset.tab
      render()
      return
    }
    const m = e.target.closest('[data-model]')
    if (m) {
      modelView = m.dataset.model
      render()
    }
  })

  el.addEventListener('input', (e) => {
    if (e.target.classList.contains('week-slider')) {
      week = Number(e.target.value)
      render()
    }
  })

  render()
}

function mountCutoverSimulator(el) {
  let stage = 0
  let writeSide = 'old'

  const stages = [
    {
      num: '01',
      name: 'Capture First',
      diagram: `
        <div class="cutover-box is-highlight">Old DB</div>
        <span class="cutover-arrow">&rarr;</span>
        <div class="cutover-box is-highlight">Debezium CDC</div>
        <span class="cutover-arrow">&rarr;</span>
        <div class="cutover-box is-highlight">Kafka Stream</div>
        <span class="cutover-arrow">&rarr;</span>
        <div class="cutover-box">Held for Replay</div>
      `,
      note: 'Started Debezium → Kafka before taking the bulk snapshot. Chose overlap over a gap; ordered processing and timestamped upserts handled repeat events safely.',
    },
    {
      num: '02',
      name: 'Shared Transform',
      diagram: `
        <div class="cutover-box">Bulk Snapshot</div>
        <span class="cutover-arrow">+</span>
        <div class="cutover-box">Kafka Live Events</div>
        <span class="cutover-arrow">&rarr;</span>
        <div class="cutover-box is-pine">Same Transform Logic + Redis Key Cache</div>
        <span class="cutover-arrow">&rarr;</span>
        <div class="cutover-box is-pine">New DB</div>
      `,
      note: 'Both snapshot rows and live CDC events flowed through identical transformation code. Pivotal tables (users, clones, relationships) mapped first; Redis cached lookups only — nothing lived exclusively there.',
    },
    {
      num: '03',
      name: 'Rehearse & Audit',
      diagram: `
        <div class="cutover-box">Drop &amp; Rebuild Staging</div>
        <span class="cutover-arrow">&rarr;</span>
        <div class="cutover-box is-pine">1:1 Checksums (Messages/Content)</div>
        <span class="cutover-arrow">+</span>
        <div class="cutover-box is-highlight">Manual Prod Audits</div>
      `,
      note: 'Everyone building the new product was exercising migrated staging data daily. Manual audits on production snapshots caught ownership edge cases that shared-code checks couldn’t catch on their own.',
    },
    {
      num: '04',
      name: 'DNS Switch',
      diagram: '',
      note: 'Two complete products ran simultaneously during DNS propagation. One-way forward replication kept old writes flowing forward, while new writes stayed in the new product.',
    },
  ]

  const render = () => {
    const s = stages[stage]
    const dnsSimHtml =
      stage === 3
        ? `
          <div class="ex-panel">
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.75rem;">
              <p class="ex-label" style="margin:0;">Simulate a live write during DNS propagation</p>
              <div class="ex-tabs">
                <button type="button" class="ex-tab ${writeSide === 'old' ? 'is-active' : ''}" data-write="old">Visitor hits Old Product</button>
                <button type="button" class="ex-tab ${writeSide === 'new' ? 'is-active' : ''}" data-write="new">Visitor hits New Product</button>
              </div>
            </div>
            <div class="cutover-diagram">
              <div class="cutover-box ${writeSide === 'old' ? 'is-highlight' : ''}">Old Product DB</div>
              <span class="cutover-arrow">${writeSide === 'old' ? '&#8594; CDC flows forward &#8594;' : '&#10005; no reverse sync'}</span>
              <div class="cutover-box ${writeSide === 'new' ? 'is-pine' : 'is-highlight'}">New Product DB</div>
            </div>
            <p class="ex-caption" style="margin-top:0.7rem;">
              ${
                writeSide === 'old'
                  ? '<strong>Old write:</strong> Captured by Debezium → Kafka and replicated forward into the new database automatically.'
                  : '<strong>New write:</strong> Written exclusively to the new database. Once accepted, flipping DNS back alone could not restore the full state of the business — zero-downtime commitment.'
              }
            </p>
          </div>
        `
        : `<div class="cutover-diagram">${s.diagram}</div>`

    el.innerHTML = `
      <div class="cutover-stages">
        ${stages
          .map(
            (st, idx) => `
          <button type="button" class="cutover-stage-btn ${idx === stage ? 'is-active' : ''}" data-stage="${idx}">
            <span class="cutover-stage-num">STEP ${st.num}</span>
            <span class="cutover-stage-name">${st.name}</span>
          </button>
        `
          )
          .join('')}
      </div>
      ${dnsSimHtml}
      <p class="ex-caption">${s.note}</p>
    `
  }

  el.addEventListener('click', (e) => {
    const stBtn = e.target.closest('[data-stage]')
    if (stBtn) {
      stage = Number(stBtn.dataset.stage)
      render()
      return
    }
    const wBtn = e.target.closest('[data-write]')
    if (wBtn) {
      writeSide = wBtn.dataset.write
      render()
    }
  })

  render()
}

function mountSearchRankingLab(el) {
  let intent = 'problem'
  let damped = true
  let reranker = 'multidim'

  const intents = {
    name: {
      label: 'Name lookup',
      example: '“Spencer Schoeben”',
      weights: { identity: 78, content: 12, career: 10 },
      note: 'Identity dominates. Skips the 50-candidate LLM rubric reranker.',
    },
    role: {
      label: 'Role / craft',
      example: '“sleep coach”',
      weights: { identity: 34, content: 33, career: 33 },
      note: 'Profile, content, and career/life-era evidence carry equal weight, with an agreement bonus across sources.',
    },
    problem: {
      label: 'Life situation',
      example: '“I’m struggling with my kid’s behavior”',
      weights: { identity: 14, content: 56, career: 30 },
      note: 'Content leads, backed by life eras and multi-interpretation query expansion across up to 4 angles.',
    },
  }

  const render = () => {
    const cur = intents[intent]
    const strongFits = damped ? 4.9 : 3.7
    const largestShare = damped ? 32 : 50

    const isMulti = reranker === 'multidim'

    el.innerHTML = `
      <div class="ex-panel">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.65rem;">
          <p class="ex-label" style="margin:0;">1. Three-Source Intent Blend</p>
          <div class="ex-tabs">
            ${Object.entries(intents)
              .map(
                ([k, v]) =>
                  `<button type="button" class="ex-tab ${intent === k ? 'is-active' : ''}" data-intent="${k}">${v.label}</button>`
              )
              .join('')}
          </div>
        </div>
        <p style="margin:0 0 0.7rem; font-size:0.86rem;"><strong>Query:</strong> ${cur.example}</p>
        <div style="display:flex; flex-direction:column; gap:0.48rem;">
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.76rem; margin-bottom:0.2rem;">
              <span>Who you say you are (Identity / Profile)</span>
              <span class="ex-mono">${cur.weights.identity}%</span>
            </div>
            <div class="ex-bar-track"><div class="ex-bar-fill ex-bar-fill--ink" style="width:${cur.weights.identity}%;"></div></div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.76rem; margin-bottom:0.2rem;">
              <span>What you’ve said (Content)</span>
              <span class="ex-mono">${cur.weights.content}%</span>
            </div>
            <div class="ex-bar-track"><div class="ex-bar-fill" style="width:${cur.weights.content}%;"></div></div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.76rem; margin-bottom:0.2rem;">
              <span>What you’ve done (Career &amp; Life Eras)</span>
              <span class="ex-mono">${cur.weights.career}%</span>
            </div>
            <div class="ex-bar-track"><div class="ex-bar-fill ex-bar-fill--pine" style="width:${cur.weights.career}%;"></div></div>
          </div>
        </div>
        <p class="ex-caption" style="margin-top:0.65rem;">${cur.note}</p>
      </div>

      <div class="ex-grid-2">
        <div class="ex-panel">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.65rem;">
            <p class="ex-label" style="margin:0;">2. Ballot-Box Damping (100 queries)</p>
            <button type="button" class="ex-tab is-active" data-toggle-damp="true">
              ${damped ? 'Damped (Cap 3 + log)' : 'Uncapped votes'}
            </button>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.6rem;">
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.78rem; margin-bottom:0.2rem;">
                <span>Strong fits in top 20</span>
                <strong class="ex-mono">${strongFits.toFixed(1)}</strong>
              </div>
              <div class="ex-bar-track"><div class="ex-bar-fill ex-bar-fill--pine" style="width:${(strongFits / 6) * 100}%;"></div></div>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.78rem; margin-bottom:0.2rem;">
                <span>Largest profiles’ share of slots</span>
                <strong class="ex-mono">${largestShare}%</strong>
              </div>
              <div class="ex-bar-track"><div class="ex-bar-fill" style="width:${largestShare}%;"></div></div>
            </div>
          </div>
          <p class="ex-caption" style="margin-top:0.65rem;">
            ${damped ? 'Fewer votes per person surfaced more good people (+1.2 strong fits/query).' : 'Prolific podcasters filled half of the first 20 slots by volume alone.'}
          </p>
        </div>

        <div class="ex-panel">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.65rem;">
            <p class="ex-label" style="margin:0;">3. Live Experiment (5 days)</p>
            <div class="ex-tabs">
              <button type="button" class="ex-tab ${!isMulti ? 'is-active' : ''}" data-reranker="tiered">Tiered</button>
              <button type="button" class="ex-tab ${isMulti ? 'is-active' : ''}" data-reranker="multidim">Multi-dim</button>
            </div>
          </div>
          <div style="display:flex; flex-direction:column; gap:0.55rem;">
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.78rem; margin-bottom:0.2rem;">
                <span>Offline nDCG@5</span>
                <strong class="ex-mono">${isMulti ? '0.78' : '0.73'}</strong>
              </div>
              <div class="ex-bar-track"><div class="ex-bar-fill ex-bar-fill--ink" style="width:${isMulti ? 78 : 73}%;"></div></div>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.78rem; margin-bottom:0.2rem;">
                <span>Picked someone &amp; messaged</span>
                <strong class="ex-mono">${isMulti ? '22.8%' : '18.4%'}</strong>
              </div>
              <div class="ex-bar-track"><div class="ex-bar-fill" style="width:${isMulti ? 22.8 * 3 : 18.4 * 3}%;"></div></div>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.78rem; margin-bottom:0.2rem;">
                <span>Reached 2+ messages</span>
                <strong class="ex-mono">${isMulti ? '14.1% (27/191)' : '7.8% (15/193)'}</strong>
              </div>
              <div class="ex-bar-track"><div class="ex-bar-fill ex-bar-fill--pine" style="width:${isMulti ? 14.1 * 4.5 : 7.8 * 4.5}%;"></div></div>
            </div>
          </div>
          <p class="ex-caption" style="margin-top:0.65rem;">
            ${isMulti ? 'Scoring dimensions independently also halved irrelevant people promoted into the top 5.' : 'Earlier tiered evaluator baseline from the 5-day live comparison.'}
          </p>
        </div>
      </div>
    `
  }

  el.addEventListener('click', (e) => {
    const intBtn = e.target.closest('[data-intent]')
    if (intBtn) {
      intent = intBtn.dataset.intent
      render()
      return
    }
    if (e.target.closest('[data-toggle-damp]')) {
      damped = !damped
      render()
      return
    }
    const rBtn = e.target.closest('[data-reranker]')
    if (rBtn) {
      reranker = rBtn.dataset.reranker
      render()
    }
  })

  render()
}

function mountPronounExperiment(el) {
  let mode = 'firstPerson'

  const render = () => {
    let bodyHtml = ''

    if (mode === 'earlier') {
      bodyHtml = `
        <div class="ex-grid-2">
          <div class="ex-panel">
            <p class="ex-label">“Sounds like a person speaking”</p>
            <strong style="font-family:var(--font-display); font-size:1.85rem;">37%</strong>
          </div>
          <div class="ex-panel">
            <p class="ex-label">Opening with “I don’t buy…”</p>
            <strong style="font-family:var(--font-display); font-size:1.85rem;">1 of 49</strong>
          </div>
        </div>
        <div class="persp-feed">
          <div class="persp-card">
            <div class="persp-author">Illustrative card 01 · Neutral third-person drift</div>
            <p class="persp-text">Leaving a startup often depends on vesting schedules, personal runway, and whether the founder still sees a path to learning.</p>
          </div>
          <div class="persp-card">
            <div class="persp-author">Illustrative card 02 · No person inside the line</div>
            <p class="persp-text">When evaluating a career transition, it can be helpful to weigh mission alignment alongside long-term financial stability.</p>
          </div>
        </div>
        <p class="ex-caption">Too many lines had no person in them — accurate enough, but nobody you’d bother clicking on.</p>
      `
    } else if (mode === 'firstPerson') {
      bodyHtml = `
        <div class="ex-grid-2">
          <div class="ex-panel">
            <p class="ex-label">“Sounds like a person speaking”</p>
            <strong style="font-family:var(--font-display); font-size:1.85rem; color:var(--pine);">90%</strong>
          </div>
          <div class="ex-panel">
            <p class="ex-label">Opening with “I don’t buy…”</p>
            <strong style="font-family:var(--font-display); font-size:1.85rem; color:var(--danger);">35 of 49</strong>
          </div>
        </div>
        <div class="persp-feed">
          <div class="persp-card">
            <div class="persp-author">Person A · Same guy in a different jacket</div>
            <p class="persp-text"><span class="persp-repeat">I don’t buy</span> the idea that you should wait until your cliff to leave a startup that’s already stalled.</p>
          </div>
          <div class="persp-card">
            <div class="persp-author">Person B · Same guy again</div>
            <p class="persp-text"><span class="persp-repeat">I don’t buy</span> that staying through a hard quarter builds grit when you’ve stopped believing in the product.</p>
          </div>
          <div class="persp-card">
            <div class="persp-author">Person C · And again (35 of 49 cards)</div>
            <p class="persp-text"><span class="persp-repeat">I don’t buy</span> waiting for a clean exit before talking openly about what you want to build next.</p>
          </div>
        </div>
        <p class="ex-caption">The metric jumped from 37% to 90% because the scorer picked up the first-person pronoun more readily than the actual voice. Every card looked strong alone — and terrible together on one page.</p>
      `
    } else {
      bodyHtml = `
        <div class="ex-panel">
          <p class="ex-label">The evaluation order that fixed the page</p>
          <ol style="margin:0.4rem 0 0; padding-left:1.25rem; display:flex; flex-direction:column; gap:0.4rem; font-size:0.9rem; line-height:1.5;">
            <li><strong>Grounding first</strong> — backed by the person’s own words (and verbatim quote check on prepared cards, not a podcast guest’s story).</li>
            <li><strong>A real take</strong> — one clear point in ~20–35 words. No “it depends.” No question back.</li>
            <li><strong>Something only this person could say</strong> — tested by hiding the names, shuffling the cards, and asking a judge to put the names back.</li>
            <li><strong>Page-level diversity + voice</strong> — how many distinct answers does the page actually offer, while still allowing genuine agreement?</li>
          </ol>
        </div>
      `
    }

    el.innerHTML = `
      <div class="ex-tabs">
        <button type="button" class="ex-tab ${mode === 'earlier' ? 'is-active' : ''}" data-mode="earlier">Earlier version (37%)</button>
        <button type="button" class="ex-tab ${mode === 'firstPerson' ? 'is-active' : ''}" data-mode="firstPerson">First-person prompt (90%)</button>
        <button type="button" class="ex-tab ${mode === 'rubric' ? 'is-active' : ''}" data-mode="rubric">The name-shuffle rubric</button>
      </div>
      ${bodyHtml}
    `
  }

  el.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mode]')
    if (btn) {
      mode = btn.dataset.mode
      render()
    }
  })

  render()
}

function mountThreeWaysProfile(el) {
  let format = 'ask'

  const formats = {
    resume: {
      badge: 'Format 1 · Résumé',
      line: 'Founding engineer at Delphi.',
      visitorWork: 'Visitor sees a job title and has to guess what happened there or what to ask.',
      cta: 'No obvious next question',
    },
    experience: {
      badge: 'Format 2 · Experience',
      line: 'I led a twelve-week rebuild of our product.',
      visitorWork: 'Gets beyond titles and tells a story — but still asks the visitor to read a lot and invent a question.',
      cta: 'Visitor still has to figure out what to ask',
    },
    ask: {
      badge: 'Format 3 · Ask me about',
      line: 'Why I deleted Slack halfway through the rebuild.',
      visitorWork: 'Shorter, personal, impossible to put on a résumé — turns a person directly into a question worth asking.',
      cta: 'Tap to start chatting immediately →',
    },
  }

  const render = () => {
    const f = formats[format]
    el.innerHTML = `
      <div class="ex-tabs">
        <button type="button" class="ex-tab ${format === 'resume' ? 'is-active' : ''}" data-fmt="resume">Résumé</button>
        <button type="button" class="ex-tab ${format === 'experience' ? 'is-active' : ''}" data-fmt="experience">Experience</button>
        <button type="button" class="ex-tab ${format === 'ask' ? 'is-active' : ''}" data-fmt="ask">Ask me about</button>
      </div>

      <div class="profile-demo-card">
        <div class="profile-demo-top">
          <span class="profile-demo-name">Spencer Schoeben</span>
          <span class="ex-badge ${format === 'ask' ? 'ex-badge--pass' : 'ex-badge--warn'}">${f.badge}</span>
        </div>
        <p class="profile-demo-line">“${f.line}”</p>
        <div class="profile-demo-prompt">
          <span class="ex-mono" style="color:${format === 'ask' ? 'var(--pine)' : 'var(--ink-muted)'};">${f.cta}</span>
        </div>
      </div>

      <p class="ex-caption">${f.visitorWork}</p>
    `
  }

  el.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-fmt]')
    if (btn) {
      format = btn.dataset.fmt
      render()
    }
  })

  render()
}

function mountHillClimber(el) {
  let run = 'experiences'

  const render = () => {
    const isExp = run === 'experiences'
    const steps = isExp
      ? [
          { tag: 'Base ×3', text: 'Run v21 baseline three times to measure natural noise band (plus no-op control)', status: 'BASE', cls: '' },
          { tag: 'Iter 01', text: 'Read worst failures → single hypothesis → edit prompt / reasoning budget → beat noise on train + val', status: 'KEEP', cls: 'is-kept' },
          { tag: 'Iter 02', text: 'Style gain caused grounding regression on frozen guardrail check', status: 'REVERT', cls: 'is-reverted' },
          { tag: 'v21 → v35', text: 'Sequential hill-climbing across prompts, models, and call counts; human reviews final PR', status: 'SHIPPED', cls: 'is-kept' },
        ]
      : [
          { tag: 'Base ×3', text: 'Strict search harness: must beat noise on train, improve validation, keep known-good results', status: 'BASE', cls: '' },
          { tag: 'Var 1–3', text: 'Three sequential hypotheses fail to clear validation + guardrail bar → reverted', status: 'REVERT', cls: 'is-reverted' },
          { tag: 'Var 4–10', text: 'All ten variants rejected by frozen scorer & different-family model judge', status: '0 / 10', cls: 'is-reverted' },
          { tag: 'Stop rule', text: 'Skill stops at budget / 3 fruitless steps → time for a human to read actual searches again', status: 'HUMAN', cls: '' },
        ]

    el.innerHTML = `
      <div class="ex-tabs">
        <button type="button" class="ex-tab ${isExp ? 'is-active' : ''}" data-run="experiences">Experiences writer (v21 → v35)</button>
        <button type="button" class="ex-tab ${!isExp ? 'is-active' : ''}" data-run="search">Search harness (0/10 rejected)</button>
      </div>

      <div class="ex-grid-2">
        <div class="ex-panel">
          <p class="ex-label">Agent Can Edit</p>
          <p style="margin:0; font-size:0.86rem;">Prompt, model choice, reasoning budget, number of calls — one hypothesis and one edit at a time.</p>
        </div>
        <div class="ex-panel">
          <p class="ex-label">Locked Out of Reach (Frozen)</p>
          <p style="margin:0; font-size:0.86rem;">Frozen dataset, scorer, validation split, guardrails, and cross-family judge. Because the easiest way up the hill is to move the hill.</p>
        </div>
      </div>

      <div class="hill-steps">
        ${steps
          .map(
            (st) => `
          <div class="hill-row ${st.cls}">
            <span class="ex-mono" style="color:var(--ink-muted);">${st.tag}</span>
            <span>${st.text}</span>
            <span class="ex-badge ${st.status === 'KEEP' || st.status === 'SHIPPED' ? 'ex-badge--pass' : st.status === 'REVERT' || st.status === '0 / 10' ? 'ex-badge--fail' : 'ex-badge--warn'}">${st.status}</span>
          </div>
        `
          )
          .join('')}
      </div>
    `
  }

  el.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-run]')
    if (btn) {
      run = btn.dataset.run
      render()
    }
  })

  render()
}

function mountCompoundingGraph(el, { jumpToSection }) {
  const nodes = [
    {
      id: 'traces',
      sectionId: 'i-wanted-to-replay-the-complaint',
      date: 'Jan',
      title: 'Standardized Traces & Argus',
      sub: 'Replay one customer complaint by trace ID',
      upstream: [],
      downstream: ['plugins', 'retrieval', 'hill', 'polylane'],
      detail: 'Standardizing the shape of an agent trace made single-complaint replay possible — and by December made production failures legible to autonomous on-call agents.',
    },
    {
      id: 'plugins',
      sectionId: 'when-somebody-else-built-on-it',
      date: 'Jan – Feb',
      title: 'Evaluation Plugins & Red-Teaming',
      sub: 'Sarosh plugs in adversarial agent; Nigeria test runs nightly',
      upstream: ['traces'],
      downstream: ['retrieval', 'hill'],
      detail: 'Pulling Argus into plugins let Sarosh swap inputs for a red-teaming agent. Complaints became permanent regression guardrails.',
    },
    {
      id: 'retrieval',
      sectionId: 'how-much-should-a-person-say',
      date: 'Winter',
      title: 'Conversational Retrieval',
      sub: 'Cut context ~2/3 inside 3–5s latency budget',
      upstream: ['traces', 'plugins'],
      downstream: ['perspectives'],
      detail: 'Fusing ranked results and merging overlapping chunks freed room for the human detail worth continuing a conversation over.',
    },
    {
      id: 'domain',
      sectionId: 'which-one-is-me',
      date: 'Spring',
      title: 'User-Centered Domain',
      sub: 'From “own a Delphi” to “be your Delphi”',
      upstream: [],
      downstream: ['rebuild', 'cutover', 'search', 'people'],
      detail: 'Putting the user at the center removed years of translation bugs so both new engineers and coding agents could guess how the repo worked and be right.',
    },
    {
      id: 'rebuild',
      sectionId: 'the-old-code-knew-what-to-build',
      date: 'Apr – Jun',
      title: 'Two-Repo Spec Rebuild & Factory',
      sub: 'AGENTS.md, skills, vertical slice, 8 days off Slack',
      upstream: ['domain'],
      downstream: ['cutover', 'hill', 'polylane'],
      detail: 'Separating spec extraction (old repo) from clean implementation (new repo) built the portable file-over-app agent factory.',
    },
    {
      id: 'cutover',
      sectionId: 'the-morning-after',
      date: 'July',
      title: 'Zero-Downtime Cutover',
      sub: 'Debezium → Kafka CDC · 12 weeks · 0 churn',
      upstream: ['domain', 'rebuild'],
      downstream: ['search'],
      detail: 'Twelve weeks to a clean, consolidated codebase with zero downtime — buying the speed to turn the product inside out in August.',
    },
    {
      id: 'people',
      sectionId: 'a-person-before-an-account',
      date: 'Summer – Fall',
      title: 'People Data Platform & Life Eras',
      sub: 'S3 → Postgres → Turbopuffer · Experience beyond résumés',
      upstream: ['domain'],
      downstream: ['search', 'profiles'],
      detail: 'Separating a person from a product account let research agents interview minds about lived chapters, making years of experience searchable.',
    },
    {
      id: 'search',
      sectionId: 'whos-been-through-this',
      date: 'Summer – Fall',
      title: 'Global Search & Discover',
      sub: 'Ballot damping (3.7→4.9) · Multi-dim reranking (7.8%→14.1%)',
      upstream: ['domain', 'cutover', 'people'],
      downstream: ['perspectives', 'profiles'],
      detail: 'Turned Delphi from a creator link into a destination where you could describe what was happening in your life and find someone who had lived it.',
    },
    {
      id: 'perspectives',
      sectionId: 'one-bot-with-five-names',
      date: 'Fall',
      title: 'Perspectives & The Pronoun Lesson',
      sub: 'Source-backed takes · Verbatim quote checks · Page diversity',
      upstream: ['retrieval', 'search'],
      downstream: ['profiles', 'hill'],
      detail: 'Parallel mind takes turned search results into a browsable network of ideas — and exposed how an incomplete metric makes 35 people sound like the same guy.',
    },
    {
      id: 'profiles',
      sectionId: 'ask-me-about-the-time',
      date: 'Fall – Dec',
      title: 'Dynamic Profiles & Consumer Launch',
      sub: '“Ask me about” + Perspectives feed',
      upstream: ['people', 'search', 'perspectives'],
      downstream: [],
      detail: 'Reversed search into profiles: turned a question into a person, and a person into a question worth asking.',
    },
    {
      id: 'hill',
      sectionId: 'give-the-agent-a-hill-to-climb',
      date: 'Oct – Dec',
      title: 'Automated Eval Hill-Climbing',
      sub: 'Frozen harness · Experiences v21 → v35',
      upstream: ['traces', 'plugins', 'rebuild', 'perspectives'],
      downstream: ['polylane'],
      detail: 'Codified “what great looks like” into frozen evals so coding agents could climb the hill while humans defined the hill.',
    },
    {
      id: 'polylane',
      sectionId: 'who-writes-the-first-prompt',
      date: 'Dec',
      title: 'Morning Bug-Fix Pull Requests',
      sub: 'Polylane webhooks → cloud agent reproduces & tests fixes',
      upstream: ['traces', 'rebuild', 'hill'],
      downstream: [],
      detail: 'A year that began replaying a single customer complaint ended with agents detecting silent onboarding bugs and opening tested PRs before morning.',
    },
  ]

  let selectedId = 'traces'

  const render = () => {
    const sel = nodes.find((n) => n.id === selectedId) || nodes[0]
    const upSet = new Set(sel.upstream)
    const downSet = new Set(sel.downstream)

    el.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center; font-size:0.75rem;">
        <span class="ex-badge" style="background:var(--ink); color:var(--paper);">Selected</span>
        <span class="ex-badge ex-badge--warn">Built on (upstream)</span>
        <span class="ex-badge ex-badge--pass">Unlocked (downstream)</span>
      </div>

      <div class="comp-graph">
        ${nodes
          .map((n) => {
            let cls = ''
            if (n.id === sel.id) cls = 'is-selected'
            else if (upSet.has(n.id)) cls = 'is-upstream'
            else if (downSet.has(n.id)) cls = 'is-downstream'
            else cls = 'is-dimmed'
            return `
              <button type="button" class="comp-node ${cls}" data-node="${n.id}">
                <span class="comp-node-date">${n.date}</span>
                <span class="comp-node-title">${n.title}</span>
                <span class="comp-node-sub">${n.sub}</span>
              </button>
            `
          })
          .join('')}
      </div>

      <div class="comp-detail">
        <div class="comp-detail-copy">
          <strong>${sel.title} (${sel.date}):</strong> ${sel.detail}
        </div>
        <button type="button" class="ex-tab is-active" data-jump-node="${sel.sectionId}">
          Jump to section &uarr;
        </button>
      </div>
    `
  }

  el.addEventListener('click', (e) => {
    const nodeBtn = e.target.closest('[data-node]')
    if (nodeBtn) {
      selectedId = nodeBtn.dataset.node
      render()
      return
    }
    const jumpBtn = e.target.closest('[data-jump-node]')
    if (jumpBtn && typeof jumpToSection === 'function') {
      jumpToSection(jumpBtn.dataset.jumpNode)
    }
  })

  render()
}

export const WHAT_COMPOUNDED_EXHIBITS = {
  'argus-replay': mountArgusReplay,
  'domain-onion': mountDomainOnion,
  'cutover-simulator': mountCutoverSimulator,
  'search-ranking-lab': mountSearchRankingLab,
  'pronoun-experiment': mountPronounExperiment,
  'three-ways-profile': mountThreeWaysProfile,
  'hill-climber': mountHillClimber,
  'compounding-graph': mountCompoundingGraph,
}
