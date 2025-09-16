import { Component, Input, Output, OnInit, AfterViewInit, EventEmitter, ViewContainerRef, ComponentFactoryResolver, Type } from '@angular/core';
import { LocalDataSource, ViewCell } from "ng2-smart-table";
import { NbToastrService } from '@nebular/theme';
import { ReportsConfigService } from './reports-config.service';
import { ReportsConfig } from './reportsConfig';
import { ReportsEmails } from './reportsEmails';
import { saveAs } from 'file-saver';
import { LocalS } from 'app/auth/utils/Locstorage';
import { AnalyticsService } from '../analytics/analytics.service';


// render for daily and weekly report time picker
@Component({
  selector: 'app-dynamic-render',
  template: '',
})
export class DynamicRenderComponent implements OnInit {
  @Input() value: any;
  @Input() rowData: any;
  @Output() schedule_timeChange = new EventEmitter<any>();


  constructor(private viewContainerRef: ViewContainerRef, private cfr: ComponentFactoryResolver) { }

  ngOnInit() {
    this.loadComponent();
  }

  loadComponent() {
    let component: Type<any>;
    if (this.rowData.frequency === 'Daily') {
      component = DayPickerComponent;
    } else if (this.rowData.frequency === 'Weekly') {
      component = WeeklyPickerComponent;
    } else if (this.rowData.frequency === 'Monthly') {
      component = MonthlyPickerComponent;
    }
    const factory = this.cfr.resolveComponentFactory(component);
    const componentRef = this.viewContainerRef.createComponent(factory);
    componentRef.instance.value = this.value;
    componentRef.instance.rowData = this.rowData;
    componentRef.instance.schedule_timeChange.subscribe((event: any) => {
      this.schedule_timeChange.emit(event);
    });
  }

}

// daily report time picker
@Component({
  selector: 'day-picker',
  template: `
    <div>
         <nb-select [(ngModel)]="schedule_time" size="medium" style="width: 100%; " (ngModelChange)="onChange($event)" placeholder="Select time">
        <nb-option *ngFor="let hour of hours" [value]="hour.value">{{ hour.name }}
        </nb-option>
      </nb-select>
    </div>
  `,
})
export class DayPickerComponent implements OnInit {
  @Input() schedule_time: any;
  @Input() value: any;
  @Input() rowData: any;

  @Output() modify: EventEmitter<any> = new EventEmitter();
  @Output() schedule_timeChange = new EventEmitter<any>();
  
  hours = [
    { "name": "12 AM", "value": "00:00:00" },
    { "name": "1 AM", "value": "01:00:00" },
    { "name": "2 AM", "value": "02:00:00" },
    { "name": "3 AM", "value": "03:00:00" },
    { "name": "4 AM", "value": "04:00:00" },
    { "name": "5 AM", "value": "05:00:00" },
    { "name": "6 AM", "value": "06:00:00" },
    { "name": "7 AM", "value": "07:00:00" },
    { "name": "8 AM", "value": "08:00:00" },
    { "name": "9 AM", "value": "09:00:00" },
    { "name": "10 AM", "value": "10:00:00" },
    { "name": "11 AM", "value": "11:00:00" },
    { "name": "12 PM", "value": "12:00:00" },
    { "name": "1 PM", "value": "13:00:00" },
    { "name": "2 PM", "value": "14:00:00" },
    { "name": "3 PM", "value": "15:00:00" },
    { "name": "4 PM", "value": "16:00:00" },
    { "name": "5 PM", "value": "17:00:00" },
    { "name": "6 PM", "value": "18:00:00" },
    { "name": "7 PM", "value": "19:00:00" },
    { "name": "8 PM", "value": "20:00:00" },
    { "name": "9 PM", "value": "21:00:00" },
    { "name": "10 PM", "value": "22:00:00" },
    { "name": "11 PM", "value": "23:00:00" },
  ];
  
  
  ngOnInit() {
    const [hours, minutes, seconds] = this.value.split(':').map(Number);
    const utcDate = new Date(Date.UTC(1970, 0, 1, hours, minutes, seconds));
    const localTimeString = utcDate.toLocaleTimeString([], {
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit', 
      hour12: false, 
    });
    const localTime = localTimeString.split(':').map(Number);
    localTime[1] = 0; // Set minutes to 00
    localTime[2] = 0; // Set seconds to 00
     this.schedule_time = `${localTime[0].toString().padStart(2, '0')}:00:00`;
  }

