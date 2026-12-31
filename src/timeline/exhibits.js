/**
 * ERA-AUTHENTIC ARTIFACT PREVIEWS & INTERACTIVE EXHIBITS
 * Renders tactile hardware/system miniatures for the drafting sheet and
 * interactive engineering exhibits inside each project's inspection modal.
 */

export function renderArtifactPreview(item) {
  switch (item.exhibitId) {
    case 'agent-pr-loop':
      return `
        <div class="art-win art-win--dark">
          <div class="art-chrome"><span></span><span></span><span></span><kbd>04:12 AM · agent-loop</kbd></div>
          <div class="art-kv-list">
            <div class="art-kv"><span>Trace fail</span><b class="is-hot">Reproduced</b></div>
            <div class="art-kv"><span>Patch + Eval</span><b class="is-ok">42/42 passing</b></div>
            <div class="art-kv"><span>PR #1408</span><b class="is-amber">Ready for review</b></div>
          </div>
        </div>`

    case 'search-perspectives':
      return `
        <div class="art-win art-win--dark">
          <div class="art-chrome"><span></span><span></span><span></span><kbd>delphi · perspectives</kbd></div>
          <div class="art-kv-list">
            <div class="art-kv"><span>Query</span><b class="is-amber">“hardest rebuild lesson?”</b></div>
            <div class="art-kv"><span>Minds matched</span><b class="is-ok">5 voices · attributed</b></div>
            <div class="art-kv"><span>Pronoun guard</span><b class="is-ok">PASS · 1st/3rd clean</b></div>
          </div>
        </div>`

    case 'argus-cutover':
      return `
        <div class="art-win art-win--dark">
          <div class="art-chrome"><span></span><span></span><span></span><kbd>argus · debezium cutover</kbd></div>
          <div class="art-kv-list">
            <div class="art-kv"><span>Nigeria test</span><b class="is-ok">PASS · Grounded</b></div>
            <div class="art-kv"><span>Context volume</span><b class="is-amber">−67% merged</b></div>
            <div class="art-kv"><span>Kafka lag</span><b class="is-ok">0 ms · Cutover live</b></div>
          </div>
        </div>`

    case 'mind-ingest':
      return `
        <div class="art-win art-win--dark">
          <div class="art-chrome"><span></span><span></span><span></span><kbd>delphi · mind pipeline</kbd></div>
          <div class="art-kv-list">
            <div class="art-kv"><span>Podcasts · Books · Notes</span><b>Chunked</b></div>
            <div class="art-kv"><span>Voice + Grounding</span><b class="is-ok">Stream 1.4s</b></div>
          </div>
        </div>`

    case 'design-tokens':
      return `
        <div class="art-win">
          <div class="art-chrome"><span></span><span></span><span></span><kbd>capital/ui-kit</kbd></div>
          <div class="art-token-grid">
            <div class="art-swatch" style="--sw:#181a1d"><span>ink/900</span></div>
            <div class="art-swatch" style="--sw:#1d6b4c"><span>pine/600</span></div>
            <div class="art-swatch" style="--sw:#a65720"><span>amber/500</span></div>
            <div class="art-btn-row">
              <span class="art-ui-btn">Issue SAFE</span>
              <span class="art-ui-btn art-ui-btn--ghost">Wire · $250k</span>
            </div>
          </div>
        </div>`

    case 'zero-to-one-ios':
      return `
        <div class="art-phone">
          <div class="art-notch"></div>
          <div class="art-phone-screen art-ios-warm">
            <div class="art-ios-bar"><span>Magma · v1.0</span><span>Swift</span></div>
            <div class="art-gesture-ring"><div class="art-gesture-dot"></div></div>
            <div class="art-ios-bar"><span>Blank Xcode</span><span>→ App Store</span></div>
          </div>
        </div>`

    case 'ios-sync':
      return `
        <div class="art-phone">
          <div class="art-notch"></div>
          <div class="art-phone-screen art-ios-light">
            <div class="art-ios-bar"><span>Untapped iOS</span><span class="is-ok-dark">60 fps</span></div>
            <div class="art-ios-stack">
              <div class="art-ios-card"><b>Local Cache</b><span>Optimistic sync · 12ms</span></div>
              <div class="art-ios-card"><b>Live Thread</b><span>Offline queue flushed</span></div>
            </div>
            <div class="art-ios-bar"><span>Sync Engine</span><span>Ready</span></div>
          </div>
        </div>`

    case 'drop-surge':
      return `
        <div class="art-phone">
          <div class="art-notch"></div>
          <div class="art-phone-screen art-ios-dark">
            <div class="art-ios-bar"><span>DROP LIVE</span><strong class="is-hot">48.2k/s</strong></div>
            <svg viewBox="0 0 140 68" class="art-spark" aria-hidden="true">
              <path d="M2 60 L28 58 L40 55 L50 10 L60 18 L74 26 L96 38 L120 47 L138 50" fill="none" stroke="#e07454" stroke-width="2.2" stroke-linecap="round"/>
              <circle cx="50" cy="10" r="3.2" fill="#f7c08a"/>
            </svg>
            <div class="art-ios-bar"><span>Edge Queue</span><span class="is-ok">0 dropped</span></div>
          </div>
        </div>`

    case 'systems-core':
      return `
        <div class="art-win art-win--dark">
          <div class="art-chrome"><span></span><span></span><span></span><kbd>tufts-cs ~/comp40</kbd></div>
          <pre class="art-code art-code--dark">$ valgrind --leak-check=full ./um\n== heap summary ==\n  in use at exit: 0 bytes\n  allocs: 14,820 · frees: 14,820\n  <span class="is-ok">All heap blocks were freed.</span></pre>
        </div>`

    case 'early-web':
      return `
        <div class="art-win">
          <div class="art-chrome"><span></span><span></span><span></span><kbd>teensintech.com · 2010</kbd></div>
          <div class="art-conf">
            <div class="art-pills"><span>CONFERENCE</span><span>INCUBATOR</span></div>
            <div class="art-conf-line"><strong>Palo Alto</strong><span>Teen founders shipping live</span></div>
            <div class="art-bars"><i></i><i style="width:76%"></i><i style="width:58%"></i></div>
          </div>
        </div>`

    case 'view-source':
    default:
      return `
        <div class="art-win art-win--classic">
          <div class="art-chrome"><span></span><span></span><span></span><kbd>index.html</kbd></div>
          <pre class="art-code">&lt;html&gt;\n  &lt;body&gt;\n    &lt;h1&gt;hello world&lt;/h1&gt;\n    &lt;!-- view source --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;</pre>
        </div>`
  }
}

