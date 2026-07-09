// ═══════════════════════════════════════════════════════
//  BFS vs Dijkstra Visualizer — visualizer.js
//  Self-contained: no external dependencies except Chart.js
// ═══════════════════════════════════════════════════════

/* ── PRESET DATA ───────────────────────────────────────── */
const PRESETS = {
    small_sparse: `20 40\n\n7 6 83\n11 13 13\n8 13 84\n7 16 81\n11 5 95\n4 8 30\n2 0 91\n2 19 60\n15 12 8\n2 18 78\n4 3 100\n7 4 45\n15 7 82\n11 19 73\n15 5 81\n15 13 74\n12 10 64\n4 16 52\n3 6 47\n2 7 69\n7 9 10\n19 2 33\n3 19 50\n17 4 78\n6 2 98\n13 5 63\n9 14 68\n9 12 64\n1 15 55\n7 15 14\n0 9 73\n17 8 36\n18 0 14\n5 8 82\n3 15 50\n0 16 56\n1 0 42\n0 10 31\n16 5 76\n16 14 71`,

    small_dense: `20 95\n\n9 19 51\n14 1 95\n13 12 78\n9 7 85\n4 9 16\n3 6 46\n5 9 97\n17 6 79\n9 16 60\n2 6 97\n8 4 98\n2 1 34\n10 4 72\n11 7 73\n8 17 77\n10 7 43\n16 18 51\n15 14 12\n17 7 80\n19 3 70\n1 16 10\n6 8 82\n14 3 88\n7 11 29\n16 12 99\n7 10 60\n7 3 85\n6 7 64\n15 10 98\n2 17 42\n11 12 73\n18 10 84\n9 18 83\n9 6 87\n0 7 5\n7 15 2\n17 14 25\n18 11 41\n12 19 58\n18 7 29\n16 10 97\n16 3 99\n13 1 1\n6 3 57\n6 18 46\n16 11 28\n7 13 21\n1 11 88\n4 1 27\n3 2 64\n6 16 90\n9 3 97\n18 1 97\n11 0 6\n6 2 68\n15 2 45\n0 6 93\n18 3 19\n13 8 1\n9 13 41\n0 10 23\n4 15 72\n2 11 25\n2 3 82\n3 0 74\n2 9 73\n1 18 1\n8 15 71\n17 2 90\n3 19 88\n7 14 47\n4 19 40\n0 18 56\n2 15 19\n14 16 4\n2 7 2\n8 19 73\n3 18 71\n5 2 11\n18 12 39\n7 16 33\n8 3 84\n18 8 28\n15 1 12\n12 16 25\n1 10 18\n0 16 42\n17 11 29\n19 11 49\n19 15 49\n15 12 44\n12 17 59\n13 6 36\n19 5 47\n0 14 10`,

    medium_sparse: `100 200\n\n18 73 92\n12 33 41\n50 24 75\n51 12 66\n59 93 82\n89 21 45\n70 0 13\n2 39 14\n96 20 50\n9 83 12\n74 64 37\n4 48 22\n26 13 84\n12 53 39\n71 90 44\n27 93 25\n47 31 51\n84 41 67\n71 24 23\n4 20 32\n5 93 5\n7 19 2\n54 29 89\n5 70 81\n4 92 100\n80 9 50\n86 63 87\n34 36 91\n37 38 17\n26 93 82\n15 83 45\n84 73 30\n93 40 18\n50 58 56\n53 48 38\n58 57 100\n45 82 64\n84 92 39\n88 37 96\n55 62 87\n42 31 82\n21 42 18\n11 10 34\n69 8 46\n66 16 24\n92 82 35\n89 66 40\n72 0 39\n91 18 84\n90 25 22\n73 35 53\n75 87 67\n45 56 17\n26 88 74\n88 53 39\n52 89 25\n67 58 47\n86 87 22\n21 29 12\n51 89 6\n21 96 46\n99 40 29\n21 90 100\n60 42 37\n37 39 22\n67 64 7\n29 88 52\n66 41 59\n72 6 31\n53 91 36\n66 65 89\n19 43 54\n85 55 19\n68 1 35\n3 86 10\n92 22 95\n10 4 26\n93 54 93\n54 75 97\n95 96 31\n15 88 82\n6 91 33\n37 45 65\n98 35 1\n91 35 75\n79 87 55\n52 91 82\n96 55 62\n21 14 73\n84 70 68\n5 59 76\n98 10 38\n52 53 78\n78 88 44\n88 51 14\n12 32 20\n3 47 32\n21 97 12\n45 69 20\n55 32 47\n97 71 8\n78 77 92\n67 66 85\n23 98 7\n97 85 73\n65 19 33\n91 82 75\n2 14 83\n98 65 15\n98 48 100\n42 56 95\n67 45 27\n62 29 27\n4 7 74\n80 4 61\n37 28 22\n73 58 41\n0 55 61\n26 58 25\n37 14 27\n73 79 66\n71 86 12\n68 63 21\n72 65 66\n87 84 21\n94 71 41\n27 73 77\n9 3 8\n54 6 76\n76 58 31\n58 42 87\n27 35 24\n70 81 27\n41 12 58\n65 33 53\n98 57 25\n15 85 73\n22 30 90\n97 21 21\n97 39 4\n48 87 86\n12 64 36\n6 94 29\n85 33 57\n75 56 74\n26 92 96\n1 97 15\n25 94 97\n73 62 39\n96 3 68\n54 79 29\n34 41 8\n51 81 8\n49 92 40\n37 56 85\n68 52 49\n56 23 48\n17 84 47\n68 28 5\n7 93 24\n63 92 4\n90 86 9\n2 88 62\n46 72 35\n89 86 30\n6 24 61\n34 66 71\n92 81 72\n20 88 22\n5 91 6\n75 49 56\n28 61 75\n94 98 15\n39 64 65\n55 74 85\n81 45 82\n25 26 90\n53 12 80\n54 88 72\n72 93 25\n63 67 52\n27 98 14\n38 78 56\n32 17 31\n23 27 85\n29 54 7\n97 38 52\n98 82 34\n78 17 32\n58 31 24\n83 22 77\n0 67 32\n92 2 32\n20 86 80\n82 36 71\n79 53 30\n99 36 16\n6 74 85\n84 83 12\n41 36 62`,

    unweighted: `100 200\n\n13 6 1\n26 11 1\n21 69 1\n73 76 1\n30 1 1\n37 25 1\n72 49 1\n31 8 1\n97 38 1\n60 61 1\n30 21 1\n94 84 1\n32 62 1\n15 85 1\n89 10 1\n37 42 1\n80 23 1\n96 8 1\n28 82 1\n10 46 1\n97 55 1\n72 60 1\n25 98 1\n99 0 1\n57 27 1\n46 79 1\n84 95 1\n79 82 1\n66 21 1\n2 51 1\n78 88 1\n14 92 1\n23 47 1\n99 24 1\n52 70 1\n32 98 1\n70 63 1\n97 34 1\n11 4 1\n54 94 1\n12 68 1\n51 50 1\n18 96 1\n53 84 1\n38 37 1\n62 92 1\n75 80 1\n80 7 1\n94 22 1\n83 31 1\n72 66 1\n17 79 1\n0 36 1\n9 37 1\n83 97 1\n72 90 1\n41 13 1\n88 46 1\n74 33 1\n34 85 1\n38 51 1\n30 86 1\n40 15 1\n47 6 1\n33 32 1\n42 21 1\n65 7 1\n32 74 1\n79 4 1\n7 76 1\n29 76 1\n1 33 1\n64 60 1\n41 98 1\n41 48 1\n44 42 1\n54 66 1\n15 26 1\n96 54 1\n87 18 1\n37 36 1\n69 77 1\n67 70 1\n25 73 1\n43 28 1\n12 58 1\n21 49 1\n33 3 1\n17 62 1\n33 76 1\n11 7 1\n89 90 1\n65 64 1\n8 38 1\n76 90 1\n89 6 1\n35 89 1\n38 30 1\n76 51 1\n33 88 1\n83 37 1\n39 4 1\n56 63 1\n32 86 1\n0 58 1\n72 81 1\n99 54 1\n10 27 1\n47 52 1\n40 57 1\n26 47 1\n61 16 1\n66 35 1\n65 26 1\n9 26 1\n92 83 1\n13 23 1\n22 33 1\n70 77 1\n78 38 1\n43 70 1\n19 54 1\n4 61 1\n55 51 1\n69 1 1\n68 33 1\n29 44 1\n30 73 1\n14 64 1\n80 98 1\n72 46 1\n37 21 1\n31 53 1\n79 21 1\n90 11 1\n58 14 1\n5 14 1\n94 19 1\n95 21 1\n76 81 1\n56 81 1\n13 73 1\n82 59 1\n64 13 1\n15 92 1\n5 83 1\n29 56 1\n12 83 1\n14 66 1\n56 72 1\n65 25 1\n88 91 1\n26 49 1\n43 77 1\n51 17 1\n72 99 1\n39 26 1\n51 67 1\n59 52 1\n59 16 1\n61 96 1\n84 38 1\n64 2 1\n57 29 1\n63 30 1\n11 38 1\n2 43 1\n38 98 1\n5 82 1\n6 94 1\n28 10 1\n90 86 1\n29 45 1\n76 24 1\n12 66 1\n31 58 1\n10 11 1\n13 95 1\n73 8 1\n5 74 1\n56 2 1\n87 49 1\n45 57 1\n67 19 1\n92 94 1\n69 16 1\n73 42 1\n62 71 1\n98 27 1\n71 68 1\n13 32 1\n61 6 1\n80 45 1\n13 80 1\n66 32 1\n38 85 1\n0 17 1\n38 18 1\n88 55 1\n5 58 1`,

    weighted_graph: `100 200\n\n86 92 73\n39 11 20\n36 60 93\n0 22 73\n23 57 17\n82 51 72\n62 30 39\n99 10 21\n35 79 85\n19 74 49\n28 94 36\n21 60 28\n29 35 36\n24 99 82\n33 64 19\n27 60 47\n2 32 49\n64 19 82\n57 71 53\n97 29 44\n91 34 74\n95 85 75\n41 84 52\n84 64 90\n25 45 16\n96 7 47\n56 6 70\n62 28 63\n87 36 63\n21 54 5\n66 26 24\n32 41 27\n42 19 57\n58 53 84\n96 70 73\n49 71 56\n93 3 19\n64 0 63\n33 23 74\n66 25 84\n63 48 78\n33 89 28\n78 60 5\n58 92 63\n16 49 87\n6 12 8\n15 64 41\n57 96 53\n86 63 79\n38 40 84\n43 40 95\n25 79 21\n36 34 88\n11 42 72\n52 12 71\n38 22 36\n85 83 91\n67 56 37\n55 52 72\n74 22 57\n71 92 77\n9 39 74\n82 65 93\n78 51 93\n55 54 54\n54 90 68\n53 97 4\n94 51 36\n9 26 72\n82 67 18\n81 75 80\n12 28 87\n46 10 2\n68 66 86\n56 7 78\n78 15 45\n35 51 8\n81 84 87\n33 18 54\n76 38 32\n92 31 73\n81 11 83\n40 18 82\n19 36 46\n5 35 18\n35 66 12\n31 97 41\n63 82 5\n3 9 19\n23 64 52\n91 75 10\n49 70 4\n88 9 56\n92 58 26\n95 17 39\n17 20 14\n56 22 5\n78 18 28\n35 32 59\n34 37 53\n91 95 100\n30 42 83\n15 92 47\n50 67 42\n87 3 60\n52 16 21\n11 43 2\n38 39 64\n88 3 83\n35 63 67\n54 21 87\n32 30 10\n79 66 61\n2 44 87\n58 98 72\n10 32 44\n63 15 24\n12 99 4\n87 18 72\n92 8 85\n46 72 89\n94 44 76\n84 86 77\n61 71 32\n37 56 91\n80 31 35\n2 65 44\n39 24 32\n36 7 39\n50 69 32\n92 69 97\n15 70 29\n24 55 67\n53 75 52\n46 74 1\n25 39 21\n80 61 46\n14 64 2\n26 52 95\n11 3 86\n41 93 80\n16 80 24\n11 72 41\n55 83 21\n45 46 94\n35 2 88\n76 27 58\n90 37 30\n99 28 52\n1 97 71\n74 49 92\n56 16 82\n15 39 37\n9 22 59\n72 22 40\n82 58 99\n13 41 44\n31 78 48\n19 8 63\n16 94 38\n74 89 17\n44 35 94\n29 25 4\n0 92 3\n55 61 54\n92 68 1\n34 59 52\n75 51 61\n75 61 67\n33 21 83\n78 45 1\n32 45 33\n49 85 90\n67 34 67\n79 48 67\n82 14 86\n16 36 93\n25 33 11\n4 69 54\n71 67 63\n10 12 62\n7 76 11\n4 11 33\n23 44 4\n96 68 80\n68 61 36\n72 13 57\n38 61 47\n71 76 15\n66 7 48\n82 69 72\n12 18 28\n44 52 26\n70 13 20\n78 86 68\n7 82 53\n50 54 98\n21 78 74\n76 9 73\n95 45 81`,
};

