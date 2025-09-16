import { Component, Input, Output, OnInit, AfterViewInit, EventEmitter } from '@angular/core';
import { LocalDataSource,ViewCell,DefaultEditor  } from "ng2-smart-table";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { Role } from "../../auth/models";
import { LocalS } from '../../auth/utils/Locstorage';
import { AlertsService } from '../alerts/alerts.service';
import { DeviceInfo } from '../devices/deviceInfo';
import { LiveMonitoringService } from '../live-monitoring/live-monitoring.service';
import { AgentData } from '../ev3-dashboard/agentData';
import { Observable } from 'rxjs';
import { ReportsService } from '../reports/reports.service';
import { NbToastrService } from '@nebular/theme';
import { AlertData1 } from './alertData';
import { AlertData } from '../siem-alert-config/alertData';
import { ActivatedRoute } from '@angular/router';






@Component({
  selector: 'app-link-view',
  template:  `
  <ng-container *ngIf="value === 'No Data'; else linkTemplate">
    <span>No Data</span>
  </ng-container>
  <ng-template #linkTemplate>
    <a style="cursor: pointer;" *ngIf="rowData.name === 'TopOutboundApplication' || rowData.name1 === 'AgentAlerts' || rowData.name === 'Agents'">
      {{ value }}
    </a>
  </ng-template>
`,
})
export class LinkViewComponent {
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





@Component({
  selector: 'siem-agent-alerts-config',
  templateUrl: './siem-agent-alerts-config.component.html',
  styleUrls: ['./siem-agent-alerts-config.component.scss']
})
export class SiemAgentAlertsConfigComponent implements OnInit {
  devices: Observable<DeviceInfo[]>;
  @Input() public alertdata1: AlertData1;
  selectedChartDevice: string;
  source: LocalDataSource;
  source1: LocalDataSource;
  loading = false;
  customers = [];
  group:any;
  data1=[]
  agentsGroups= []
  alertData=[]
  groupBased = false;
  agentBased = false;
  okCodes = [200, 201, 202];
  // devices = [];
  selectedDevice: any;
  selectedCustomer = null;
  selectedDeviceName:any;
  selectedCustomerID = '';
  settings = {
    columns: {
      group: {
        title: 'Group',
        width:'15%',
        //type: 'custom',
        renderComponent: LinkViewComponent,
        editable :false
      },
      NIST: {
        title: 'NIST',
        filter: false,
        width:'2%',
        editable:true
      },
      HIPAA:{
        title:'HIPAA',
        filter: false,
         width:'2%',
         editable:true
      },
      GDPR:{
        title:'GDPR',
        filter: false,
         width:'2%',
         editable:true
      },
      PCI: {
        title: 'PCI',
        filter: false,
         width:'2%',
         editable:true
      },
      TSC: {
        title: 'TSC',
        filter: false,
         width:'2%',
         editable:true
      },
      GPG: {
        title: 'GPG',
        filter: false,
         width:'2%'
      },
      period: {
        title: 'Time Period',
        type: 'html',
        filter:false,
        editor: {
        type: 'list',
        config: { 
        list: [ 
        { value: '5 minutes', title: '5 Minutes' },
        { value: '15 minutes', title: '15 Minutes' },
        { value: '30 minutes', title: '30 Minutes' },
        { value: '1 hour', title: '1 Hour' },
        { value: '6 hours', title: '6 Hours' },
        { value: '12 hours', title: '12 Hours' },
        { value: '24 hours', title: '1 Day' }
        ]
        }
        }
        },
        
      sms_enabled: {
        title: 'SMS',
        type: 'html', // Define the column type as HTML
  editor: {
    type: 'checkbox', // Specify the editor type as checkbox
    config: {
      true: 'Yes',
      false: 'No',
    },
  },
    filter: false,
    sort: false,
    editable: true,
    valuePrepareFunction: (cell, row) => {
      return cell ? 'Yes' : 'No'; // Display "Yes" for true, "No" for false
    },
      },
      sms:{
        title: 'Phone',
        filter: false,
         width:'10%'
      },
      email_enabled: {
        title: 'Email',
        type: 'html', // Define the column type as HTML
  editor: {
    type: 'checkbox', // Specify the editor type as checkbox
    config: {
      true: 'Yes',
      false: 'No',
    },
        },
        filter: false,
        sort: false,
        editable: true,
        valuePrepareFunction: (cell, row) => {
          return cell ? 'Yes' : 'No'; // Display "Yes" for true, "No" for false
        },
      },
      email:{
        title: 'Email ID',
        filter: false,
         width:'15%'
      },
      report:{
      title: 'Report',
      type: 'html',
      filter:false,
      editor: {
      type: 'list',
      config: {
      list: [
      { value: '1 day', title: '1 Day' },
      { value: '1 week', title: '1 Week' },
      { value: '1 month', title: '1 Month' },
      { value: '3 months', title: '3 Months' },
      { value: '6 months', title: '6 Months' }
      ]
      }
      }
    }
    },
    actions: {
      
      add:false,
      delete:true,
      edit:true,
      position:'right'
    },
  edit: {
    editButtonContent: '<i class="nb-edit"></i>',
    saveButtonContent: '<i class="nb-checkmark-circle"></i>',
    cancelButtonContent: '<i class="nb-close"></i>',
    confirmSave: true
  },
  delete: {
    deleteButtonContent: '<i class="nb-trash"></i>',
    confirmDelete :true
  },
 
    pager: {
      display: true,
      perPage: 20,
    },
    mode:'inline',
    noDataMessage: "No data available",
  
  };
  settings1 = {
    // selectMode: 'multi', 
    columns: {
      agent_name: {
        title: 'End User',
        width:'5%'
      },
      agent_ip: {
        title: 'IP',
        width:'5%'
      },
      NIST: {
        title: 'NIST',
        filter: false,
        width:'2%',
        editable:true
      },
      HIPAA:{
        title:'HIPAA',
        filter: false,
         width:'2%',
         editable:true
      },
      GDPR:{
        title:'GDPR',
        filter: false,
         width:'2%',
         editable:true
      },
      PCI: {
        title: 'PCI',
        filter: false,
         width:'2%',
         editable:true
      },
      TSC: {
        title: 'TSC',
        filter: false,
         width:'2%',
         editable:true
      },
      GPG: {
        title: 'GPG',
        filter: false,
         width:'2%'
      },
      period: {
        title: 'Time Period',
        type: 'html',
        editable: false,
        editor: {
       // type: 'list',
        config: {
        list: [
        { value: '5 minutes', title: '5 Minutes', disabled: true  },
        { value: '15 minutes', title: '15 Minutes', disabled: true  },
        { value: '30 minutes', title: '30 Minutes', disabled: true  },
        { value: '1 hour', title: '1 Hour', disabled: true  },
        { value: '6 hours', title: '6 Hours' , disabled: true },
        { value: '12 hours', title: '12 Hours' , disabled: true },
        { value: '24 hours', title: '1 Day', disabled: true  }
        ]
        }
        }
        },
        
      sms_enabled: {
        title: 'SMS',
        type: 'html', // Define the column type as HTML
  editor: {
    type: 'checkbox', // Specify the editor type as checkbox
    config: {
      true: 'Yes',
      false: 'No',
    },
  },
    filter: false,
    sort: false,
    editable: true,
    valuePrepareFunction: (cell, row) => {
      return cell ? 'Yes' : 'No'; // Display "Yes" for true, "No" for false
    },
      },

      siem_agent_phone:{
        title: 'Phone',
        filter: false,
         width:'10%'
      },
      email_enabled: {
        title: 'Email',
        type: 'html', // Define the column type as HTML
  editor: {
    type: 'checkbox', // Specify the editor type as checkbox
    config: {
      true: 'Yes',
      false: 'No',
    },
        },
        filter: false,
        sort: false,
        editable: true,
        valuePrepareFunction: (cell, row) => {
          return cell ? 'Yes' : 'No'; // Display "Yes" for true, "No" for false
        },
      },
      siem_agent_email:{
        title: 'Email',
        filter: false,
         width:'15%'
      },
      report:{
      title: 'Report',
      type: 'html',
      editor: {
      type: 'list',  
      config: {
      list: [
      { value: '1 day', title: '1 Day' },
      { value: '1 week', title: '1 Week' },
      { value: '1 month', title: '1 Month' },
      { value: '3 months', title: '3 Months' },
      { value: '6 months', title: '6 Months' }
      ]
      }
      }
    }
    },
    actions: {
      
      add:false,
      delete:false,
      edit:true,
      position:'right'
    },
  edit: {
    editButtonContent: '<i class="nb-edit"></i>',
    saveButtonContent: '<i class="nb-checkmark-circle"></i>',
    cancelButtonContent: '<i class="nb-close"></i>',
    confirmSave: true
  },
 
    pager: {
      display: true,
      perPage: 20,
    },
    mode:'inline',
    noDataMessage: "",
  
  };


