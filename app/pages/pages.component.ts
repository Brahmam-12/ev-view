import { Component } from '@angular/core';

import { MENU_ITEMS1,MENU_ITEMS4,MENU_ITEMS3, MENU_ITEMS2 } from './pages-menu';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';

@Component({
  selector: 'ngx-pages',
  styleUrls: ['pages.component.scss'],
  templateUrl: 'pages.component.html',
 })
export class PagesComponent {
  menu = [];
  private fragment: string;

  constructor(private route: ActivatedRoute, private router:Router) {
  }

  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('menu_details') || '{}');
    console.log(user,"menu")
    if(user ==='all_license'){
      this.menu = MENU_ITEMS4;
    }else if(user ==='cybersecurity'){
      this.menu = MENU_ITEMS3;
    }else if(user == 'network'){
      this.menu = MENU_ITEMS2;
    }else if(user == 'fatpipe'){
      this.menu = MENU_ITEMS1
    }

    // Filter the menu based on permissions
   // this.menu = this.filterMenu(MENU_ITEMS, allowedMenu);

    this.router.events.subscribe(s => {
      if (s instanceof NavigationEnd) {
        const tree = this.router.parseUrl(this.router.url);
        if (tree.fragment) {
          const element = document.querySelector("#" + tree.fragment);
          if (element) { element.scrollIntoView(true); }
        }
      }
    });

    
  /*  this.router.events.subscribe(s => {
      if (s instanceof NavigationEnd) {
        const tree = this.router.parseUrl(this.router.url);
        if (tree.fragment) {
          const element = document.querySelector("#" + tree.fragment);
          if (element) { element.scrollIntoView(); }
        }
      }
    });
*/
  /*  this.route.fragment.subscribe(fragment => {      
      if (fragment) {
        document.querySelector('#' + fragment).scrollIntoView();
      }
    });*/

  }

}