// Datasets that are too large to embed → require file upload
const NEEDS_UPLOAD = new Set(['large_sparse', 'large_dense', 'medium_dense']);



/* ── STATE ─────────────────────────────────────────────── */
let G = { V: 0, adj: [] };          // graph
let nodePos = [];                    // [{x,y}]  — fixed circular layout
let edgeList = [];                   // [{u,v,w}]

let algo = 'dijkstra';
let srcNode = 0;
let dstNode = 5;
let speed = 700;

// Execution trace
let trace = [];                      // array of snapshot frames
let frame = -1;                      // current frame index
let timer = null;
let running = false;

/* ── DOM REFERENCES ────────────────────────────────────── */
let canvas, ctx;

/* ── INIT ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('graph-canvas');
    ctx    = canvas.getContext('2d');
    sizeCanvas();

    document.getElementById('sel-dataset').addEventListener('change', e => {
        const val = e.target.value;
        const uploadBox = document.getElementById('upload-box');

        if (val === 'custom') {
            uploadBox.style.display = '';
            uploadBox.querySelector('p') && uploadBox.querySelector('p').remove();
        } else if (NEEDS_UPLOAD.has(val)) {
            uploadBox.style.display = '';
            // Show hint message for large files
            let hint = uploadBox.querySelector('.upload-hint');
            if (!hint) {
                hint = document.createElement('p');
                hint.className = 'upload-hint';
                hint.style.cssText = 'font-size:.75rem;color:#e3b341;margin-top:4px;';
                uploadBox.appendChild(hint);
            }
            const fileMap = {
                large_sparse: 'large_sparse.txt',
                large_dense:  'large_dense.txt',
                medium_dense: 'medium_dense.txt',
            };
            hint.textContent = `⚠ Upload datasets/${fileMap[val]} from your project folder.`;
        } else {
            uploadBox.style.display = 'none';
            loadPreset(val);
        }
    });
    document.getElementById('file-input').addEventListener('change', e => {
        const f = e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = ev => loadText(ev.target.result);
        r.readAsText(f);
    });
    document.getElementById('sel-algo').addEventListener('change', e => {
        algo = e.target.value;
        hardReset();
    });
    document.getElementById('inp-start').addEventListener('change', e => {
        srcNode = +e.target.value; hardReset();
    });
    document.getElementById('inp-target').addEventListener('change', e => {
        dstNode = +e.target.value; hardReset();
    });
    document.getElementById('inp-speed').addEventListener('input', e => {
        speed = +e.target.value;
        document.getElementById('lbl-speed').textContent = speed + ' ms';
        if (running) { clearInterval(timer); timer = setInterval(stepForward, speed); }
    });
    document.getElementById('btn-run').addEventListener('click', toggleRun);
    document.getElementById('btn-step').addEventListener('click', () => { if (frame < 0) buildTrace(); stepForward(); });
    document.getElementById('btn-reset').addEventListener('click', hardReset);

    window.addEventListener('resize', sizeCanvas);

    loadPreset('small_sparse');
    document.getElementById('stat-algo').textContent = 'Dijkstra';
});

function sizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    // account for legend + title already in the panel
    canvas.width  = Math.max(400, rect.width  - 32);
    canvas.height = Math.max(300, rect.height - 80);
    if (G.V > 0) placeNodes();
    render();
}

/* ── GRAPH LOADING ─────────────────────────────────────── */
function loadPreset(key) {
    loadText(PRESETS[key]);
}