  constructor(private alertService: AlertsService,private reportsService: ReportsService, private liveMonitorService:LiveMonitoringService, private toastrService: NbToastrService) {
    this.source = new LocalDataSource();
    this.source1 = new LocalDataSource();
  }

  ngOnInit(): void {
    this.groupBased = true
    this.devices = this.reportsService.getAllDevices();
    this.devices.subscribe(data => {
      console.log(data, "devices"); // This will log your devices data
      // You can access device_name and other properties here
    });
  }
  updateSelectedChartDevice(data) {
    this.selectedDevice = data
    this.reportsService.currentDevice.next(data);
    console.log(this.selectedDevice,"selected")
    this.getData(this.selectedDevice)
  }

  onUserRowSelect($event){
    console.log($event)
    this.agentBased = true;
    this.groupBased = false;
    this.getAgentBased($event.data.group,this.selectedDevice)
  }






  getData(selectedDevice) {
    this.loading = true;  
    this.agentsGroups = []; 
    let agentAlerts = []; 
    this.liveMonitorService.getAgentsGroupById( selectedDevice).subscribe((agentsData: AgentData[]) => { 
    this.liveMonitorService.getAgentsGroupById1( selectedDevice).subscribe((alertsData: AgentData[]) => {
      console.log(alertsData,"alerts")
   this.alertData = alertsData 
    // Convert alertsData to an object with group as key
    const alertsMap = {};
    alertsData.forEach(alert => { 
    const group = alert.data.group;
    if (!alertsMap[group]) {
    alertsMap[group] = [];
    }
    alertsMap[group].push(alert);
    }); 
    agentsData.forEach(agent => {
     
    const group = agent.siem_agent_group;
    const alerts = alertsMap[group] || []; // Get alerts for current agent's group
   
    const agentObj = {
    name: "Agents",
    alert_id:alerts.length>0 ? alerts[0]._id:'',
    stats_name: 'siem_alerts',
    group: agent.siem_agent_group,
    agent_ip: agent.siem_alert_agent_ip,
    // agent_details:alerts[0].data.agent_details.length > 0 ? alerts[0].data.agent_details : "",
    GPG: alerts.length > 0 ? alerts[0].data.GPG : '5', // Example: Use first alert's GPG
    HIPAA: alerts.length >0 ? alerts[0].data.HIPAA : '5', // Example: Use first alert's HIPAA
    NIST: alerts.length > 0 ? alerts[0].data.NIST : '5', // Example: Use first alert's NIST
    PCI: alerts.length > 0 ? alerts[0].data.PCI : '5', // Example: Use first alert's PCI
    TSC: alerts.length > 0 ? alerts[0].data.TSC : '5', // Example: Use first alert's TSC
    sms_enabled: alerts.length >0 ? alerts[0].data.sms_enabled : '',
    email_enabled: alerts.length >0 ? alerts[0].data.email_enabled : '',
    consecutive_periods : 1,
    email : alerts.length >0 ? alerts[0].data.email : '',
    sms:alerts.length >0 ? alerts[0].data.sms : '',
    period: alerts.length> 0 ? alerts[0].data.period:'5 minutes', // Default value, adjust as needed
    GDPR: alerts.length > 0 ? alerts[0].data.GDPR : '5', // Example: Use first alert's GDPR
    report: '1 day' // Default value, adjust as needed
    };
    this.data1.push(agentObj); // Push constructed object to data1
    });
    this.source.load(this.data1);
    console.log(this.data1,'data1 loaded')
    // Reset loading flag and clear data1 array
    this.loading = false;
    this.data1 = [];
    });
    });
    }
    
    
getAgentBased(group,selectedDevice){
this.group = group
let agentData = []
let temp;
this.liveMonitorService.getAgentsByGroup(selectedDevice,group).subscribe((data:AgentData[])=>{
  if(data[0]){
  temp = data[0].data.agent_details
  let alert_id =data[0]._id

 temp.forEach((result)=>{
    agentData.push({ name1:"Agents",stats_name:'siem_alerts', agent_name: result.siem_agent_name,agent_ip:result.siem_agent_ip, group: group.name, GPG:result.GPG, HIPAA:result.GDPR,NIST:result.NIST,PCI:result.PCI,TSC:result.TSC,sms_enabled:true,email_enabled:true,period:'5 minutes' || result.period,GDPR:result.GDPR,report:"1 day" || result.report,consecutive_periods:1,siem_agent_email:result.siem_agent_email,siem_agent_phone:result.siem_agent_phone,alert_id:alert_id});
  })
  this.source1.load(agentData)
  this.loading = false;
  agentData = []
}else{
  this.source1.load(agentData)
}
});
}


getDeviceNameById(deviceId: string): void {
  this.devices.subscribe(devices => {
    const device = devices.find(device => device.device_id === deviceId);
    return device ? device.device_name : null;
  });
}
  

openEditAgentDetails(event){
      const editedData = event.newData;
      console.log(editedData,"test")
      if(editedData.sms_enabled == 'Yes'){
        editedData.sms_enabled = true
      }else{
        editedData.sms_enabled = false
      }
      if(editedData.email_enabled == 'Yes'){
        editedData.email_enabled = true
      }else{
        editedData.email_enabled = false
      }
      const groupExists = this.alertData.find(alert => alert.data.group === editedData.group)
      editedData.customer_id = this.selectedCustomer;
      editedData.device_id = this.selectedDevice;
       editedData.device_name = this.getDeviceNameById(editedData.device_id)
     var numberRegex = /^\d+$/;
     var numberRegex1 = /^(1[0-6]|[0-9])$/;
// Validate numbers
      if(numberRegex.test(editedData.HIPAA) && numberRegex.test(editedData.NIST)  && numberRegex.test(editedData.GDPR)  && numberRegex.test(editedData.PCI)  && numberRegex.test(editedData.TSC)  && numberRegex.test(editedData.GPG)){
        if(numberRegex1.test(editedData.HIPAA) && numberRegex1.test(editedData.NIST)  && numberRegex1.test(editedData.GDPR)  && numberRegex1.test(editedData.PCI)  && numberRegex1.test(editedData.TSC)  && numberRegex1.test(editedData.GPG)){
          // this.toastrService.success("", "Successfully Updated!", {icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3, });
          // event.confirm.resolve(editedData);
        }else{
          this.toastrService.warning("", "Alert Level must be 0 to 16", {icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3, });
        }
      } else{
        this.toastrService.warning("", "Alert Level must be a Number", {icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3, });
      }
      console.log(editedData)
      if(editedData.alert_id == ''){
      this.alertService.addAlert(editedData).subscribe((result:any) => {
         if (this.okCodes.includes(result.status)) {
          this.toastrService.success("", "Successfully updated!", {icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3, });
          this.loading = false;
        }
      },(err) => {
          this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, {icon: "plus-outline", destroyByClick: true, duration: 5000, limit: 3, });
          this.loading = false;
        }
      );
      event.confirm.resolve();
      this.getData(this.selectedDevice)
      }else{
        console.log(editedData.alert_id,"teswte2423")
        this.alertService.editAgentAlert(editedData,editedData.alert_id).subscribe((result:any) => {
          if (this.okCodes.includes(result.status)) {
           this.toastrService.success("", "Successfully updated!", {icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3, });
           this.loading = false;
         }
       },(err) => {
           this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, {icon: "plus-outline", destroyByClick: true, duration: 5000, limit: 3, });
           this.loading = false;
         }
       );
       event.confirm.resolve(); 
       this.getData(this.selectedDevice)
      }
    
    }

