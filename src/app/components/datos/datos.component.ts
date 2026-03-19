import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-datos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <span class="page-tag">MOD-05</span>
        <h1 class="page-title">GESTIÓN DE DATOS</h1>
      </div>

      <div class="storage-grid">
        <div class="storage-card" *ngFor="let d of drives">
          <div class="drive-header">
            <span class="drive-name">{{ d.name }}</span>
            <span class="drive-type">{{ d.type }}</span>
          </div>
          <div class="drive-visual">
            <svg viewBox="0 0 100 10" class="drive-bar-svg">
              <rect x="0" y="0" width="100" height="10" rx="2" fill="rgba(0,255,136,0.06)"/>
              <rect x="0" y="0" [attr.width]="d.pct" height="10" rx="2" fill="#00ff88" opacity="0.8"/>
            </svg>
          </div>
          <div class="drive-stats">
            <span class="drive-used">{{ d.used }} usados</span>
            <span class="drive-free">{{ d.free }} libres</span>
          </div>
          <div class="drive-pct">{{ d.pct }}%</div>
        </div>
      </div>

      <div class="db-panel">
        <div class="panel-title">// BASES DE DATOS</div>
        <div class="db-row" *ngFor="let db of databases">
          <div class="db-dot" [style.background]="db.color"></div>
          <span class="db-name">{{ db.name }}</span>
          <span class="db-engine">{{ db.engine }}</span>
          <span class="db-size">{{ db.size }}</span>
          <span class="db-queries">{{ db.qps }} QPS</span>
          <span class="db-status ok">ONLINE</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { animation: fade-in 0.4s ease; }
    @keyframes fade-in { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }
    .page-header { margin-bottom: 28px; }
    .page-tag { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:.25em; color:#00ff88; opacity:.8; display:block; margin-bottom:4px; }
    .page-title { font-family:'Orbitron',sans-serif; font-size:22px; font-weight:700; letter-spacing:.12em; color:var(--text-primary); text-shadow:0 0 20px rgba(0,255,136,0.4); }

    .storage-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:14px; margin-bottom:24px; }
    .storage-card {
      background:var(--dark-card); border:1px solid rgba(0,255,136,0.15);
      border-radius:4px; padding:16px; position:relative;
      transition: all 0.3s;
    }
    .storage-card:hover { border-color:rgba(0,255,136,0.4); box-shadow:0 0 16px rgba(0,255,136,0.08); }
    .drive-header { display:flex; justify-content:space-between; margin-bottom:12px; }
    .drive-name { font-family:'Orbitron',sans-serif; font-size:12px; font-weight:600; color:var(--neon-green); }
    .drive-type { font-family:'Share Tech Mono',monospace; font-size:9px; color:var(--text-dim); letter-spacing:.1em; }
    .drive-visual { margin-bottom:8px; }
    .drive-bar-svg { width:100%; height:10px; }
    .drive-stats { display:flex; justify-content:space-between; font-family:'Share Tech Mono',monospace; font-size:9px; color:var(--text-dim); margin-bottom:4px; }
    .drive-pct { font-family:'Orbitron',sans-serif; font-size:20px; font-weight:700; color:var(--neon-green); text-shadow:0 0 10px var(--neon-green); text-align:right; }

    .db-panel { background:var(--dark-card); border:1px solid rgba(0,255,136,0.12); border-radius:4px; overflow:hidden; }
    .panel-title { padding:12px 16px; font-family:'Share Tech Mono',monospace; font-size:11px; letter-spacing:.15em; color:var(--neon-green); border-bottom:1px solid rgba(0,255,136,0.08); background:rgba(0,255,136,0.02); }
    .db-row {
      display:grid; grid-template-columns:12px 1fr 100px 80px 80px 80px;
      align-items:center; gap:16px; padding:10px 16px;
      font-family:'Share Tech Mono',monospace; font-size:10px; color:var(--text-dim);
      border-bottom:1px solid rgba(255,255,255,0.03);
    }
    .db-row:hover { background:rgba(0,255,136,0.03); }
    .db-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; box-shadow:0 0 6px currentColor; }
    .db-name { color:var(--text-primary); font-size:11px; }
    .db-status.ok { color:var(--neon-green); font-size:9px; letter-spacing:.12em; text-align:right; }
  `]
})
export class DatosComponent {
  drives = [
    { name: 'DISCO-A', type: 'NVMe', used: '1.2 TB', free: '2.8 TB', pct: 30 },
    { name: 'DISCO-B', type: 'NVMe', used: '3.1 TB', free: '0.9 TB', pct: 77 },
    { name: 'RAID-01', type: 'HDD',  used: '8.4 TB', free: '7.6 TB', pct: 52 },
    { name: 'BACKUP',  type: 'SSD',  used: '0.6 TB', free: '3.4 TB', pct: 15 },
  ];

  databases = [
    { name: 'nexus_core',    engine: 'PostgreSQL', size: '48.2 GB', qps: 4820, color: '#00ff88' },
    { name: 'analytics_db',  engine: 'ClickHouse',  size: '210 GB',  qps: 1240, color: '#0066ff' },
    { name: 'cache_store',   engine: 'Redis',       size: '3.1 GB',  qps: 92000, color: '#ff0099' },
    { name: 'logs_archive',  engine: 'MongoDB',     size: '88.7 GB', qps: 320, color: '#9b00ff' },
  ];
}