function loadText(raw) {
    hardReset(true);      // reset state but keep graph clean
    G = { V: 0, adj: [] };
    edgeList = [];

    const lines = raw.split('\n');
    let headerDone = false;

    for (const line of lines) {
        const t = line.trim();
        if (!t) continue;
        const parts = t.split(/\s+/).map(Number);
        if (!headerDone) {
            G.V = parts[0];
            G.adj = Array.from({length: G.V}, () => []);
            headerDone = true;
        } else {
            const [u, v, w = 1] = parts;
            if (u < G.V && v < G.V) {
                G.adj[u].push({to: v, w});
                edgeList.push({u, v, w});
            }
        }
    }

    // clamp src/dst
    srcNode = Math.min(srcNode, G.V - 1);
    dstNode = Math.min(dstNode, G.V - 1);
    document.getElementById('inp-start').max  = G.V - 1;
    document.getElementById('inp-target').max = G.V - 1;

    placeNodes();
    render();
    log(`Loaded graph: ${G.V} vertices, ${edgeList.length} edges.`, 'info');
}

function placeNodes() {
    nodePos = [];
    const cx = canvas.width  / 2;
    const cy = canvas.height / 2;
    const r  = Math.min(cx, cy) * 0.78;
    for (let i = 0; i < G.V; i++) {
        const a = (2 * Math.PI * i / G.V) - Math.PI / 2;
        nodePos.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
    }
}

