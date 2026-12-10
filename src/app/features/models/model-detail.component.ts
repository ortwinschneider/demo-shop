import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MODELS } from '../../core/model-data';

@Component({
  selector: 'app-model-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (model(); as m) {
      <a routerLink="/" style="font-size:0.9rem; color:var(--muted);">← Back to models</a>
      <h1>{{m.name}} <span class="badge">{{m.provider}}</span></h1>
      <p style="color:var(--muted)">{{m.description}}</p>
      <div class="card">
        <h3>Specs</h3>
        <p>Context window: <strong>{{m.contextWindow.toLocaleString()}}</strong> · Released: {{m.releaseDate}} · ELO: {{m.elo}}</p>
        <p>Modalities: @for (mod of m.modalities; track mod) { <span class="badge" style="margin-right:0.4rem;">{{mod}}</span> }</p>
      </div>
      <div class="card" style="margin-top:1rem;">
        <h3>Benchmarks</h3>
        <table>
          <thead><tr><th>Benchmark</th><th>Score</th></tr></thead>
          <tbody>
            @for (b of m.benchmarks; track b.benchmark) { <tr><td>{{b.benchmark}}</td><td><strong>{{b.score}}</strong> {{b.unit ?? ''}}</td></tr> }
          </tbody>
        </table>
      </div>
    } @else {
      <p>Model not found.</p><a routerLink="/">Back</a>
    }
  `
})
export class ModelDetailComponent {
  id = input<string>();
  model = computed(() => {
    const urlId = typeof window !== 'undefined' ? window.location.pathname.split('/').pop() : '';
    return MODELS.find(m => m.id === urlId) ?? null;
  });
}
