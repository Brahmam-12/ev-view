import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
@Component({
  selector: 'single-page',
  templateUrl: './single-page.component.html',
  styleUrls: ['./single-page.component.scss']
})
export class SinglePageComponent {
user:any;
    ngOnInit() {
      // this.user = 'cybersecurity'
      this.user = JSON.parse(localStorage.getItem('menu_details') || '{}');
      console.log(this.user,"menu")
    }

    isAllLicense(): boolean {
      return this.user === 'all_license';  // Check if the user is 'fatpipe'
    }
    isFatpipe(): boolean {
      return this.user === 'fatpipe';  // Check if the user is 'fatpipe'
    }
    isNetwork(): boolean {
      return this.user === 'network';  // Check if the user is 'fatpipe'
    }
    cybersecurity(): boolean {
      return this.user === 'cybersecurity';  
    }
}