/* ── ALGORITHM TRACE BUILDER ───────────────────────────── */
function buildTrace() {
    trace = [];
    if (algo === 'dijkstra') traceDijkstra();
    else traceBFS();
}

function snapshot(state) {
    trace.push({
        dist:    [...state.dist],
        visited: [...state.visited],
        pq:      state.pq.map(x => ({...x})),
        parent:  [...state.parent],
        msg:     state.msg,
        kind:    state.kind || 'info',
        active:  state.active ?? -1,
        examineEdge: state.examineEdge ?? null,
    });
}

function traceDijkstra() {
    const INF = Infinity;
    const dist    = new Array(G.V).fill(INF);
    const visited = new Array(G.V).fill(false);
    const parent  = new Array(G.V).fill(-1);
    let pq = [];   // [{node, cost}]

    dist[srcNode] = 0;
    pq.push({node: srcNode, cost: 0});

    snapshot({dist, visited, pq, parent, msg:`Init: dist[${srcNode}]=0, push to PQ.`, kind:'info', active: srcNode});

    while (pq.length) {
        pq.sort((a,b)=>a.cost-b.cost);
        const {node: u, cost: cu} = pq.shift();
        if (visited[u]) continue;
        visited[u] = true;

        snapshot({dist, visited, pq, parent, msg:`Extract-min: node ${u} (cost=${cu}). Settled.`, kind:'ok', active: u});
        if (u === dstNode) {
            snapshot({dist, visited, pq, parent, msg:`✓ Reached target ${dstNode}! Cost = ${dist[dstNode]}.`, kind:'path', active: u});
            break;
        }

        for (const {to: v, w} of G.adj[u]) {
            if (visited[v]) continue;
            const nd = dist[u] + w;
            if (nd < dist[v]) {
                dist[v] = nd;
                parent[v] = u;
                pq = pq.filter(x => x.node !== v);
                pq.push({node: v, cost: nd});
                snapshot({dist, visited, pq, parent, msg:`Relax ${u}→${v} (w=${w}): dist=${nd} ✓`, kind:'ok', active: v, examineEdge:{u,v}});
            } else {
                snapshot({dist, visited, pq, parent, msg:`Skip ${u}→${v} (w=${w}): ${dist[u]}+${w} ≥ ${dist[v]===INF?'∞':dist[v]}`, kind:'warn', active: v, examineEdge:{u,v}});
            }
        }
    }
    snapshot({dist, visited, pq:[], parent, msg:`Done. Path to ${dstNode}: ${dist[dstNode]===INF?'unreachable':dist[dstNode]}.`, kind:'info', active:-1});
}

