import { Component } from '@angular/core';

@Component({
  selector: 'ngx-footer',
  styleUrls: ['./footer.component.scss'],
  template: `
    <span class="copyright">
      © Copyright {{ startYear }} - {{ currentYear }} <b><a href="https://www.fatpipeinc.com/" target="_blank">FatPipe Networks</a></b>
    </span>
  `,
})
export class FooterComponent {
  // Current year
  currentYear: number = new Date().getFullYear();
  // Start year as last year dynamically
  startYear: number = this.currentYear - 1;
}
