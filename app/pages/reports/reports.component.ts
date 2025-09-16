import { Component, OnInit } from '@angular/core';
import { NbToastrService /*NbDateService*/ } from '@nebular/theme';
import { ReportsService } from './reports.service';
import { DeviceInfo } from '../devices/deviceInfo';
import { Observable } from 'rxjs';
import { AnalyticsService } from '../analytics/analytics.service';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from './timePeriods';

@Component({
  selector: 'reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {
  devices: Observable<DeviceInfo[]>;
  timeIntervals = timePeriods;
  selectedChartDevice: string;
  selectedChartInterval = this.timeIntervals[0].value;

  periods = [
    { name: "15 Seconds", value: "15 seconds" , time_period: "1"},
    { name: "1 Minute", value: "1 minutes" , time_period: "2"},
    { name: "5 Minutes", value: "5 minutes" , time_period: "3"},
    { name: "10 Minutes", value: "10 minutes" , time_period: "4"},
    { name: "1 Hour", value: "1 hours" , time_period: "5"},
    { name: "2 Hours", value: "2 hours" , time_period: "6"},
    { name: "1 Day", value: "1 days" , time_period: "7"},
    { name: "2 Days", value: "2 days" , time_period: "8"},
  ];
  selectedChartPeriod = this.periods[0].value;

  options = [
    { name: "Average", value: "avg" },
    { name: "Max", value: "max" },
    { name: "Min", value: "min" },
  ];
  selectedChartOption = this.options[0].value;

  // minDate: Date;
  // maxDate: Date;

  constructor(private reportsService: ReportsService, private toastrService: NbToastrService ,private analyticsService :AnalyticsService/*, private dateService: NbDateService<Date>*/) {
    //this.minDate = this.dateService.addMonth(this.dateService.today(), -1);
    //this.maxDate = this.dateService.today();
  }

  ngOnInit() {
    this.getTimePeriod()
     this.devices = this.reportsService.getAllDevices();
     this.devices.subscribe((deviceList) => {
    if (deviceList && deviceList.length > 0) {
      this.selectedChartDevice = deviceList[0].device_id;
      this.updateSelectedChartDevice(this.selectedChartDevice);
      console.log("Selected Device1: ", this.selectedChartDevice);
    }
  });


    //this.updateSelectedChartDevice(this.selectedChartDevice);
    this.updateSelectedChartInterval(this.selectedChartInterval);
    this.updateSelectedChartOption(this.selectedChartOption);
  }

  updateSelectedChartDevice(data) {
    console.log("Selected Device2: ", data);
    this.reportsService.currentDevice.next(data);
  }

//   loadInitialReportData() {
//   const device = this.reportsService.currentDevice.value;
//   if (device) {
//     this.reportsService.getWanDataRateStats().subscribe(data => {
//       console.log("WAN Data Rate Stats: ", data);
//     });
//   } else {
//     console.warn("Device not set yet");
//   }
// }


  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedChartInterval = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedChartInterval = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedChartInterval = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedChartInterval = this.timeIntervals[0].value;
       }
      }
    })
   }

  updateSelectedChartInterval(data) {
    this.reportsService.interval.next(data);
    let interval_data = timePeriods.filter(element => {
  		if(element.value == data){
  			return element.value
  		}
	});
    let period_value = this.periods.filter(element => {
  		if(element.time_period == interval_data[0].time_period){
  			return element.time_period
  		}
	});
	this.selectedChartPeriod = period_value[0].value;
    this.reportsService.period.next(period_value[0].value);
  }

  updateSelectedChartOption(data) {
    this.reportsService.option.next(data);
  }
}