  onChange(event: any) {
    const localDateTime = this.convertToLocalDateTime(event);
    let date: Date;
    if (localDateTime instanceof Date) {
      date = localDateTime;
    } else if (typeof localDateTime === 'string') {
      const [hours, minutes, seconds] = localDateTime.split(':').map(Number);
      date = new Date();
      date.setHours(hours, minutes, seconds);
    } else {
      console.error("Invalid event type:", event);
      return;
    }
    const time = this.formatTime(date);
    this.rowData.schedule_time = time;
    this.modify.emit(this.rowData);
    this.schedule_timeChange.emit(time);
  }
  
  private convertToLocalDateTime(time: string): Date | string {
    const [hours, minutes, seconds] = time.split(':').map(Number);
    const localDate = new Date();
    //console.log('localDate:', localDate);
    localDate.setHours(hours);
    localDate.setMinutes(minutes);
    localDate.setSeconds(seconds);
    localDate.setMilliseconds(0);
    return localDate;
  }
  
  formatTime(date: Date): string {
    const hours = date.getUTCHours().toString().padStart(2, '0');
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    const seconds = date.getUTCSeconds().toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }
  
  
}



// WeeklyPickerComponent for selecting days and times

@Component({
  selector: 'Weekly-picker',
  template: `
    <div>
       <nb-select [(ngModel)]="schedule_date" size="medium" style="width: 100%; " placeholder="Select Day">
        <nb-option *ngFor="let day of days" [value]="day.value">{{ day.name }}
        </nb-option>
      </nb-select>
    <nb-select [(ngModel)]="selectedTime" size="medium" style="width: 100%; " (ngModelChange)="onChange($event)" placeholder="Select time">
        <nb-option *ngFor="let hour of hours" [value]="hour.value">{{ hour.name }}
        </nb-option>
      </nb-select>
      
    </div>
  `
})
export class WeeklyPickerComponent implements OnInit {

  @Input() schedule_date: any;
  @Input() schedule_time: any;
  @Input() rowData: any;
  @Input() value: any;
  @Output() schedule_timeChange = new EventEmitter<any>();
  @Output() modify = new EventEmitter<any>();

  days = [
    { "name": "Sunday", "value": "sunday" },
    { "name": "Monday", "value": "monday" },
    { "name": "Tuesday", "value": "tuesday" },
    { "name": "Wednesday", "value": "wednesday" },
    { "name": "Thursday", "value": "thursday" },
    { "name": "Friday", "value": "friday" },
    { "name": "Saturday", "value": "saturday" }
  ]
  selectedDay: number | '' = '';
  selectedTime:any;
  
  hours = [
    { "name": "12 AM", "value": "00:00:00" },
    { "name": "1 AM", "value": "01:00:00" },
    { "name": "2 AM", "value": "02:00:00" },
    { "name": "3 AM", "value": "03:00:00" },
    { "name": "4 AM", "value": "04:00:00" },
    { "name": "5 AM", "value": "05:00:00" },
    { "name": "6 AM", "value": "06:00:00" },
    { "name": "7 AM", "value": "07:00:00" },
    { "name": "8 AM", "value": "08:00:00" },
    { "name": "9 AM", "value": "09:00:00" },
    { "name": "10 AM", "value": "10:00:00" },
    { "name": "11 AM", "value": "11:00:00" },
    { "name": "12 PM", "value": "12:00:00" },
    { "name": "1 PM", "value": "13:00:00" },
    { "name": "2 PM", "value": "14:00:00" },
    { "name": "3 PM", "value": "15:00:00" },
    { "name": "4 PM", "value": "16:00:00" },
    { "name": "5 PM", "value": "17:00:00" },
    { "name": "6 PM", "value": "18:00:00" },
    { "name": "7 PM", "value": "19:00:00" },
    { "name": "8 PM", "value": "20:00:00" },
    { "name": "9 PM", "value": "21:00:00" },
    { "name": "10 PM", "value": "22:00:00" },
    { "name": "11 PM", "value": "23:00:00" },
  ];

