import { Component, OnInit, Input} from '@angular/core';
import { ViewCell } from 'ng2-smart-table';
import { ActivatedRoute } from '@angular/router';
@Component({
selector: 'ngx-link-view',
templateUrl:'./link-view.component.html',

})
export class LinkViewComponent implements ViewCell, OnInit {
renderValue: string;

@Input() value: string | number;
@Input() rowData: any;
selectedItem :any
fromDateTime= '';
toDateTime= '';
constructor( private route: ActivatedRoute) {
    
    }
ngOnInit() {
    let timePeriod;
    this.route.queryParams
    .subscribe(params => {
      timePeriod = params.timePeriod;
      this.selectedItem = timePeriod;
      this.fromDateTime=params.fromDateTime;
      this.toDateTime=params.toDateTime;
    }
    ); 
}

}