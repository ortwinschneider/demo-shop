import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <div class="container" style="display:flex; align-items:center; justify-content:space-between; height:56px;">
        <a routerLink="/" style="font-weight:700; text-decoration:none;">AI Models Overview</a>
        <nav style="display:flex; gap:1rem; font-size:0.9rem;">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Models</a>
          <a routerLink="/rankings" routerLinkActive="active">Rankings</a>
          <a href="https://github.com" target="_blank" rel="noopener">GitHub</a>
        </nav>
      </div>
    </header>
    <main class="container" style="padding: 2rem 1.5rem;">
      <router-outlet />
    </main>
    <footer class="container" style="padding:1.5rem; color:var(--muted); font-size:0.85rem; border-top:1px solid var(--border); margin-top:2rem;">
      Epic: ai-overview-v1 · integration/ai-overview-v1 · Factory-managed
    </footer>
  `
})
export class AppComponent {}