  ngOnInit() {
    const [day, time] = this.value.split(' ');
    this.schedule_date = day;
    const [hours, minutes, seconds] = time.split(':').map(Number);
    const utcDate = new Date(Date.UTC(1970, 0, 1, hours, minutes, seconds));
    const localTimeString = utcDate.toLocaleTimeString([], {
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit', 
      hour12: false, 
    });
    const localTime = localTimeString.split(':').map(Number);
    localTime[1] = 0; // Set minutes to 00
    localTime[2] = 0; // Set seconds to 00
     this.selectedTime = `${localTime[0].toString().padStart(2, '0')}:00:00`;
    
  }
  

  onChange(event: any) {
    const dayName = this.schedule_date;
    const localDateTime = this.convertToLocalDateTime(event);
    let date: Date;
    if (localDateTime instanceof Date) {
      date = localDateTime;
    } else if (typeof localDateTime === 'string') {
      const [hours, minutes, seconds] = localDateTime.split(':').map(Number);
      date = new Date();
      date.setHours(hours, minutes, seconds);
    } else {
      console.error("Invalid event type:", event);
      return;
    }
    const time = this.formatTime(date);
    const ScheduleTime = `${dayName} ${time}`;
    this.rowData.schedule_time = ScheduleTime;
    this.modify.emit(this.rowData);
    this.schedule_timeChange.emit(ScheduleTime);
  }
  
  private convertToLocalDateTime(time: string): Date | string {
    const [hours, minutes, seconds] = time.split(':').map(Number);
    const localDate = new Date();
    localDate.setHours(hours);
    localDate.setMinutes(minutes);
    localDate.setSeconds(seconds);
    localDate.setMilliseconds(0);
    return localDate;
  }
  
  formatTime(date: Date): string {
    const hours = date.getUTCHours().toString().padStart(2, '0');
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    const seconds = date.getUTCSeconds().toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }
  
  
}



// monthly report time picker