openEditAgentDetails1(event){
  if (event.data.hasOwnProperty('__isNew__')) {
    // This is a new row, you might want to handle this differently.
    return;
  }

  // Disable the time period dropdown when editing is in progress
  this.settings1.columns.period.editor.config.list.forEach(option => {
    option.disabled = event.data.__editing__;
  });

      const editedData = event.newData;
      let alert_id = editedData.alert_id
      delete editedData.alert_id;
      const data = {"customer_id":this.selectedCustomer,"device_id":this.selectedDevice,"data":editedData,group:this.group}
      
     var numberRegex = /^\d+$/;
     var numberRegex1 = /^(1[0-6]|[0-9])$/;
// Validate numbers
      if(numberRegex.test(editedData.HIPAA) && numberRegex.test(editedData.NIST)  && numberRegex.test(editedData.GDPR)  && numberRegex.test(editedData.PCI)  && numberRegex.test(editedData.TSC)  && numberRegex.test(editedData.GPG)){
        if(numberRegex1.test(editedData.HIPAA) && numberRegex1.test(editedData.NIST)  && numberRegex1.test(editedData.GDPR)  && numberRegex1.test(editedData.PCI)  && numberRegex1.test(editedData.TSC)  && numberRegex1.test(editedData.GPG)){
         
        }else{
          this.toastrService.warning("", "Alert Level must be 0 to 16", {icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3, });
        }
      } else{
        this.toastrService.warning("", "Alert Level must be a Number", {icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3, });
      }
      this.alertService.editAgentAlert(data,alert_id).subscribe((result:any) => {
         if (this.okCodes.includes(result.status)) {
          this.toastrService.success("", "Successfully updated!", {icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3, });
          this.loading = false;
        }
      },(err) => {
          this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, {icon: "plus-outline", destroyByClick: true, duration: 5000, limit: 3, });
          this.loading = false;
        }
      );
      event.confirm.resolve(); 
    }

show(){
      this.agentBased = false;
      this.groupBased =true;
     // this.getData(this.selectedCustomer,this.selectedDevice)
    }

openDeleteGroup(event){
  let alert_id = event.data.alert_id
  this.alertService.deleteSiemAlert(alert_id).subscribe((result:any) => {
    if (this.okCodes.includes(result.status)) {
     this.toastrService.success("", "Alert Deleted!", {icon: "edit-outline", destroyByClick: true, duration: 5000, limit: 3, });
     this.loading = false;
     this.getData(this.selectedDevice)
   }
 },(err) => {
     this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, {icon: "plus-outline", destroyByClick: true, duration: 5000, limit: 3, });
     this.loading = false;
   }
 );
 }
}