function traceBFS() {
    const dist    = new Array(G.V).fill(-1);
    const visited = new Array(G.V).fill(false);
    const parent  = new Array(G.V).fill(-1);
    let queue = [];

    dist[srcNode] = 0;
    visited[srcNode] = true;
    queue.push(srcNode);

    snapshot({dist, visited, pq: queue.map(n=>({node:n,cost:dist[n]})), parent, msg:`Init BFS: enqueue node ${srcNode}.`, kind:'info', active: srcNode});

    while (queue.length) {
        const u = queue.shift();
        snapshot({dist, visited, pq: queue.map(n=>({node:n,cost:dist[n]})), parent, msg:`Dequeue: node ${u}.`, kind:'ok', active: u});

        if (u === dstNode) {
            snapshot({dist, visited, pq:[], parent, msg:`✓ Reached target ${dstNode}! Hops = ${dist[dstNode]}.`, kind:'path', active: u});
            break;
        }

        for (const {to: v, w} of G.adj[u]) {
            if (!visited[v]) {
                visited[v] = true;
                dist[v] = dist[u] + 1;
                parent[v] = u;
                queue.push(v);
                snapshot({dist, visited, pq: queue.map(n=>({node:n,cost:dist[n]})), parent, msg:`Enqueue ${v} (hops=${dist[v]}, edge w=${w} ignored).`, kind:'ok', active: v, examineEdge:{u,v}});
            }
        }
    }
    snapshot({dist, visited, pq:[], parent, msg:`BFS done. Hops to ${dstNode}: ${dist[dstNode]===-1?'unreachable':dist[dstNode]}.`, kind:'info', active:-1});
}