@Component({
  selector: 'monthly-picker',
  template: `
    <div>
       <nb-select [(ngModel)]="selectedDate" size="medium" style="width: 100%; " (ngModelChange)="onDateChange($event)" placeholder="Select Day">
        <nb-option *ngFor="let date of dates" [value]="date.value">{{ date.name }}
        </nb-option>
      </nb-select>
       <nb-select [(ngModel)]="selectedTime" size="medium" style="width: 100%; " (ngModelChange)="onTimeChange($event)" placeholder="Select time">
        <nb-option *ngFor="let hour of hours" [value]="hour.value">{{ hour.name }}
        </nb-option>
      </nb-select>
    </div>
  `,
})
export class MonthlyPickerComponent implements OnInit {
  @Input() schedule_date: any;
  @Input() schedule_time: any;
  @Input() value: any;
  @Input() rowData: any;
  @Output() schedule_timeChange = new EventEmitter<any>();
  @Output() modify = new EventEmitter<any>();
  selectedDate: any;
  selectedTime:any;

dates=[
  { "name": "1", "value": "1" },
  { "name": "2", "value": "2" },
  { "name": "3", "value": "3" },
  { "name": "4", "value": "4" },
  { "name": "5", "value": "5" },
  { "name": "6", "value": "6" },
  { "name": "7", "value": "7" },
  { "name": "8", "value": "8" },
  { "name": "9", "value": "9" },
  { "name": "10", "value": "10" },
  { "name": "11", "value": "11" },
  { "name": "12", "value": "12" },
  { "name": "13", "value": "13" },
  { "name": "14", "value": "14" },
  { "name": "15", "value": "15" },
  { "name": "16", "value": "16" },
  { "name": "17", "value": "17" },
  { "name": "18", "value": "18" },
  { "name": "19", "value": "19" },
  { "name": "20", "value": "20" },
  { "name": "21", "value": "21" },
  { "name": "22", "value": "22" },
  { "name": "23", "value": "23" },
  { "name": "24", "value": "24" },
  { "name": "25", "value": "25" },
  { "name": "26", "value": "26" },
  { "name": "27", "value": "27" },
  { "name": "28", "value": "28" },
  // { "name": "29", "value": "29" },
  // { "name": "30", "value": "30" },
  // { "name": "31", "value": "31" }
]
  hours = [
    { "name": "12 AM", "value": "00:00:00" },
    { "name": "1 AM", "value": "01:00:00" },
    { "name": "2 AM", "value": "02:00:00" },
    { "name": "3 AM", "value": "03:00:00" },
    { "name": "4 AM", "value": "04:00:00" },
    { "name": "5 AM", "value": "05:00:00" },
    { "name": "6 AM", "value": "06:00:00" },
    { "name": "7 AM", "value": "07:00:00" },
    { "name": "8 AM", "value": "08:00:00" },
    { "name": "9 AM", "value": "09:00:00" },
    { "name": "10 AM", "value": "10:00:00" },
    { "name": "11 AM", "value": "11:00:00" },
    { "name": "12 PM", "value": "12:00:00" },
    { "name": "1 PM", "value": "13:00:00" },
    { "name": "2 PM", "value": "14:00:00" },
    { "name": "3 PM", "value": "15:00:00" },
    { "name": "4 PM", "value": "16:00:00" },
    { "name": "5 PM", "value": "17:00:00" },
    { "name": "6 PM", "value": "18:00:00" },
    { "name": "7 PM", "value": "19:00:00" },
    { "name": "8 PM", "value": "20:00:00" },
    { "name": "9 PM", "value": "21:00:00" },
    { "name": "10 PM", "value": "22:00:00" },
    { "name": "11 PM", "value": "23:00:00" },
  ];


  ngOnInit() {
    if (this.value) {
      const parts = this.value.split(' ');
      if (parts.length === 2) {
        this.selectedDate = parts[0];
       const time = parts[1];
       const [hours, minutes, seconds] = time.split(':').map(Number);
       const utcDate = new Date(Date.UTC(1970, 0, 1, hours, minutes, seconds));
       const localTimeString = utcDate.toLocaleTimeString([], {
         hour: '2-digit', 
         minute: '2-digit', 
         second: '2-digit', 
         hour12: false, 
       });
       const localTime = localTimeString.split(':').map(Number);
       localTime[1] = 0; // Set minutes to 00
       localTime[2] = 0; // Set seconds to 00
        this.selectedTime = `${localTime[0].toString().padStart(2, '0')}:00:00`;
      } else {
        console.error('Invalid value format. Ensure the value contains both date and time.');
      }
    }
  }





  onDateChange(event: any) {
      this.schedule_date = event;
      this.updateScheduleTime();
  }

  onTimeChange(event: any) {
      const localDateTime = this.convertToLocalDateTime(event);
      let date: Date;
      if (localDateTime instanceof Date) {
        date = localDateTime;
      } else if (typeof localDateTime === 'string') {
        const [hours, minutes, seconds] = localDateTime.split(':').map(Number);
        date = new Date();
        date.setHours(hours, minutes, seconds);
      } else {
        console.error("Invalid event type:", event);
        return;
      }
      this.schedule_time = this.formatTime(date);
      this.updateScheduleTime();
   
  }

  private convertToLocalDateTime(time: string): Date | string {
    const [hours, minutes, seconds] = time.split(':').map(Number);
    const localDate = new Date();
    localDate.setHours(hours);
    localDate.setMinutes(minutes);
    localDate.setSeconds(seconds);
    localDate.setMilliseconds(0);
    return localDate;
  }
  
