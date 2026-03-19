import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-red',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <span class="page-tag">MOD-03</span>
        <h1 class="page-title">MONITOR DE RED</h1>
      </div>

      <div class="net-grid">
        <div class="net-stat" *ngFor="let s of stats">
          <div class="net-stat-label">{{ s.label }}</div>
          <div class="net-stat-value">{{ s.value }}</div>
        </div>
      </div>

      <div class="nodes-panel">
        <div class="panel-title">// NODOS CONECTADOS</div>
        <div class="nodes-list">
          <div class="node-row" *ngFor="let n of nodes" [class.online]="n.online">
            <div class="node-indicator"></div>
            <span class="node-id">{{ n.id }}</span>
            <span class="node-ip">{{ n.ip }}</span>
            <span class="node-lat">{{ n.lat }} ms</span>
            <span class="node-status">{{ n.online ? 'EN LÍNEA' : 'FUERA DE LÍNEA' }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { animation: fade-in 0.4s ease; }
    @keyframes fade-in { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }
    .page-header { margin-bottom: 28px; }
    .page-tag { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:.25em; color:#0066ff; opacity:.8; display:block; margin-bottom:4px; }
    .page-title {
      font-family:'Orbitron',sans-serif; font-size:22px; font-weight:700; letter-spacing:.12em;
      color: var(--text-primary); text-shadow: 0 0 20px rgba(0,102,255,0.5);
    }
    .net-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(160px,1fr));
      gap: 12px; margin-bottom: 24px;
    }
    .net-stat {
      background: var(--dark-card);
      border: 1px solid rgba(0,102,255,0.2);
      border-top: 3px solid #0066ff;
      padding: 16px; border-radius: 4px; text-align: center;
    }
    .net-stat-label { font-family:'Share Tech Mono',monospace; font-size:9px; letter-spacing:.2em; color:var(--text-dim); margin-bottom:8px; }
    .net-stat-value { font-family:'Orbitron',sans-serif; font-size:22px; font-weight:700; color:#0066ff; text-shadow:0 0 12px #0066ff; }

    .nodes-panel {
      background: var(--dark-card);
      border: 1px solid rgba(0,102,255,0.15); border-radius: 4px; overflow: hidden;
    }
    .panel-title {
      padding: 12px 16px; font-family:'Share Tech Mono',monospace; font-size:11px;
      letter-spacing:.15em; color:#0066ff;
      border-bottom: 1px solid rgba(0,102,255,0.1);
      background: rgba(0,102,255,0.03);
    }
    .nodes-list { padding: 8px 0; }
    .node-row {
      display: grid; grid-template-columns: 16px 80px 1fr 80px 100px;
      align-items: center; gap: 16px;
      padding: 10px 16px; color: var(--text-dim);
      font-family:'Share Tech Mono',monospace; font-size:11px;
      border-bottom: 1px solid rgba(255,255,255,0.03);
      transition: background 0.2s;
    }
    .node-row:hover { background: rgba(0,102,255,0.04); }
    .node-indicator {
      width: 8px; height: 8px; border-radius: 50%;
      background: #333;
    }
    .node-row.online .node-indicator {
      background: var(--neon-green);
      box-shadow: 0 0 8px var(--neon-green);
      animation: blink 2s infinite;
    }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
    .node-row.online { color: var(--text-primary); }
    .node-id { color: #0066ff; }
    .node-status { text-align: right; font-size: 9px; letter-spacing:.15em; }
    .node-row.online .node-status { color: var(--neon-green); }
  `]
})
export class RedComponent {
  stats = [
    { label: 'ANCHO DE BANDA',  value: '9.4 Gbps' },
    { label: 'PAQUETES/SEG',    value: '142K' },
    { label: 'LATENCIA MEDIA',  value: '4.2 ms' },
    { label: 'NODOS ACTIVOS',   value: '11 / 12' },
  ];

  nodes = [
    { id: 'NX-01', ip: '10.0.0.1',   lat: 1.2,  online: true },
    { id: 'NX-02', ip: '10.0.0.2',   lat: 2.8,  online: true },
    { id: 'NX-03', ip: '10.0.0.3',   lat: 4.1,  online: true },
    { id: 'NX-04', ip: '10.0.0.4',   lat: 3.5,  online: true },
    { id: 'NX-05', ip: '10.0.0.5',   lat: 0,    online: false },
    { id: 'NX-06', ip: '10.0.0.6',   lat: 5.9,  online: true },
    { id: 'NX-07', ip: '192.168.1.1', lat: 12.3, online: true },
  ];
}