/* ── PLAYBACK ──────────────────────────────────────────── */
function toggleRun() {
    if (running) {
        running = false;
        clearInterval(timer);
        document.getElementById('btn-run').textContent = '▶ Resume';
    } else {
        if (frame < 0) buildTrace();
        running = true;
        document.getElementById('btn-run').textContent = '⏸ Pause';
        document.getElementById('btn-step').disabled = false;
        timer = setInterval(stepForward, speed);
    }
}

function stepForward() {
    if (frame < 0) buildTrace();
    frame++;
    if (frame >= trace.length) {
        clearInterval(timer);
        running = false;
        document.getElementById('btn-run').textContent = '▶ Start';
        return;
    }
    applyFrame(trace[frame]);
}

function hardReset(silent = false) {
    clearInterval(timer);
    running = false;
    frame   = -1;
    trace   = [];
    document.getElementById('btn-run').textContent  = '▶ Start';
    document.getElementById('btn-step').disabled    = true;
    document.getElementById('queue-list').innerHTML = '<span class="empty-hint">Not started yet</span>';
    document.getElementById('stat-settled').textContent = '0';
    document.getElementById('stat-edges').textContent   = '0';
    document.getElementById('stat-cost').textContent    = '—';
    document.getElementById('stat-steps').textContent   = '0';
    document.getElementById('stat-algo').textContent    = algo === 'dijkstra' ? 'Dijkstra' : 'BFS';
    if (!silent) {
        document.getElementById('log-list').innerHTML = '<span class="log-item log-info">Reset. Press Start or Step.</span>';
    }
    render();
}

/* ── APPLY A FRAME ─────────────────────────────────────── */
function applyFrame(f) {
    render(f);
    updateQueue(f);
    updateStats(f);
    log(f.msg, f.kind);
}

function updateQueue(f) {
    const list = document.getElementById('queue-list');
    const title = document.getElementById('queue-title');
    title.textContent = algo === 'dijkstra' ? 'Priority Queue (Min-Heap)' : 'Queue (FIFO)';

    if (!f.pq.length) {
        list.innerHTML = '<span class="empty-hint">Queue is empty</span>';
        return;
    }
    const sorted = algo === 'dijkstra' ? [...f.pq].sort((a,b)=>a.cost-b.cost) : f.pq;
    list.innerHTML = sorted.map(({node, cost}) => `
        <div class="q-item ${node===srcNode?'is-source':''}">
            <span>Node <b>${node}</b></span>
            <span class="qcost">${cost === Infinity ? '∞' : cost}</span>
        </div>`).join('');
}

function updateStats(f) {
    const settled = f.visited.filter(Boolean).length;
    const edgesRelaxed = trace.slice(0, frame+1).filter(x => x.kind === 'ok' && x.examineEdge).length;
    const INF = Infinity;
    const cost = f.dist[dstNode];

    document.getElementById('stat-settled').textContent = settled;
    document.getElementById('stat-edges').textContent   = edgesRelaxed;
    document.getElementById('stat-cost').textContent    = (cost === INF || cost === -1) ? '—' : cost;
    document.getElementById('stat-steps').textContent   = frame + 1;
}

/* ── LOG ───────────────────────────────────────────────── */
function log(msg, kind = 'info') {
    const list = document.getElementById('log-list');
    const el = document.createElement('span');
    el.className = `log-item log-${kind}`;
    el.textContent = msg;
    list.appendChild(el);
    list.scrollTop = list.scrollHeight;
}

