import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sistemas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <span class="page-tag">MOD-02</span>
        <h1 class="page-title" style="color: #9b00ff; text-shadow: 0 0 20px rgba(155,0,255,0.5)">GESTIÓN DE SISTEMAS</h1>
      </div>
      <div class="sys-grid">
        <div class="sys-card" *ngFor="let s of systems" [class.running]="s.status === 'ACTIVO'">
          <div class="sys-header">
            <span class="sys-name">{{ s.name }}</span>
            <span class="sys-status" [class.active]="s.status === 'ACTIVO'" [class.stopped]="s.status === 'DETENIDO'">{{ s.status }}</span>
          </div>
          <div class="sys-id">{{ s.id }}</div>
          <div class="sys-bar">
            <div class="sys-fill" [style.width]="s.cpu + '%'" [style.background]="s.status === 'ACTIVO' ? '#9b00ff' : '#333'"></div>
          </div>
          <div class="sys-meta">CPU: {{ s.cpu }}% | MEM: {{ s.mem }}</div>
          <button class="sys-btn" [class.stop]="s.status === 'ACTIVO'" (click)="toggle(s)">
            {{ s.status === 'ACTIVO' ? 'DETENER' : 'INICIAR' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { animation: fade-in 0.4s ease; }
    @keyframes fade-in { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }
    .page-header { margin-bottom: 28px; }
    .page-tag { font-family: 'Share Tech Mono',monospace; font-size:10px; letter-spacing:.25em; color:#9b00ff; opacity:.7; display:block; margin-bottom:4px; }
    .page-title { font-family:'Orbitron',sans-serif; font-size:22px; font-weight:700; letter-spacing:.12em; }
    .sys-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(220px,1fr)); gap:16px; }
    .sys-card {
      background: var(--dark-card);
      border: 1px solid rgba(155,0,255,0.15);
      border-radius: 4px; padding: 18px;
      transition: all 0.3s;
    }
    .sys-card.running { border-color: rgba(155,0,255,0.4); }
    .sys-card:hover { box-shadow: 0 0 20px rgba(155,0,255,0.12); }
    .sys-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; }
    .sys-name { font-family:'Orbitron',sans-serif; font-size:12px; font-weight:600; color: var(--text-primary); letter-spacing:.08em; }
    .sys-status { font-family:'Share Tech Mono',monospace; font-size:9px; letter-spacing:.15em; padding:2px 8px; border-radius:2px; }
    .sys-status.active { color:var(--neon-green); border:1px solid var(--neon-green); }
    .sys-status.stopped { color:var(--text-dim); border:1px solid rgba(255,255,255,0.1); }
    .sys-id { font-family:'Share Tech Mono',monospace; font-size:9px; color:var(--text-dim); margin-bottom:12px; }
    .sys-bar { height:2px; background:rgba(255,255,255,0.05); border-radius:2px; margin-bottom:6px; overflow:hidden; }
    .sys-fill { height:100%; transition:width 1s ease; box-shadow:0 0 6px #9b00ff; }
    .sys-meta { font-family:'Share Tech Mono',monospace; font-size:9px; color:var(--text-dim); margin-bottom:14px; }
    .sys-btn {
      font-family:'Orbitron',sans-serif; font-size:9px; letter-spacing:.15em;
      padding: 6px 14px; border-radius:2px; cursor:pointer;
      background: transparent; border: 1px solid #9b00ff; color:#9b00ff;
      transition: all 0.2s;
    }
    .sys-btn:hover { background:rgba(155,0,255,0.15); box-shadow:0 0 12px rgba(155,0,255,0.3); }
    .sys-btn.stop { border-color:var(--neon-pink); color:var(--neon-pink); }
    .sys-btn.stop:hover { background:rgba(255,0,153,0.1); }
  `]
})
export class SistemasComponent {
  systems = [
    { id: 'SVC-001', name: 'CORE ENGINE', status: 'ACTIVO', cpu: 42, mem: '1.2 GB' },
    { id: 'SVC-002', name: 'AUTH SERVICE', status: 'ACTIVO', cpu: 8, mem: '256 MB' },
    { id: 'SVC-003', name: 'DATA BROKER', status: 'ACTIVO', cpu: 61, mem: '3.4 GB' },
    { id: 'SVC-004', name: 'CACHE LAYER', status: 'DETENIDO', cpu: 0, mem: '0 MB' },
    { id: 'SVC-005', name: 'AI PROCESSOR', status: 'ACTIVO', cpu: 88, mem: '8.0 GB' },
    { id: 'SVC-006', name: 'LOG DAEMON', status: 'ACTIVO', cpu: 3, mem: '128 MB' },
  ];

  toggle(s: any) {
    s.status = s.status === 'ACTIVO' ? 'DETENIDO' : 'ACTIVO';
    s.cpu = s.status === 'ACTIVO' ? Math.floor(Math.random() * 60 + 10) : 0;
  }
}
