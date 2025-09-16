import { Component, Input, Output, OnInit, AfterViewInit, EventEmitter } from '@angular/core';
import { LocalDataSource,ViewCell,DefaultEditor  } from "ng2-smart-table";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { Role } from "../../auth/models";
import { Observable } from 'rxjs';
import { AlertsService } from '../alerts/alerts.service';
import { DeviceInfo } from '../devices/deviceInfo';
import { LiveMonitoringService } from '../live-monitoring/live-monitoring.service';
import { AgentData } from '../ev3-dashboard/agentData';
import { FindValueSubscriber } from 'rxjs/internal/operators/find';
import { NbToastrService } from '@nebular/theme';
import { AlertData } from '../siem-alert-config/alertData';
import { ReportsService } from '../reports/reports.service';

@Component({
  selector: 'agent-based-alert-config',
  templateUrl: './agent-based-alert-config.component.html',
  styleUrls: ['./agent-based-alert-config.component.scss']
})
export class AgentBasedAlertConfigComponent implements OnInit {
  devices: Observable<DeviceInfo[]>;
  source: LocalDataSource;
  selectedChartDevice: string;
  loading = false;
  customers = [];
  agentsGroups=[]
  alertData=[]
  data1=[]
  okCodes = [200, 201, 202];
  //devices = [];
  selectedDevice: any;
  selectedCustomer = null;
  selectedCustomerID = '';
  device_name='';
  settings = {
    // selectMode: 'multi', 
    columns: {
      group:{
        title:'Group',
        width:'5%'
      },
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
         width:'2%',
         editable:true,
      },
      period: {
        title: 'Time Period',
        type: 'html',
        editable: true,
        editor: {
        type: 'list',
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
      email:{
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
  constructor(private alertService: AlertsService,private reportsService: ReportsService,private liveMonitorService:LiveMonitoringService, private toastrService: NbToastrService) {
    this.source = new LocalDataSource();
  }

  ngOnInit(): void {
    this.devices = this.reportsService.getAllDevices();
    this.devices.subscribe(data => {
    
    });
  }
  updateSelectedChartDevice(data) {
    this.selectedDevice = data;
    this.reportsService.currentDevice.next(data);
    this.devices.subscribe(devices => {
        const selectedDeviceObj = devices.find(device => device.device_id === this.selectedDevice);
        if (selectedDeviceObj) {
            this.device_name = selectedDeviceObj.device_name; 
            this.selectedCustomerID= selectedDeviceObj.customer_id;
            this.getData(this.selectedDevice); 
        } else {
            console.log("Device not found");
        }
        
    });
   
}

  



  updateDevice(selectedDevice){
    this.getData(selectedDevice)
  }

  getData( selectedDevice) {
    this.loading = true;  
    this.agentsGroups = []; 
    let agentAlerts = []; 
    this.data1 =[];
    this.liveMonitorService.getAgents( selectedDevice).subscribe((agentsData: AgentData[]) => { 
    this.liveMonitorService.getAgentsAlerts( selectedDevice).subscribe((alertsData: AgentData[]) => {
    const alertsMap = {};
    alertsData.forEach(alert => { 
    const group = alert.data.agent_id;
    if (!alertsMap[group]) {
    alertsMap[group] = [];
    }
    alertsMap[group].push(alert);
    }); 
    agentsData.forEach(agent => {
      const group = agent.siem_agent_id;
      const alerts = alertsMap[group] || [];
      if (alerts.length > 0) {
        const agentObj = {
          alert_id: alerts[0]._id, 
          stats_name: 'agent_siem_alerts',
          group: agent.siem_agent_group,
          agent_ip: agent.siem_agent_ip,
          agent_name: agent.siem_agent_name,
          agent_id: agent.siem_agent_id,
          GPG: alerts[0].data.GPG,
          HIPAA: alerts[0].data.HIPAA,
          NIST: alerts[0].data.NIST,
          PCI: alerts[0].data.PCI,
          TSC: alerts[0].data.TSC,
          sms_enabled: alerts[0].data.sms_enabled,
          email_enabled: alerts[0].data.email_enabled,
          consecutive_periods: 1,
          email: alerts[0].data.email,
          siem_agent_phone: alerts[0].data.siem_agent_phone,
          period: alerts[0].data.period,
          GDPR: alerts[0].data.GDPR,
          report: '1 day'
        };
        this.data1.push(agentObj); 
      } else {
        console.log(`No alerts found for agent with id: ${agent.siem_agent_id}`);
        const agentObj = {
          alert_id: '', 
          stats_name: 'agent_siem_alerts',
          group: agent.siem_agent_group,
          agent_ip: agent.siem_agent_ip,
          agent_name: agent.siem_agent_name,
          agent_id: agent.siem_agent_id,
          GPG: '5', 
          HIPAA: '5',
          NIST: '5',
          PCI: '5',
          TSC: '5',
          sms_enabled: false,
          email_enabled: false,
          consecutive_periods: 1,
          email: '',
          siem_agent_phone: '',
          period: '5 minutes',
          GDPR: '5',
          report: '1 day'
        };
        this.data1.push(agentObj); 
      }
    });
    console.log(this.data1.length,"315")
    this.source.load(this.data1);
    this.loading = false;
    });
    });
    }



    openEditAgentDetails(event){
      const editedData = event.newData;
      console.log(editedData,"test12345")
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
      editedData.customer_id = this.selectedCustomerID;
      editedData.device_id = this.selectedDevice;
       editedData.device_name = this.device_name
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
      if(editedData.alert_id){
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
      }else{
        this.alertService.addAgentAlert(editedData).subscribe((result:any) => {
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


    openDeleteAgent(event){
      let alert_id = event.data.alert_id
      console.log(alert_id)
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