  formatTime(date: Date): string {
    const hours = date.getUTCHours().toString().padStart(2, '0');
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    const seconds = date.getUTCSeconds().toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }

  updateScheduleTime() {
    if (this.schedule_date && this.schedule_time) {
      const ScheduleTime = `${this.schedule_date} ${this.schedule_time}`;
      this.rowData.schedule_time = ScheduleTime;
      this.modify.emit(this.rowData);
      this.schedule_timeChange.emit(ScheduleTime);
    }
  }


}


// TableCheckboxComponent for rendering the checkbox

@Component({
  template: `<nb-checkbox status="basic" [checked]=renderValue (checkedChange)="toggleRule($event)"></nb-checkbox>`
})

export class TableCheckboxComponent implements ViewCell, OnInit {
  renderValue: boolean;
  @Input() value: number;
  @Input() rowData: any;

  @Output() modify: EventEmitter<any> = new EventEmitter();
  constructor(private toastrService: NbToastrService) { 

  }

  ngOnInit() {
    if (this.value == 1) {
      this.renderValue = true;
    } else {
      this.renderValue = false;
    }
  }

  toggleRule(event: boolean) {
    if (event) {
      this.rowData.enabled = 1;
      // this.value = 1;
    } else {
      this.rowData.enabled = 0;
      // this.value = 0;
    }
    this.renderValue = event;
    if(this.rowData.schedule_time.length > 0){
      this.modify.emit(this.rowData);
    }else{  
      this.toastrService.warning(`Schedule time is required for report`, "warning", {
        icon: "plus-outline",
        destroyByClick: true,
        duration: 5000,
        limit: 3
      });
    }
  }
}

@Component({
  template: `<a href="javascript:void(0)" (click)="onClick($event)"><img title="Download" [src]=renderValue onerror='this.style.display = "none"'></a>`
})

export class TableDownloadComponent implements ViewCell, OnInit {
  renderValue: string;
  @Input() value: string;
  @Input() rowData: any;

  @Output() save: EventEmitter<any> = new EventEmitter();

  ngOnInit() {
    this.renderValue = this.value;
  }

  onClick(event) {
    this.save.emit(this.rowData);
  }
}


@Component({
  selector: 'reports-config',
  templateUrl: './reports-config.component.html',
  styleUrls: ['./reports-config.component.scss'],
  providers: [LocalS]
})
export class ReportsConfigComponent implements AfterViewInit {
  source: LocalDataSource;
  oldEmailsList = "";
  emailsList = "";
  emailInvalid = false;
  loading = false;
  timeFormat: any
  time: any;
  loadingEmail = false;
  downloadIcon = "assets/images/download-outline.svg";

  config = [];
  defaultConfig = [
    {
      enabled: 0,
      name: "Application",
      status: "N/A",
      frequency: "Daily",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "Application",
      status: "N/A",
      frequency: "Weekly",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "Application",
      status: "N/A",
      frequency: "Monthly",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "MPSec",
      status: "N/A",
      frequency: "Daily",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "MPSec",
      status: "N/A",
      frequency: "Weekly",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "MPSec",
      status: "N/A",
      frequency: "Monthly",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "MPSec QoS",
      status: "N/A",
      frequency: "Daily",
      size: "-",
      expires: "-",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "MPSec Qos",
      status: "N/A",
      frequency: "Weekly",
      size: "-",
      expires: "-",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "MPSec Qos",
      status: "N/A",
      frequency: "Monthly",
      size: "-",
      expires: "-",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "Overview",
      status: "N/A",
      frequency: "Daily",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "Overview",
      status: "N/A",
      frequency: "Weekly",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "Overview",
      status: "N/A",
      frequency: "Monthly",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "QoS",
      status: "N/A",
      frequency: "Daily",
      size: "-",
      expires: "-",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "QoS",
      status: "N/A",
      frequency: "Weekly",
      size: "-",
      expires: "-",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "QoS",
      status: "N/A",
      frequency: "Monthly",
      size: "-",
      expires: "-",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "System",
      status: "N/A",
      frequency: "Daily",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "System",
      status: "N/A",
      frequency: "Weekly",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "System",
      status: "N/A",
      frequency: "Monthly",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "WAN",
      status: "N/A",
      frequency: "Daily",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "WAN",
      status: "N/A",
      frequency: "Weekly",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    },
    {
      enabled: 0,
      name: "WAN",
      status: "N/A",
      frequency: "Monthly",
      size: "-",
      expires: "-",
      download: "",
      schedule_time: "",
    }
  ];

