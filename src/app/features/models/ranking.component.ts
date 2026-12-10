import { Component } from '@angular/core';
import { MODELS } from '../../core/model-data';

@Component({
  selector: 'app-ranking',
  standalone: true,
  template: `
    <h1>Rankings</h1>
    <p style="color:var(--muted)">Blended ranking by ELO + benchmark average. Demo seed data — replace with live leaderboard.</p>
    <div class="card">
      <table>
        <thead><tr><th>#</th><th>Model</th><th>Provider</th><th>ELO</th><th>Avg Benchmark</th></tr></thead>
        <tbody>
          @for (m of sorted; track m.id; let i = $index) {
            <tr>
              <td><strong>{{i+1}}</strong></td>
              <td>{{m.name}}</td>
              <td><span class="badge">{{m.provider}}</span></td>
              <td>{{m.elo}}</td>
              <td>{{avg(m) | number:'1.1-1'}}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class RankingComponent {
  sorted = [...MODELS].sort((a,b) => (b.elo ?? 0) - (a.elo ?? 0));
  avg(m: typeof MODELS[number]) { return m.benchmarks.reduce((s,b)=>s+b.score,0)/m.benchmarks.length; }
}
