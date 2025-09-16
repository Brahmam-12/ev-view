import { Component, OnInit, Input} from '@angular/core';
import { ViewCell } from 'ng2-smart-table';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { AnalyticsService } from '../../analytics/analytics.service';
@Component({
selector: 'ngx-link-view',
templateUrl:'./link-view.component.html',

})
export class LinkViewComponent implements ViewCell, OnInit {
renderValue: string;

@Input() value: string ;
@Input() rowData: any;
selectedItem :any
fromDateTime= '';
toDateTime= '';
constructor( private route: ActivatedRoute,private router: Router, private analyticsService: AnalyticsService) {
    
    }
ngOnInit() {
//console.log(this.value,this.rowData)
}
getData(id){
  console.log(id)
  this.analyticsService.currentDevice.next(id);
  this.router.navigate(["/pages/analytics"]);
}
}