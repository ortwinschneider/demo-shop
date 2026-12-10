import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MODELS } from '../../core/model-data';
import { AiModel } from '../../core/models';

@Component({
  selector: 'app-model-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1 style="margin:0 0 0.5rem;">AI Models</h1>
    <p style="color:var(--muted); margin:0 0 1.5rem;">Overview of current frontier models, benchmarks and rankings. Filter by provider or modality.</p>

    <div style="display:flex; gap:0.5rem; margin-bottom:1rem; flex-wrap:wrap;">
      @for (p of providers; track p) {
        <button class="badge" (click)="toggleProvider(p)" [style.background]="selectedProvider()===p ? '#111' : 'white'" [style.color]="selectedProvider()===p ? 'white' : 'inherit'">{{p}}</button>
      }
      @if (selectedProvider()) { <button class="badge" (click)="selectedProvider.set(null)">Clear</button> }
    </div>

    <div class="grid">
      @for (m of filtered(); track m.id) {
        <a [routerLink]="['/models', m.id]" class="card" style="text-decoration:none; color:inherit;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>{{m.name}}</strong><span class="badge">{{m.provider}}</span>
          </div>
          <p style="color:var(--muted); font-size:0.9rem; min-height:2.5rem;">{{m.description}}</p>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap; margin:0.5rem 0;">
            @for (mod of m.modalities; track mod) { <span class="badge">{{mod}}</span> }
            <span class="badge">{{m.contextWindow | number}} ctx</span>
          </div>
          <div style="font-size:0.85rem; color:var(--muted);">
            @for (b of m.benchmarks.slice(0,3); track b.benchmark) { <span style="margin-right:0.7rem;">{{b.benchmark}}: <strong>{{b.score}}</strong></span> }
          </div>
        </a>
      }
    </div>
  `
})
export class ModelListComponent {
  providers = ['OpenAI','Anthropic','Google','DeepSeek','Meta','Mistral'] as const;
  selectedProvider = signal<string | null>(null);
  filtered = computed(() => {
    const sel = this.selectedProvider();
    return sel ? MODELS.filter(m => m.provider === sel) : MODELS;
  });
  toggleProvider(p: string) { this.selectedProvider.set(this.selectedProvider() === p ? null : p); }
}