  settings = {
    columns: {
      enabled: {
        title: 'Enabled',
        type: 'custom',
        renderComponent: TableCheckboxComponent,
        onComponentInitFunction: (instance: any) => {
          instance.modify.subscribe(row => {
            this.saveConfig();
          })
        }
      },
      schedule_time: {
        title: 'Schedule Time',
        type: 'custom',
        renderComponent: DynamicRenderComponent,
        onComponentInitFunction: (instance: any) => {
          instance.schedule_timeChange.subscribe((event: any) => {
            this.onScheduleTimeChange(event, instance.rowData);

          });

        }, width: '14%'
      },
      name: {
        title: 'Report',
        sortDirection: 'asc'
      },
      frequency: {
        title: 'Frequency'
      },
      status: {
        title: 'Status',
        type: 'html',
        valuePrepareFunction: (value) => {
          if (value == 'Available')
            return '<span class="success">AVAILABLE</span>';
          else if (value == 'Unavailable')
            return '<span class="danger">UNAVAILABLE</span>';
          else
            return value;
        }
      },
      size: {
        title: 'Size'
      },
      // expires: {
      //   title: 'Expires',
      //   // convert date to local timestamp
      //   // valuePrepareFunction: (value) => {
      //   //   if (value == "-") {
      //   //     return value;
      //   //   } else {
      //   //     return new Date(value).toLocaleString();
      //   //   }
      //   // }
      // },
      download: {
        title: 'Download',
        type: 'custom',
        filter: false,
        valuePrepareFunction: (cell, row) => {
          if (row.status == 'Available') {
            return this.downloadIcon;
          } else {
            return '';
          }
        },
        renderComponent: TableDownloadComponent,
        onComponentInitFunction: (instance: any) => {
          instance.save.subscribe(row => {
            this.downloadReport(row);
          })
        }
      },
    },
    mode: 'external',
    actions: {
      position: 'right',
      add: false,
      edit: false,
      delete: false,
      custom: [
        //  {
        //   name: 'download',
        //   title: '<i class="nb-arrow-thin-down"></i>'
        //   }
        //   {
        //     name: 'email',
        //     title: '<i class="nb-email"></i>'
        //   }
      ]
    },
    edit: {
      editButtonContent: '<i class="nb-arrow-thin-down"></i>',
    },
    delete: {
      deleteButtonContent: '<i class="nb-email"></i>',
    },
    pager: {
      perPage: 9
    }
  };

  constructor(private reportsConfigService: ReportsConfigService, private toastrService: NbToastrService, private local: LocalS, private analyticsService: AnalyticsService) {
    this.source = new LocalDataSource();
  }

