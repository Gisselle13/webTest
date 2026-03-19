import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-config',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <span class="page-tag">MOD-06</span>
        <h1 class="page-title">CONFIGURACIÓN</h1>
      </div>

      <div class="config-layout">
        <div class="config-section">
          <div class="section-title">// SISTEMA</div>
          <div class="config-row" *ngFor="let s of systemSettings">
            <div class="config-label">
              <span class="cfg-name">{{ s.name }}</span>
              <span class="cfg-desc">{{ s.desc }}</span>
            </div>
            <label class="toggle" [class.on]="s.value">
              <input type="checkbox" [(ngModel)]="s.value">
              <span class="toggle-track">
                <span class="toggle-thumb"></span>
              </span>
              <span class="toggle-label">{{ s.value ? 'ON' : 'OFF' }}</span>
            </label>
          </div>
        </div>

        <div class="config-section">
          <div class="section-title">// RED Y CONEXIÓN</div>
          <div class="config-field" *ngFor="let f of fields">
            <label class="field-label">{{ f.label }}</label>
            <input class="field-input" [(ngModel)]="f.value" [type]="f.type">
          </div>
        </div>
      </div>

      <div class="config-actions">
        <button class="btn-secondary" (click)="reset()">RESTABLECER</button>
        <button class="btn-primary" (click)="save()">
          <span *ngIf="!saved">GUARDAR CAMBIOS</span>
          <span *ngIf="saved">✓ GUARDADO</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .page-container { animation: fade-in 0.4s ease; }
    @keyframes fade-in { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }
    .page-header { margin-bottom: 28px; }
    .page-tag { font-family:'Share Tech Mono',monospace; font-size:10px; letter-spacing:.25em; color:#ffaa00; opacity:.8; display:block; margin-bottom:4px; }
    .page-title { font-family:'Orbitron',sans-serif; font-size:22px; font-weight:700; letter-spacing:.12em; color:var(--text-primary); text-shadow:0 0 20px rgba(255,170,0,0.4); }

    .config-layout { display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:24px; }

    .config-section { background:var(--dark-card); border:1px solid rgba(255,170,0,0.15); border-radius:4px; overflow:hidden; }
    .section-title { padding:12px 16px; font-family:'Share Tech Mono',monospace; font-size:11px; letter-spacing:.15em; color:#ffaa00; border-bottom:1px solid rgba(255,170,0,0.1); background:rgba(255,170,0,0.02); }

    .config-row {
      display:flex; align-items:center; justify-content:space-between;
      padding:14px 16px; border-bottom:1px solid rgba(255,255,255,0.03);
      gap:12px;
    }
    .config-label { flex:1; }
    .cfg-name { font-family:'Rajdhani',sans-serif; font-size:13px; font-weight:600; color:var(--text-primary); letter-spacing:.06em; display:block; }
    .cfg-desc { font-family:'Share Tech Mono',monospace; font-size:9px; color:var(--text-dim); letter-spacing:.08em; }

    /* Toggle switch */
    .toggle { display:flex; align-items:center; gap:8px; cursor:pointer; }
    .toggle input { display:none; }
    .toggle-track {
      width:36px; height:18px; border-radius:9px;
      background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.1);
      position:relative; transition:all 0.3s;
    }
    .toggle.on .toggle-track { background:rgba(255,170,0,0.2); border-color:#ffaa00; box-shadow:0 0 8px rgba(255,170,0,0.3); }
    .toggle-thumb {
      position:absolute; top:2px; left:2px;
      width:12px; height:12px; border-radius:50%;
      background:rgba(255,255,255,0.3); transition:all 0.3s;
    }
    .toggle.on .toggle-thumb { left:20px; background:#ffaa00; box-shadow:0 0 6px #ffaa00; }
    .toggle-label { font-family:'Share Tech Mono',monospace; font-size:9px; letter-spacing:.15em; color:var(--text-dim); width:24px; }
    .toggle.on .toggle-label { color:#ffaa00; }

    /* Campos de texto */
    .config-field { padding:12px 16px; border-bottom:1px solid rgba(255,255,255,0.03); }
    .field-label { font-family:'Share Tech Mono',monospace; font-size:9px; letter-spacing:.15em; color:var(--text-dim); display:block; margin-bottom:6px; }
    .field-input {
      width:100%; background:rgba(0,0,0,0.3); border:1px solid rgba(255,170,0,0.2);
      border-radius:3px; padding:8px 12px;
      font-family:'Share Tech Mono',monospace; font-size:11px;
      color:var(--text-primary); letter-spacing:.06em;
      outline:none; transition:all 0.2s;
    }
    .field-input:focus { border-color:#ffaa00; box-shadow:0 0 8px rgba(255,170,0,0.2); }

    /* Botones */
    .config-actions { display:flex; justify-content:flex-end; gap:12px; }
    .btn-primary, .btn-secondary {
      font-family:'Orbitron',sans-serif; font-size:10px; letter-spacing:.15em;
      padding:10px 24px; border-radius:3px; cursor:pointer; transition:all 0.25s;
    }
    .btn-primary { background:rgba(255,170,0,0.1); border:1px solid #ffaa00; color:#ffaa00; }
    .btn-primary:hover { background:rgba(255,170,0,0.2); box-shadow:0 0 16px rgba(255,170,0,0.3); }
    .btn-secondary { background:transparent; border:1px solid rgba(255,255,255,0.12); color:var(--text-dim); }
    .btn-secondary:hover { border-color:rgba(255,255,255,0.25); color:var(--text-primary); }
  `]
})
export class ConfigComponent {
  saved = false;

  systemSettings = [
    { name: 'Modo de alto rendimiento', desc: 'Prioriza CPU y memoria para tareas críticas', value: true },
    { name: 'Actualizaciones automáticas', desc: 'Descarga e instala parches automáticamente', value: false },
    { name: 'Telemetría del sistema', desc: 'Envía datos de diagnóstico al servidor central', value: true },
    { name: 'Respaldo automático', desc: 'Copia de seguridad diaria a las 03:00 hrs', value: true },
    { name: 'Modo debug', desc: 'Activa registro detallado de eventos internos', value: false },
  ];

  fields = [
    { label: 'SERVIDOR PRIMARIO DNS', value: '10.0.0.1', type: 'text' },
    { label: 'SERVIDOR SECUNDARIO DNS', value: '10.0.0.2', type: 'text' },
    { label: 'GATEWAY PREDETERMINADO', value: '192.168.1.1', type: 'text' },
    { label: 'PUERTO DE API INTERNA', value: '8080', type: 'number' },
  ];

  save() {
    this.saved = true;
    setTimeout(() => this.saved = false, 2500);
  }

  reset() {
    this.fields[0].value = '10.0.0.1';
    this.fields[1].value = '10.0.0.2';
    this.fields[2].value = '192.168.1.1';
    this.fields[3].value = '8080';
    this.systemSettings.forEach((s, i) => s.value = [true,false,true,true,false][i]);
  }
}