export function mountInspectionExhibit(container, item) {
  if (!container) return

  if (item.exhibitId === 'argus-cutover') {
    let mode = 'after'
    const render = () => {
      const after = mode === 'after'
      container.innerHTML = `
        <div class="ex-panel">
          <div class="ex-head">
            <span class="ex-kicker">Interactive Exhibit · Argus &amp; Retrieval Fusion</span>
            <div class="ex-seg">
              <button type="button" data-m="before" class="${!after ? 'is-on' : ''}">Before Argus</button>
              <button type="button" data-m="after" class="${after ? 'is-on' : ''}">After Fusion + Evals</button>
            </div>
          </div>
          <div class="ex-split">
            <div class="ex-sub">
              <small>Trace Replay Input</small>
              <p>“What’s the capital of Nigeria?”<br/><em>0 source passages mention Nigeria.</em></p>
              <div class="ex-meter">
                <div class="ex-meter-row"><span>Retrieved context volume</span><strong>${after ? '33% (−2/3 merged)' : '100% raw fan-out'}</strong></div>
                <div class="ex-track"><div class="ex-fill ${after ? 'is-good' : 'is-bad'}" style="width:${after ? 33 : 100}%"></div></div>
              </div>
            </div>
            <div class="ex-sub ex-sub--dark">
              <small>Streamed Output <em class="ex-badge ${after ? 'is-good' : 'is-bad'}">${after ? 'PASS · Grounded' : 'FAIL · Source leak'}</em></small>
              <p class="ex-stream">${
                after
                  ? '“I haven’t written or spoken about that in my material, so I don’t want to speak for myself on it.”'
                  : '“<mark>Abuja</mark> — actually wait, I should stick to what I’ve shared in my material...”'
              }</p>
            </div>
          </div>
        </div>`
      container.querySelectorAll('[data-m]').forEach((btn) =>
        btn.addEventListener('click', () => {
          mode = btn.dataset.m
          render()
        })
      )
    }
    render()
    return
  }

  if (item.exhibitId === 'agent-pr-loop') {
    const stages = [
      { t: '02:14 AM', name: 'Trace Flagged', detail: 'Multi-mind Perspectives response misattributed a pronoun across two voices.' },
      { t: '02:19 AM', name: 'Argus Replay Built', detail: 'Agent turns the live trace into a deterministic regression case and confirms FAIL.' },
      { t: '03:04 AM', name: 'Patch Verified', detail: 'Attribution boundary updated; full regression suite passes within the 3–5s latency budget.' },
      { t: '04:12 AM', name: 'PR Opened', detail: 'Clean diff, trace replay link, and eval scorecard waiting in GitHub before morning.' },
    ]
    let step = 3
    const render = () => {
      container.innerHTML = `
        <div class="ex-panel">
          <div class="ex-head">
            <span class="ex-kicker">Interactive Exhibit · Overnight Agent Loop</span>
            <span class="ex-hint">Select any stage</span>
          </div>
          <div class="ex-stepper">
            ${stages
              .map(
                (s, i) => `
              <button type="button" data-s="${i}" class="ex-step ${i === step ? 'is-on' : ''}">
                <small>${s.t}</small>
                <strong>${s.name}</strong>
              </button>`
              )
              .join('')}
          </div>
          <p class="ex-note">${stages[step].detail}</p>
        </div>`
      container.querySelectorAll('[data-s]').forEach((btn) =>
        btn.addEventListener('click', () => {
          step = Number(btn.dataset.s)
          render()
        })
      )
    }
    render()
    return
  }

  if (item.exhibitId === 'drop-surge') {
    let queued = true
    const render = () => {
      container.innerHTML = `
        <div class="ex-panel">
          <div class="ex-head">
            <span class="ex-kicker">Interactive Exhibit · Artist Drop Traffic Surge</span>
            <div class="ex-seg">
              <button type="button" data-q="0" class="${!queued ? 'is-on' : ''}">Naive Origin</button>
              <button type="button" data-q="1" class="${queued ? 'is-on' : ''}">Edge Cache + Queue</button>
            </div>
          </div>
          <div class="ex-metrics-3">
            <div><small>Peak burst</small><strong>48,200 req/s</strong></div>
            <div><small>Origin DB load</small><strong class="${queued ? 'is-good-txt' : 'is-bad-txt'}">${queued ? '14% steady' : '99% saturated'}</strong></div>
            <div><small>Checkout errors</small><strong class="${queued ? 'is-good-txt' : 'is-bad-txt'}">${queued ? '0.00%' : '37.4% 503s'}</strong></div>
          </div>
          <p class="ex-note">${
            queued
              ? 'Drop storefront served at the edge while checkout tokens meter smoothly into payment rails so inventory never oversells.'
              : 'Simultaneous drop traffic hits origin directly — lock contention spikes latency past 12s and drops active carts.'
          }</p>
        </div>`
      container.querySelectorAll('[data-q]').forEach((btn) =>
        btn.addEventListener('click', () => {
          queued = btn.dataset.q === '1'
          render()
        })
      )
    }
    render()
    return
  }

  // Default tactile preview panel
  let tab = 'constraint'
  const render = () => {
    container.innerHTML = `
      <div class="ex-panel">
        <div class="ex-head">
          <span class="ex-kicker">System Schematic · ${item.title}</span>
          <div class="ex-seg">
            <button type="button" data-t="constraint" class="${tab === 'constraint' ? 'is-on' : ''}">Constraint</button>
            <button type="button" data-t="solution" class="${tab === 'solution' ? 'is-on' : ''}">Architecture</button>
          </div>
        </div>
        <div class="ex-inline-art">${renderArtifactPreview(item)}</div>
        <p class="ex-note">${tab === 'constraint' ? item.constraint : item.solution}</p>
      </div>`
    container.querySelectorAll('[data-t]').forEach((btn) =>
      btn.addEventListener('click', () => {
        tab = btn.dataset.t
        render()
      })
    )
  }
  render()
}
