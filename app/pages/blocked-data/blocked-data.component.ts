import { Component, OnInit, OnDestroy } from '@angular/core';
import { NbThemeService } from '@nebular/theme';
import { LocalDataSource } from 'ng2-smart-table';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../analytics/deviceTimePeriods';
import { AnalyticsService } from '../analytics/analytics.service';
import { DatePipe } from '@angular/common';
import { LocalS } from 'app/auth/utils/Locstorage';
import { BlockedData } from './blocked-data';
import { NbToastrService } from '@nebular/theme';

@Component({
  selector: 'blocked-data',
  templateUrl: './blocked-data.component.html',
  styleUrls: ['./blocked-data.component.scss'],
  providers:[LocalS]
})
export class BlockedDataComponent implements OnInit, OnDestroy {
  colorPalette = ['#37A2DA'];
  timeIntervals = timePeriods;
  selectedItem5 = this.timeIntervals[0].value;
  sub: any;
  themeSub: any;
  timeFormat:any
  time:any;
  selectedDevice = ""
  tableData = [];
  source: LocalDataSource;

  settings = {
    columns: {
      user_name: {
        title: 'User Name',
      },
      user_ip: {
        title: 'User IP',
      },
    },
 mode:'external',
    actions: {
      
        add:false,
        delete:true,
        edit:false,
        position:'right'
      },
      add :{
        addButtonContent: '<i class="nb-plus"></i>',
      },
    edit: {
      editButtonContent: '<i class="nb-edit"></i>',
      saveButtonContent: '<i class="nb-checkmark-circle"></i>',
      cancelButtonContent: '<i class="nb-close"></i>',
      confirmSave: true,
      tooltip: 'Unblock',
    },
    delete: {
      deleteButtonContent: '<i class="nb-checkmark-circle"></i>',
      tooltip: 'Unblock',
      //confirmDelete :true
    },
  
    pager: {
      perPage: 25,
    },
    noDataMessage: ""
  };

  isDark = false;
  loading5 = false;

  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  constructor(private analyticsService: AnalyticsService,private local:LocalS,  private themeService: NbThemeService, public datepipe: DatePipe,public toastrService: NbToastrService) {
    this.source = new LocalDataSource();
  }

  ngOnInit() {
    this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime()
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getTable();
      }
    });

    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.timeFormat = value;
        this.reloadCurrentPage();
      }
    })

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.loadingOpts.textColor = '#fff';
        this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';
        this.isDark = true;
      } else {
        this.loadingOpts.textColor = '#000';
        this.loadingOpts.maskColor = 'rgba(255, 255, 255, 0.8)';
        this.isDark = false;
      }
    });
  }

  reloadCurrentPage(){
    window.location.reload()
  }

  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedItem5 = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem5 = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem5 = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem5 = this.timeIntervals[0].value;
       }
      }
    })
   }
   
  getTable() {
    this.tableData = [];
    this.loading5 = true;

    this.analyticsService.getAllUserBlockedData().subscribe((data: BlockedData[]) => {
        console.log(data,"stats")
      data.forEach(result => {
        var tempTime = this.local.time_format(result.time,this.timeFormat)
        this.tableData.push({
          "time": tempTime,
          "user_name": result.user_name,
          "user_ip": result.user_ip,
        });
      });
      this.source.load(this.tableData);
      this.loading5 = false;
    });
  }
  unblockUser(event){
    console.log(event)
    this.analyticsService.unblockUser(event.data.user_ip).subscribe((data) =>{  
        console.log(data)
        if (data =='UnBlocked') {
            this.toastrService.success("", "User Unblocked Successfully!", { icon: "person-delete-outline", destroyByClick: true, duration: 5000, limit: 3 });
            this.getTable();  
            this.loading5 =false;
          }
        }, err => {
          this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "person-delete-outline", destroyByClick: true, duration: 5000, limit: 3 });
          this.getTable();
    })
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
