import { Component, OnInit, OnDestroy, ResolvedReflectiveFactory } from '@angular/core';
import { LocalDataSource } from "ng2-smart-table";
import { NbToastrService, NbThemeService } from '@nebular/theme';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AgentDetailsData } from './agentDetailsData';
import { LiveMonitoringService } from '../live-monitoring/live-monitoring.service';
import { LocalS } from 'app/auth/utils/Locstorage';
import { DeviceInfo } from '../devices/deviceInfo';
import { AlertsService } from '../alerts/alerts.service';

@Component({
  selector: 'agent-details',
  templateUrl: './agent-details.component.html',
  styleUrls: ['./agent-details.component.scss'],
  providers:[LocalS]
})
export class AgentDetailsComponent  implements OnInit, OnDestroy {
  loading = false;
  isAdmin = false;
  agentDetailsData=[];
  devices = [];
  selectedDevice = null;
  selectedCustomer = null;
  sub: any;
  themeSub: any;
  theme=''
  isDark: boolean;
  source: LocalDataSource;
  okCodes = [200, 201, 202];
  settings = {
    columns: {
      siem_agent_name: {
        title: 'Agent',
        width:'18%',
        editable: false
      },
      siem_agent_ip: {
        title: 'IP',
        editable: false
      },
      siem_agent_id:{
        title:'ID',
        editable: false
      },
      siem_agent_device_id:{
        title:'Fatpipe ID',
        editable: false
      },
      siem_agent_group:{
        title:'Group',
        // width:'20%',
        editable: false
      },
      siem_agent_email:{
        title:'Email',
        width:'22%'
      },
      siem_agent_phone:{
        title:'Contact',
        width:'20%'
      }
    },
    actions: {
      add: false,
      edit: true,
      delete: false,
      position: 'right',
    },
    edit: {
      editButtonContent: '<i class="nb-edit"></i>',
      saveButtonContent: '<i class="nb-checkmark-circle"></i>',
      cancelButtonContent: '<i class="nb-close"></i>',
      confirmSave: true,
    },
    pager: {
      display:true,
      perPage: 25,
    },
    mode: 'inline',
    noDataMessage: 'No Data Found',
  };

  constructor(private modalService: NgbModal,private alertService: AlertsService,  private themeService: NbThemeService, private local:LocalS, private toastrService: NbToastrService, private liveMonitorService: LiveMonitoringService) {
     this.source = new LocalDataSource();
     this.selectedCustomer = LocalS.getCID();
  }

  ngOnInit() {
    this.getDevices();
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  getDevices() {
    this.devices = [];
    this.alertService.getAllDevices().subscribe((data: DeviceInfo[]) => {
      console.log(data)
      data.forEach(result => {
        this.devices = [...this.devices, { name: result.device_name, id: result.device_id }];
        //this.selectedDevice = this.devices[0].id;
        
      });
      this.selectedDevice = this.devices[0].id;
      this.getAgentData(this.selectedCustomer,this.selectedDevice)
    });
  }


  getAgentData(selectedCustomer,selectedDevice){
    this.agentDetailsData=[]
    this.loading = true
    this.liveMonitorService.getAllAgentsDetails(selectedCustomer,selectedDevice).subscribe((data: AgentDetailsData[]) => {
      data.forEach(result=>{
        this.agentDetailsData.push({
          siem_agent_customer_id:result.siem_agent_customer_id,
          siem_agent_device_id:result.siem_agent_device_id,
          siem_agent_ip:result.siem_agent_ip,
          siem_agent_id:result.siem_agent_id,
          siem_agent_name:result.siem_agent_name,
          siem_agent_phone:result.siem_agent_phone,
          siem_agent_email:result.siem_agent_email
        })
      })
      this.source.load(data)
      this.loading = false
    });
  }

  openEditAgentDetails(event){
    const editedData = event.newData;
    console.log(editedData)
    this.liveMonitorService.editAgentsDetails(editedData).subscribe((result:any) => {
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
  onDeviceChange(selectedCustomer,selectedDevice){ 

    this.getAgentData(selectedCustomer,selectedDevice)
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}