  ngAfterViewInit() {
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value: string) => {
      if (value != null) {
        this.timeFormat = LocalS.getCurrentTime();
        this.reloadCurrentPage()
      }
    })
    this.getConfig();
    this.getEmail();
  }

  reloadCurrentPage() {
    window.location.reload()
  }
  getConfig() {
    this.loading = true;
    this.config = [];
    this.reportsConfigService.getReportsConfig().subscribe((serverConfig: ReportsConfig[]) => {
      //if serverConfig isn't an empty list
      // console.log(serverConfig);
      if (serverConfig.length > 0 && serverConfig[0].config != null) {
        let obj = Object.entries(serverConfig[0].config);
        obj.forEach(([ruleType, value]) => {
          let rules = Object.entries(value);
          rules.forEach(([ruleFrequency, rule]) => {
            this.config.push(rule);
          });
        });
        const newReports = this.defaultConfig.filter(({ name: repname1 }) => !this.config.some(({ name: repname2 }) => repname2 === repname1));
        newReports.forEach((rule) => {
          this.config.push(rule);
        })
      } else {
        // apply default config if server returns empty or null config
        this.config = this.defaultConfig;
      }

      this.source.load(this.config);
      this.loading = false;
    });
  }



  onScheduleTimeChange(event: any, rowData: any) {
    rowData.schedule_time = event;
    const index = this.config.findIndex(rule => rule.name === rowData.name && rule.frequency === rowData.frequency);
    if (index !== -1) {
      this.config[index].schedule_time = event; // Update the config with the selected schedule_time
      this.saveConfig();
    }

  }

  saveConfig() {
    // need to disable User role edits
    // for every rule in config, take the report type and frequency to map out the payload to the server
    let sendConfig = {};
    this.config.forEach(rule => {
      let freq = rule.frequency.toLowerCase();
      sendConfig[rule.name.toLowerCase().replace(/\s/g, "")] = sendConfig[rule.name.toLowerCase().replace(/\s/g, "")] || {};
      sendConfig[rule.name.toLowerCase().replace(/\s/g, "")][freq] = rule;
    });

    this.loading = true;
    this.reportsConfigService.saveReportsConfig(sendConfig).subscribe(resp => {
      if (resp.status == 200 || resp.status == 201) {
        this.toastrService.success("", "Reports Configuration Saved", { icon: "clipboard-outline", destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
      }
    }, err => {
      this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "clipboard-outline", destroyByClick: true, duration: 5000, limit: 3 });
      this.loading = false;
    });
  }

  getEmail() {
    this.loadingEmail = true;
    this.emailsList = "";
    this.reportsConfigService.getReportsEmail().subscribe((reportsEmails: ReportsEmails[]) => {
      if (reportsEmails.length > 0) {
        this.emailsList = reportsEmails[0].emails.replace(/\s/g, ""); //replace whitespaces in the string
      }
      this.loadingEmail = false;
    });
  }

  saveEmail() {
    // need to disable User role edits

    if (this.emailsList == this.oldEmailsList) {
      return; // no need to send request to update if it's the same
    }
    this.loadingEmail = true;
    this.emailInvalid = false;

    if (this.emailsList) {
      let tempList = this.emailsList.split(",");
      let emailPattern = new RegExp(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
      tempList.forEach(email => {
        if (emailPattern.test(email) == false) {
          this.emailInvalid = true;
        }
      });

      if (this.emailInvalid) {
        this.toastrService.danger("One or more emails entered are invalid", "Recipient Emails Error", { icon: 'email-outline', destroyByClick: true, duration: 5000, limit: 3 });
        this.oldEmailsList = this.emailsList;
        this.loadingEmail = false;
        return;
      }
    }

    this.oldEmailsList = this.emailsList;
    this.reportsConfigService.saveReportsEmail(this.emailsList).subscribe(resp => { // send PUT request with emailList
      if (resp.status == 200 || resp.status == 201) {
        this.toastrService.success("", "Reports Email Saved", { icon: "email-outline", destroyByClick: true, duration: 5000, limit: 3 });
        this.loadingEmail = false;
      }
    }, err => {
      this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "email-outline", destroyByClick: true, duration: 5000, limit: 3 });
      this.loadingEmail = false;
    });
  }

  downloadReport(event) {
    let report = event.name.toLowerCase() + "_report_" + event.frequency.toLowerCase();
    if (event.status == "Available") {
      this.reportsConfigService.downloadReport(report).subscribe(resp => {
        if (resp.status == 200 || resp.status == 201) {
          saveAs(resp.body, report + ".html");
        }
      });
    } else {
      this.toastrService.danger("", "Report Not Avaliable", { icon: "email-outline", destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  emailReport() {
    // console.log("Email Report");
  }
}
