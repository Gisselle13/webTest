import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styles: [`
    .page-container { animation: fade-in 0.4s ease; }
    @keyframes fade-in { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }

    .page-header {
      display: flex; align-items: flex-start; justify-content: space-between;
      margin-bottom: 28px;
    }
    .page-tag {
      font-family: 'Share Tech Mono', monospace;
      font-size: 10px; letter-spacing: 0.25em;
      color: var(--neon-cyan); opacity: 0.6; display: block; margin-bottom: 4px;
    }
    .page-title {
      font-family: 'Orbitron', sans-serif;
      font-size: 22px; font-weight: 700; letter-spacing: 0.12em;
      color: var(--text-primary);
      text-shadow: 0 0 20px rgba(0,245,255,0.4);
    }
    .page-time {
      font-family: 'Share Tech Mono', monospace;
      font-size: 11px; color: var(--text-dim); letter-spacing: 0.1em;
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 16px; margin-bottom: 24px;
    }
    .metric-card {
      background: var(--dark-card);
      border: 1px solid rgba(0,245,255,0.1);
      border-left: 3px solid var(--accent, var(--neon-cyan));
      padding: 20px 16px;
      border-radius: 4px;
      position: relative; overflow: hidden;
      transition: all 0.3s ease;
    }
    .metric-card:hover {
      border-color: var(--accent, var(--neon-cyan));
      box-shadow: 0 0 24px rgba(0,245,255,0.08);
    }
    .metric-label {
      font-family: 'Share Tech Mono', monospace;
      font-size: 9px; letter-spacing: 0.2em;
      color: var(--text-dim); margin-bottom: 8px;
    }
    .metric-value {
      font-family: 'Orbitron', sans-serif;
      font-size: 26px; font-weight: 700;
      color: var(--accent, var(--neon-cyan));
      text-shadow: 0 0 12px var(--accent, var(--neon-cyan));
      margin-bottom: 12px;
    }
    .metric-bar {
      height: 2px; background: rgba(255,255,255,0.06);
      border-radius: 2px; margin-bottom: 6px; overflow: hidden;
    }
    .metric-fill {
      height: 100%;
      background: var(--accent, var(--neon-cyan));
      box-shadow: 0 0 8px var(--accent, var(--neon-cyan));
      transition: width 1s ease;
    }
    .metric-sub {
      font-family: 'Share Tech Mono', monospace;
      font-size: 9px; color: var(--text-dim); letter-spacing: 0.1em;
    }
    .log-panel {
      background: var(--dark-card);
      border: 1px solid rgba(0,245,255,0.1);
      border-radius: 4px; overflow: hidden;
    }
    .log-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 12px 16px;
      border-bottom: 1px solid rgba(0,245,255,0.08);
      background: rgba(0,245,255,0.02);
    }
    .log-title {
      font-family: 'Share Tech Mono', monospace;
      font-size: 11px; color: var(--neon-cyan); letter-spacing: 0.15em;
    }
    .log-badge {
      font-family: 'Share Tech Mono', monospace;
      font-size: 9px; letter-spacing: 0.2em;
      color: var(--neon-green);
      border: 1px solid var(--neon-green);
      padding: 2px 8px; border-radius: 2px;
      animation: blink 2s infinite;
    }
    @keyframes blink { 0%,100%{opacity:1}50%{opacity:0.3} }
    .log-list { padding: 8px 0; max-height: 200px; overflow-y: auto; }
    .log-entry {
      display: flex; gap: 12px; align-items: flex-start;
      padding: 6px 16px;
      font-family: 'Share Tech Mono', monospace; font-size: 11px;
      letter-spacing: 0.06em;
      border-left: 2px solid transparent;
    }
    .log-ts { color: var(--text-dim); flex-shrink: 0; }
    .log-ok { color: var(--neon-green); border-left-color: var(--neon-green); }
    .log-warn { color: #ffaa00; border-left-color: #ffaa00; }
    .log-err { color: var(--neon-pink); border-left-color: var(--neon-pink); }
    .log-info { color: var(--neon-cyan); border-left-color: var(--neon-cyan); }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  now = '';
  private t: any;

  metrics = [
    { label: 'CPU CARGA',     value: '73%',   pct: 73, color: '#00f5ff' },
    { label: 'MEMORIA RAM',   value: '12.4G', pct: 62, color: '#9b00ff' },
    { label: 'RED I/O',       value: '8.2 Gb',pct: 82, color: '#0066ff' },
    { label: 'ALMACENAMIENTO',value: '2.1 Tb', pct: 41, color: '#00ff88' },
  ];

  logs = [
    { ts: '07:42:01', msg: 'Sistema de control iniciado correctamente', type: 'ok' },
    { ts: '07:42:03', msg: 'Cargando módulos de red — OK', type: 'ok' },
    { ts: '07:42:10', msg: 'Advertencia: latencia elevada en nodo 4', type: 'warn' },
    { ts: '07:42:18', msg: 'Cifrado AES-512 aplicado a todos los canales', type: 'info' },
    { ts: '07:42:31', msg: 'Error: timeout en sensor externo #7', type: 'err' },
    { ts: '07:42:55', msg: 'Reconexión automática — éxito', type: 'ok' },
    { ts: '07:43:12', msg: 'Sincronización de base de datos completada', type: 'info' },
  ];

  ngOnInit() {
    this.t = setInterval(() => {
      this.now = new Date().toLocaleTimeString('es-MX', { hour12: false });
    }, 1000);
    this.now = new Date().toLocaleTimeString('es-MX', { hour12: false });
  }
  ngOnDestroy() { clearInterval(this.t); }
}
