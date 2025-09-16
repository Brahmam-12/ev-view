import { Component, Input } from '@angular/core';
import { NbMenuItem } from '@nebular/theme';
import { Router } from '@angular/router';
import { NbMenuService } from '@nebular/theme';
import { NbToastrService } from '@nebular/theme';
import { Subscription } from 'rxjs';
@Component({
  selector: 'ngx-one-column-layout',
  styleUrls: ['./one-column.layout.scss'],
  template: `
    <nb-layout windowMode>
      <nb-layout-header fixed>
        <ngx-header></ngx-header>
      </nb-layout-header>
      <nb-sidebar *ngIf="router.url.includes('/pages/analytics') || router.url.includes('/pages/Compliance-Config') || router.url.includes('/pages/dlp-report')   || router.url.includes('/pages/fileintegrity')  || router.url.includes('/pages/single-page') || router.url.includes('/pages/user-block-config') || router.url.includes('/pages/scan-reports')  || router.url.includes('/pages/ssl-vpn-stats') || router.url.includes('/pages/statistics') ||  router.url.includes('/pages/custom-dashboard') || router.url.includes('/pages/email') || router.url.includes('/pages/custom-statistics')  || router.url.includes('/pages/web-filter') || router.url.includes('/pages/ddos') || router.url.includes('/pages/ips') || router.url.includes('/pages/ids') || router.url.includes('/pages/login-stats') || router.url.includes('/pages/monitoring') || router.url.includes('/pages/map') || router.url.includes('/pages/devices') || router.url.includes('/pages/alerts') || router.url.includes('/pages/users') || router.url.includes('/pages/help') || router.url.includes('/pages/reports') || router.url.includes('/pages/reports-config') || router.url.includes('/pages/global-alerts') || router.url.includes('/pages/sms-config') ||  router.url.includes('/pages/certificate-file')  ||  router.url.includes('/pages/siem-stats-pages') || router.url.includes('/pages/security-analysis') || router.url.includes('/pages/siem-alert-config')  ||  router.url.includes('/pages/ev3-dashboard') || router.url.includes('/pages/agent-details')|| router.url.includes('/pages/siem-agent-alerts-config') || router.url.includes('/pages/user-config') || router.url.includes('/pages/blocked-data') || router.url.includes('/pages/threat-overview-dashboard') || router.url.includes('/pages/agent-based-alert-config') || router.url.includes('/pages/user-web-usage')" class="menu-sidebar" tag="menu-sidebar" state="expanded" responsive>
      <input style="width:100%;border-radius:4px;height:30px;font-size:12px"
nbInput
ullWidth
placeholder="Search menu..."
[(ngModel)]="searchQuery"
(ngModelChange)="filterMenu()"
/>

<nb-menu [items]="filteredMenuItems"></nb-menu>
      </nb-sidebar>

      <nb-layout-column style="padding-top: 1.25rem; padding-left: 1.25rem; padding-right: 1.25rem;">
        <ng-content select="router-outlet"></ng-content>
      </nb-layout-column>

      <nb-layout-footer fixed>
        <ngx-footer></ngx-footer>
      </nb-layout-footer>
    </nb-layout>
  `,
})
export class OneColumnLayoutComponent {

  constructor( public router: Router,
    private toastrService: NbToastrService,
    private menuService: NbMenuService){}

  @Input() menuItems: NbMenuItem[] = [];
   private menuSubscription: Subscription;
   searchQuery: string = '';
  
  originalMenuItems: NbMenuItem[] = [];
  
  filteredMenuItems: NbMenuItem[] = [];
  
  
  ngOnChanges() {
  
  this.originalMenuItems = this.deepCopy(this.menuItems);
  
  this.filteredMenuItems = this.deepCopy(this.menuItems);
  
    // Subscribe to NbMenuService onItemClick
    this.menuSubscription = this.menuService.onItemClick().subscribe((event) => {
      if (event.item.link) {
        this.router.navigate([event.item.link]);
      } else {
        this.toastrService.warning('Upgrade the License', 'Access Restricted', {
          duration: 3000,status: 'black', 
        });
      }
    });
  
  }
  
  
  // Helper method to create a deep copy of menu items
  
  private deepCopy(items: NbMenuItem[]): NbMenuItem[] {
  
  return items.map(item => ({
  
  ...item,
  
  children: item.children ? this.deepCopy(item.children) : undefined
  
  }));
  
  }
  
  
  filterMenu() {
  
  if (!this.searchQuery) {
  
  this.filteredMenuItems = this.deepCopy(this.originalMenuItems);
  
  } else {
  
  this.filteredMenuItems = this.filterMenuItems(this.originalMenuItems, this.searchQuery.toLowerCase());
  
  }
  
  }
  
  
  private filterMenuItems(items: NbMenuItem[], query: string): NbMenuItem[] {
  
  return items
  
  .map(item => {
  
  // Check if current item matches
  
  const matchesTitle = item.title?.toLowerCase().includes(query);
  
  
  // If item has children, filter them recursively
  
  if (item.children && item.children.length > 0) {
  
  const filteredChildren = this.filterMenuItems(item.children, query);
  
  // Include item if either it matches or any of its children match
  
  if (matchesTitle || filteredChildren.length > 0) {
  
  return {
  
  ...item,
  
  children: filteredChildren
  
  };
  
  }
  
  return null;
  
  }
  
  
  // If no children, include item only if it matches
  
  return matchesTitle ? { ...item } : null;
  
  })
  
  .filter(item => item !== null) as NbMenuItem[];
  
  }

}
