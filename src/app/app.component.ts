import { Component, Directive } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  /* tslint:disable */
  template: `
    <div class="db-container">
      <main-section></main-section>
    </div>
  `,
  /* tslint:enable */
})

export class AppComponent { }