/* ── RENDER ────────────────────────────────────────────── */
const COL = {
    unvisited: '#374151',
    queued:    '#e3b341',
    settled:   '#3fb950',
    src:       '#58a6ff',
    dst:       '#f85149',
    pathEdge:  '#bc8cff',
    edgeExam:  '#e3b341',
    edgeNorm:  '#21262d',
    edgeText:  '#6b7280',
    label:     '#e6edf3',
    bg:        '#0a0e14',
};

function render(f) {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!G.V || !nodePos.length) return;

    // ── Build path set for highlighting ──
    const pathEdges = new Set();
    if (f && f.dist) {
        let cur = dstNode;
        while (f.parent[cur] !== -1) {
            const p = f.parent[cur];
            pathEdges.add(`${p}-${cur}`);
            cur = p;
        }
    }

    // ── Draw edges ──
    for (const {u, v, w} of edgeList) {
        const isPath    = pathEdges.has(`${u}-${v}`);
        const isExamine = f?.examineEdge?.u === u && f?.examineEdge?.v === v;

        const pu = nodePos[u], pv = nodePos[v];
        const dx = pv.x - pu.x, dy = pv.y - pu.y;
        const len = Math.hypot(dx, dy) || 1;
        const R = 18; // node radius
        const ex = pv.x - (dx/len)*R;
        const ey = pv.y - (dy/len)*R;

        ctx.beginPath();
        ctx.moveTo(pu.x + (dx/len)*R, pu.y + (dy/len)*R);
        ctx.lineTo(ex, ey);

        if (isPath) {
            ctx.strokeStyle = COL.pathEdge;
            ctx.lineWidth   = 3;
        } else if (isExamine) {
            ctx.strokeStyle = COL.edgeExam;
            ctx.lineWidth   = 2;
        } else {
            ctx.strokeStyle = '#2d333b';
            ctx.lineWidth   = 1;
        }
        ctx.stroke();

        // arrowhead
        const aLen = 9, aWid = 5;
        const ax = -dx/len, ay = -dy/len;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex + ax*aLen + ay*aWid, ey + ay*aLen - ax*aWid);
        ctx.lineTo(ex + ax*aLen - ay*aWid, ey + ay*aLen + ax*aWid);
        ctx.closePath();
        ctx.fillStyle = isPath ? COL.pathEdge : (isExamine ? COL.edgeExam : '#3d444d');
        ctx.fill();

        // weight label (mid-point, slight offset)
        const mx = (pu.x+pv.x)/2 - dy/len*10;
        const my = (pu.y+pv.y)/2 + dx/len*10;
        ctx.save();
        ctx.font = '11px JetBrains Mono, monospace';
        ctx.fillStyle = isPath ? COL.pathEdge : '#4a5568';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(w, mx, my);
        ctx.restore();
    }

    // ── Draw nodes ──
    for (let i = 0; i < G.V; i++) {
        const {x, y} = nodePos[i];
        const isSettled = f?.visited?.[i];
        const inQueue   = f?.pq?.some(q => q.node === i);
        const isActive  = f?.active === i;

        // node colour
        let fill, stroke, sw;
        if (i === srcNode) {
            fill = '#1a3a5e'; stroke = COL.src; sw = 2.5;
        } else if (i === dstNode) {
            fill = '#3a1a1a'; stroke = COL.dst; sw = 2.5;
        } else if (isSettled) {
            fill = '#142a1c'; stroke = COL.settled; sw = 2;
        } else if (inQueue) {
            fill = '#2e2609'; stroke = COL.queued; sw = 2;
        } else {
            fill = '#1c2128'; stroke = '#374151'; sw = 1;
        }

        // glow for active node
        if (isActive && i !== srcNode && i !== dstNode) {
            ctx.shadowBlur  = 18;
            ctx.shadowColor = isSettled ? COL.settled : COL.queued;
        }

        ctx.beginPath();
        ctx.arc(x, y, 18, 0, Math.PI*2);
        ctx.fillStyle   = fill;
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth   = sw;
        ctx.stroke();
        ctx.shadowBlur  = 0;

        // node id
        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.fillStyle = COL.label;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(i, x, y);

        // dist label above node
        if (f?.dist) {
            const d = f.dist[i];
            const lbl = d === Infinity || d === -1 ? '∞' : d;
            ctx.font = '10px JetBrains Mono, monospace';
            ctx.fillStyle = (d === Infinity || d === -1) ? '#374151' : (isSettled ? COL.settled : COL.queued);
            ctx.fillText(lbl, x, y - 26);
        }
    }
}
