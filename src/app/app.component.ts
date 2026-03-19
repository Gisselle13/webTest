import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavMenuComponent } from './components/nav-menu/nav-menu.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavMenuComponent, CommonModule],
  template: `
    <div class="nexus-shell">
      <div class="bg-grid"></div>
      <div class="bg-scanlines"></div>

      <div class="particles">
        <span *ngFor="let p of particles" class="particle"
              [style.left]="p.x + '%'"
              [style.top]="p.y + '%'"
              [style.animationDelay]="p.delay + 's'"
              [style.animationDuration]="p.duration + 's'">
        </span>
      </div>

      <header class="nexus-header">
        <div class="header-left">
          <div class="logo-mark"></div>
          <span class="logo-text">NEXUS<span class="logo-sub">//CTRL</span></span>
        </div>
        <div class="header-center">
          <span class="header-status">
            <span class="status-dot"></span>
            SISTEMA OPERATIVO
          </span>
        </div>
        <div class="header-right">
          <span class="sys-time">{{ currentTime }}</span>
        </div>
      </header>

      <div class="nexus-layout">
        <app-nav-menu></app-nav-menu>
        <main class="nexus-content">
          <router-outlet></router-outlet>
        </main>
      </div>

      <footer class="nexus-footer">
        <span>NEXUS OS v4.7.1</span>
        <span class="footer-sep">|</span>
        <span>NÚCLEO ACTIVO: 8/8</span>
        <span class="footer-sep">|</span>
        <span>MEM: 87.3 GB LIBRE</span>
        <span class="footer-sep">|</span>
        <span>UPTIME: 142h 07m</span>
      </footer>
    </div>
  `,
  styles: [`
    .nexus-shell {
      position: relative;
      height: 100vh; width: 100vw;
      display: flex; flex-direction: column;
      overflow: hidden;
      background: var(--dark-bg);
    }
    .bg-grid {
      position: fixed; inset: 0; z-index: 0;
      background-image:
        linear-gradient(var(--grid-line) 1px, transparent 1px),
        linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
      background-size: 40px 40px;
      pointer-events: none;
    }
    .bg-scanlines {
      position: fixed; inset: 0; z-index: 1;
      background: repeating-linear-gradient(
        to bottom, transparent 0px, transparent 3px,
        rgba(0,0,0,0.15) 3px, rgba(0,0,0,0.15) 4px
      );
      pointer-events: none;
    }
    .particles { position: fixed; inset: 0; z-index: 1; pointer-events: none; }
    .particle {
      position: absolute; width: 2px; height: 2px;
      background: var(--neon-cyan); border-radius: 50%;
      animation: float-up linear infinite; opacity: 0;
      box-shadow: 0 0 6px var(--neon-cyan);
    }
    @keyframes float-up {
      0%   { transform: translateY(0) scale(1); opacity: 0; }
      10%  { opacity: 0.8; }
      90%  { opacity: 0.4; }
      100% { transform: translateY(-100vh) scale(0.3); opacity: 0; }
    }
    .nexus-header {
      position: relative; z-index: 10;
      display: flex; align-items: center; justify-content: space-between;
      height: 56px; padding: 0 24px;
      border-bottom: 1px solid var(--border-glow);
      background: linear-gradient(180deg, rgba(0,20,40,0.95) 0%, rgba(2,8,18,0.85) 100%);
      backdrop-filter: blur(12px);
    }
    .header-left { display: flex; align-items: center; gap: 12px; }
    .logo-mark {
      width: 32px; height: 32px;
      border: 2px solid var(--neon-cyan); transform: rotate(45deg);
      position: relative; animation: logo-pulse 3s ease-in-out infinite;
    }
    .logo-mark::before {
      content: ''; position: absolute; inset: 4px;
      background: var(--neon-cyan); opacity: 0.3;
    }
    @keyframes logo-pulse {
      0%, 100% { box-shadow: 0 0 8px var(--neon-cyan); }
      50%       { box-shadow: 0 0 20px var(--neon-cyan), 0 0 40px rgba(0,245,255,0.3); }
    }
    .logo-text {
      font-family: 'Orbitron', sans-serif;
      font-size: 20px; font-weight: 900;
      color: var(--neon-cyan);
      text-shadow: 0 0 20px rgba(0,245,255,0.7);
      letter-spacing: 0.15em;
    }
    .logo-sub { color: var(--text-dim); font-weight: 400; font-size: 14px; }
    .header-status {
      font-family: 'Share Tech Mono', monospace;
      font-size: 11px; letter-spacing: 0.2em;
      color: var(--neon-green);
      display: flex; align-items: center; gap: 8px;
    }
    .status-dot {
      width: 8px; height: 8px;
      background: var(--neon-green); border-radius: 50%;
      animation: blink 1.5s ease-in-out infinite;
      box-shadow: 0 0 8px var(--neon-green);
    }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
    .sys-time {
      font-family: 'Share Tech Mono', monospace;
      font-size: 13px; color: var(--text-dim); letter-spacing: 0.1em;
    }
    .nexus-layout { position: relative; z-index: 5; display: flex; flex: 1; overflow: hidden; }
    .nexus-content { flex: 1; padding: 28px 32px; overflow-y: auto; }
    .nexus-footer {
      position: relative; z-index: 10;
      height: 32px; display: flex; align-items: center;
      justify-content: center; gap: 16px;
      font-family: 'Share Tech Mono', monospace;
      font-size: 10px; letter-spacing: 0.15em;
      color: rgba(0,245,255,0.35);
      border-top: 1px solid rgba(0,245,255,0.08);
      background: rgba(2,8,18,0.9);
    }
    .footer-sep { color: rgba(0,245,255,0.15); }
  `]
})
export class AppComponent implements OnInit, OnDestroy {
  currentTime = '';
  particles: { x: number; y: number; delay: number; duration: number }[] = [];
  private timer: any;

  ngOnInit() {
    this.updateTime();
    this.timer = setInterval(() => this.updateTime(), 1000);
    this.generateParticles();
  }
  ngOnDestroy() { clearInterval(this.timer); }

  updateTime() {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString('es-MX', { hour12: false }) +
      ' // ' + now.toLocaleDateString('es-MX');
  }

  generateParticles() {
    this.particles = Array.from({ length: 25 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 8 + Math.random() * 12
    }));
  }
}
