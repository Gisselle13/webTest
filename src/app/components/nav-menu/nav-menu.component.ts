import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

interface NavItem {
  label: string;
  route: string;
  icon: string;
  code: string;
  color: string;
}

@Component({
  selector: 'app-nav-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="nexus-nav">
      <!-- Indicador superior -->
      <div class="nav-top-bar">
        <span class="nav-label">MÓDULOS DEL SISTEMA</span>
        <span class="nav-count">{{ items.length }}</span>
      </div>

      <!-- Items de navegación -->
      <ul class="nav-list">
        <li *ngFor="let item of items; let i = index"
            class="nav-item"
            [style.--item-color]="item.color"
            [style.animationDelay]="(i * 0.07) + 's'">
          <a [routerLink]="item.route"
             routerLinkActive="active"
             class="nav-link"
             (mouseenter)="hovered = item.route"
             (mouseleave)="hovered = null">

            <!-- Línea lateral activa -->
            <div class="active-bar"></div>

            <!-- Ícono SVG -->
            <div class="nav-icon" [innerHTML]="item.icon"></div>

            <!-- Texto -->
            <div class="nav-text">
              <span class="nav-code">{{ item.code }}</span>
              <span class="nav-name">{{ item.label }}</span>
            </div>

            <!-- Indicador de hover -->
            <div class="nav-arrow">▶</div>

            <!-- Efecto scan -->
            <div class="scan-line"></div>
          </a>
        </li>
      </ul>

      <!-- Panel inferior de info -->
      <div class="nav-footer">
        <div class="sys-indicator">
          <span class="sys-dot" style="background:var(--neon-green)"></span>
          <span>NÚCLEO ACTIVO</span>
        </div>
        <div class="sys-indicator">
          <span class="sys-dot" style="background:var(--neon-cyan)"></span>
          <span>RED SINCRONIZADA</span>
        </div>
        <div class="sys-indicator">
          <span class="sys-dot" style="background:var(--neon-purple)"></span>
          <span>CIFRADO: AES-512</span>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .nexus-nav {
      width: 220px;
      min-width: 220px;
      display: flex;
      flex-direction: column;
      background: linear-gradient(180deg, rgba(4,13,26,0.97) 0%, rgba(2,8,18,0.99) 100%);
      border-right: 1px solid var(--border-glow);
      padding: 16px 0;
      position: relative;
      overflow: hidden;
    }

    /* Línea decorativa vertical */
    .nexus-nav::before {
      content: '';
      position: absolute;
      left: 0; top: 0; bottom: 0;
      width: 2px;
      background: linear-gradient(
        180deg,
        transparent 0%,
        var(--neon-cyan) 20%,
        var(--neon-purple) 50%,
        var(--neon-cyan) 80%,
        transparent 100%
      );
      opacity: 0.6;
      animation: line-flow 4s linear infinite;
    }
    @keyframes line-flow {
      0%   { background-position: 0 0; }
      100% { background-position: 0 200%; }
    }

    .nav-top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 20px 16px;
      border-bottom: 1px solid rgba(0,245,255,0.1);
      margin-bottom: 8px;
    }
    .nav-label {
      font-family: 'Share Tech Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.2em;
      color: var(--text-dim);
    }
    .nav-count {
      font-family: 'Orbitron', sans-serif;
      font-size: 11px;
      color: var(--neon-cyan);
      background: rgba(0,245,255,0.08);
      border: 1px solid rgba(0,245,255,0.2);
      width: 20px; height: 20px;
      display: flex; align-items: center; justify-content: center;
      border-radius: 2px;
    }

    /* Lista */
    .nav-list {
      list-style: none;
      flex: 1;
      padding: 0 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .nav-item {
      animation: slide-in 0.4s ease forwards;
      opacity: 0;
      transform: translateX(-20px);
    }
    @keyframes slide-in {
      to { opacity: 1; transform: translateX(0); }
    }

    .nav-link {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 4px;
      text-decoration: none;
      color: var(--text-dim);
      transition: all 0.25s ease;
      overflow: hidden;
      border: 1px solid transparent;
      cursor: pointer;
    }

    .nav-link:hover {
      color: var(--item-color, var(--neon-cyan));
      background: rgba(0,245,255,0.04);
      border-color: rgba(0,245,255,0.12);
    }
    .nav-link:hover .active-bar {
      opacity: 1;
      height: 100%;
    }
    .nav-link:hover .nav-arrow {
      opacity: 1;
      transform: translateX(0);
    }
    .nav-link:hover .scan-line {
      animation: scan 0.5s ease;
    }

    .nav-link.active {
      color: var(--item-color, var(--neon-cyan));
      background: rgba(0,245,255,0.06);
      border-color: rgba(0,245,255,0.2);
    }
    .nav-link.active .active-bar { opacity: 1; height: 100%; }
    .nav-link.active .nav-name {
      text-shadow: 0 0 10px currentColor;
    }

    /* Barra lateral activa */
    .active-bar {
      position: absolute;
      left: 0; top: 50%;
      transform: translateY(-50%);
      width: 2px;
      height: 0;
      background: var(--item-color, var(--neon-cyan));
      border-radius: 0 2px 2px 0;
      opacity: 0;
      transition: all 0.3s ease;
      box-shadow: 0 0 8px var(--item-color, var(--neon-cyan));
    }

    /* Icono */
    .nav-icon {
      width: 20px; height: 20px;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      opacity: 0.7;
      transition: opacity 0.2s;
    }
    .nav-link:hover .nav-icon,
    .nav-link.active .nav-icon { opacity: 1; }
    .nav-icon ::ng-deep svg {
      width: 18px; height: 18px;
      stroke: currentColor; fill: none;
    }

    /* Texto */
    .nav-text {
      display: flex; flex-direction: column; gap: 1px;
      flex: 1;
      min-width: 0;
    }
    .nav-code {
      font-family: 'Share Tech Mono', monospace;
      font-size: 8px;
      letter-spacing: 0.2em;
      color: var(--item-color, var(--neon-cyan));
      opacity: 0.6;
    }
    .nav-name {
      font-family: 'Rajdhani', sans-serif;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      transition: text-shadow 0.3s;
    }

    /* Flecha */
    .nav-arrow {
      font-size: 8px;
      opacity: 0;
      transform: translateX(-6px);
      transition: all 0.2s ease;
      color: var(--item-color, var(--neon-cyan));
    }

    /* Scan line effect */
    .scan-line {
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%);
      transform: translateX(-100%);
    }
    @keyframes scan {
      0%   { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }

    /* Footer del nav */
    .nav-footer {
      margin-top: 16px;
      padding: 16px 16px 0;
      border-top: 1px solid rgba(0,245,255,0.1);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .sys-indicator {
      display: flex; align-items: center; gap: 8px;
      font-family: 'Share Tech Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.12em;
      color: var(--text-dim);
    }
    .sys-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      animation: blink 2s infinite;
      flex-shrink: 0;
    }
    @keyframes blink {
      0%, 100% { opacity: 1; } 50% { opacity: 0.2; }
    }
  `]
})
export class NavMenuComponent {
  hovered: string | null = null;

  items: NavItem[] = [
    {
      label: 'Dashboard',
      route: '/dashboard',
      code: 'MOD-01',
      color: '#00f5ff',
      icon: `<svg viewBox="0 0 24 24" stroke-width="1.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`
    },
    {
      label: 'Sistemas',
      route: '/sistemas',
      code: 'MOD-02',
      color: '#9b00ff',
      icon: `<svg viewBox="0 0 24 24" stroke-width="1.5"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>`
    },
    {
      label: 'Red',
      route: '/red',
      code: 'MOD-03',
      color: '#0066ff',
      icon: `<svg viewBox="0 0 24 24" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="8"/><line x1="12" y1="16" x2="12" y2="22"/><line x1="2" y1="12" x2="8" y2="12"/><line x1="16" y1="12" x2="22" y2="12"/></svg>`
    },
    {
      label: 'Seguridad',
      route: '/seguridad',
      code: 'MOD-04',
      color: '#ff0099',
      icon: `<svg viewBox="0 0 24 24" stroke-width="1.5"><path d="M12 2L3 7v5c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7L12 2z"/></svg>`
    },
    {
      label: 'Datos',
      route: '/datos',
      code: 'MOD-05',
      color: '#00ff88',
      icon: `<svg viewBox="0 0 24 24" stroke-width="1.5"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6"/><path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/></svg>`
    },
    {
      label: 'Configuración',
      route: '/config',
      code: 'MOD-06',
      color: '#ffaa00',
      icon: `<svg viewBox="0 0 24 24" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
    },
      {
        label: 'Noticias',
        route: '/noticias',
        code: 'MOD-07',
        color: '#ff6600',
        icon: `<svg viewBox="0 0 24 24" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="7" y1="16" x2="13" y2="16"/></svg>`
      },
  ];
}
