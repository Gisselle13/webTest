import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-seguridad',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <span class="page-tag">MOD-04</span>
        <h1 class="page-title">CENTRO DE SEGURIDAD</h1>
      </div>

      <div class="threat-banner" [class.threat]="threatLevel > 3">
        <span class="threat-label">NIVEL DE AMENAZA</span>
        <div class="threat-bars">
          <div class="threat-bar" *ngFor="let i of [1,2,3,4,5]"
               [class.active]="i <= threatLevel"
               [style.background]="i <= threatLevel ? threatColor : ''">
          </div>
        </div>
        <span class="threat-text">{{ threatLabel }}</span>
      </div>

      <div class="events-panel">
        <div class="panel-title">// EVENTOS DE SEGURIDAD</div>
        <div class="event-row" *ngFor="let e of events" [class]="'sev-' + e.sev">
          <span class="ev-sev">{{ e.sev.toUpperCase() }}</span>
          <span class="ev-time">{{ e.time }}</span>
          <span class="ev-msg">{{ e.msg }}</span>
          <span class="ev-src">{{ e.src }}</span>
        </div>
      </div>

      <div class="rules-panel">
        <div class="panel-title">// REGLAS DEL FIREWALL</div>
        <div class="rule-row" *ngFor="let r of rules">
          <span class="rule-num">{{ r.id }}</span>
          <span class="rule-action" [class.allow]="r.allow">{{ r.allow ? 'PERMITIR' : 'BLOQUEAR' }}</span>
          <span class="rule-proto">{{ r.proto }}</span>
          <span class="rule-desc">{{ r.desc }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { animation: fade-in 0.4s ease; }
    @keyframes fade-in { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }
    .page-header { margin-bottom: 28px; }
    .page-tag { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:.25em; color:#ff0099; opacity:.8; display:block; margin-bottom:4px; }
    .page-title { font-family:'Orbitron',sans-serif; font-size:22px; font-weight:700; letter-spacing:.12em; color:var(--text-primary); text-shadow:0 0 20px rgba(255,0,153,0.5); }

    .threat-banner {
      display: flex; align-items: center; gap: 20px;
      background: var(--dark-card); border: 1px solid rgba(255,0,153,0.2);
      border-radius: 4px; padding: 16px 20px; margin-bottom: 20px;
      transition: all 0.4s;
    }
    .threat-banner.threat { border-color: rgba(255,0,153,0.6); box-shadow: 0 0 20px rgba(255,0,153,0.15); }
    .threat-label { font-family:'Share Tech Mono',monospace; font-size:9px; letter-spacing:.2em; color:var(--text-dim); white-space:nowrap; }
    .threat-bars { display:flex; gap:4px; }
    .threat-bar { width:28px; height:10px; border-radius:2px; background:rgba(255,255,255,0.06); transition:background 0.3s; }
    .threat-bar.active { box-shadow:0 0 6px currentColor; }
    .threat-text { font-family:'Orbitron',sans-serif; font-size:13px; font-weight:700; color:#ff0099; letter-spacing:.12em; }

    .events-panel, .rules-panel {
      background: var(--dark-card); border:1px solid rgba(255,0,153,0.12);
      border-radius:4px; overflow:hidden; margin-bottom:16px;
    }
    .panel-title { padding:12px 16px; font-family:'Share Tech Mono',monospace; font-size:11px; letter-spacing:.15em; color:#ff0099; border-bottom:1px solid rgba(255,0,153,0.1); background:rgba(255,0,153,0.02); }

    .event-row {
      display:grid; grid-template-columns:70px 90px 1fr 120px;
      align-items:center; gap:12px; padding:9px 16px;
      font-family:'Share Tech Mono',monospace; font-size:10px;
      border-bottom:1px solid rgba(255,255,255,0.03);
      color:var(--text-dim);
    }
    .ev-sev { font-size:8px; letter-spacing:.15em; padding:2px 6px; border-radius:2px; text-align:center; }
    .sev-alta .ev-sev { color:#ff0099; border:1px solid #ff0099; }
    .sev-media .ev-sev { color:#ffaa00; border:1px solid #ffaa00; }
    .sev-baja .ev-sev { color:var(--neon-green); border:1px solid var(--neon-green); }
    .sev-alta { color:rgba(255,0,153,0.8); }
    .ev-src { text-align:right; color:var(--text-dim); }

    .rule-row {
      display:grid; grid-template-columns:50px 90px 80px 1fr;
      align-items:center; gap:12px; padding:9px 16px;
      font-family:'Share Tech Mono',monospace; font-size:10px;
      color:var(--text-dim); border-bottom:1px solid rgba(255,255,255,0.03);
    }
    .rule-num { color:var(--text-dim); }
    .rule-action { font-size:9px; letter-spacing:.12em; padding:2px 6px; border-radius:2px; text-align:center; }
    .rule-action.allow { color:var(--neon-green); border:1px solid var(--neon-green); }
    .rule-action:not(.allow) { color:#ff0099; border:1px solid #ff0099; }
    .rule-proto { color:#0066ff; }
  `]
})
export class SeguridadComponent {
  threatLevel = 2;
  threatColor = '#ffaa00';
  threatLabel = 'MODERADO';

  events = [
    { sev:'alta',  time:'08:14:02', msg:'Intento de acceso no autorizado bloqueado', src:'185.220.101.5' },
    { sev:'media', time:'08:10:44', msg:'Escaneo de puertos detectado',              src:'91.108.4.1' },
    { sev:'baja',  time:'08:07:21', msg:'Certificado SSL renovado correctamente',    src:'localhost' },
    { sev:'alta',  time:'07:58:13', msg:'Fuerza bruta SSH — IP bloqueada',           src:'45.33.32.156' },
    { sev:'baja',  time:'07:51:00', msg:'Auditoría de usuarios completada',          src:'sistema' },
  ];

  rules = [
    { id:'001', allow:true,  proto:'TCP', desc:'Tráfico HTTPS entrante — puertos 443' },
    { id:'002', allow:true,  proto:'TCP', desc:'SSH interno — red 10.0.0.0/24' },
    { id:'003', allow:false, proto:'ALL', desc:'Todo tráfico desde rangos Tor' },
    { id:'004', allow:false, proto:'UDP', desc:'DNS externo no autorizado' },
    { id:'005', allow:true,  proto:'TCP', desc:'API interna — puerto 8080' },
  ];
}
