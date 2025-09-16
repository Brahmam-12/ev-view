import { Component, Input } from '@angular/core';
import { NbThemeService, NbToastrService } from '@nebular/theme';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { LocalDataSource } from 'ng2-smart-table';
import { alertsInfo } from '../alertcountinfo';
import { ComplianceConfigService } from '../Compliance-config-service';

@Component({
  selector: 'compliance-config-popup',
  templateUrl: './Compliance-config-popup.component.html',
    styleUrls: ['./Compliance-config-popup.component.scss']
})
export class ComplianceConfigPopupComponent {
    colorPalette = ['#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF', '#37A2DA'];
    loadingOpts = {
        text: 'loading',
        color: this.colorPalette[0],
        textColor: '#000',
        maskColor: 'rgba(255, 255, 255, 0.8)',
        zlevel: 0
      };
    
    loading = false;
    themeSub: any;
    isDark: boolean;
    submitClicked = false;
    source: LocalDataSource;
    @Input() public agentData: any;
    checkedItems: { label: string, value: string }[] = []
    Customer_id='';
    device_id='';
    ip_address='';
    group='';
    alert_count='';
    alert_type  ='';
    interval='';
    username='';
    datas =[]
    rulename = '';
    types_alert = '';
    settings = {
        columns: {
            alert_gentime: {
            title:'Time'
          },
          rulename: {
            title: 'Rule Name'
          },
          siem_alert_agent_name: {
            title: 'End User'
          },
          siem_alert_agent_ip: {
            title: 'IP Address'
          },
          alert_description: {
            title: 'Description'
          },
          customer_name: {
            title: 'Company'
          },
          siem_alert_agent_location: {
            title: 'Location'
          },
          alert_level: {
            title: 'Severity'
          },
          alert_rule_id: {
            title: 'Rule Id'
          }
        },
        actions: {
            add: false,
            edit: false,
            delete: false,
          },
      };
    
  
   

    constructor(private activeModal: NgbActiveModal, private ComplianceConfigService: ComplianceConfigService, private toastrService: NbToastrService, private themeService: NbThemeService) {
        this.source = new LocalDataSource();
     }
    
    
     ngOnInit(): void  {
      this.themeSub = this.themeService.getJsTheme().subscribe(config => {
        if (config.name == "dark") {
            this.isDark = true;
        } else {
            this.isDark = false;
        }
    });
    const onclickdataParts = this.agentData.onclickdata.split('\n');  
    const group = onclickdataParts[0]?.split(':')[1]?.trim();
    this.username = onclickdataParts[1]?.split(':')[1]?.trim();
    const ip = onclickdataParts[2]?.split(':')[1]?.trim();
    const alertCount = onclickdataParts[3]?.split(':')[1]?.trim();
    const alertType = onclickdataParts[4]?.split(':')[1]?.trim();
    this.Customer_id = this.agentData.customerID;
    this.device_id = this.agentData.device;
    this.ip_address = ip;
    this.group = group;
    this.alert_count = alertCount;
    this.alert_type = alertType;
    this.interval = this.agentData.item;
        if(this.alert_type == 'nist'){
            this.getNistdata();
            this.types_alert = 'NIST';
        }else if(this.alert_type == 'hipaa'){
            this.types_alert = 'HIPAA';
            this.getHippdata();
        }
        else if(this.alert_type == 'gdpr'){
            this.types_alert = 'GDPR ';
            this.getGdperdata();
        }
        else if(this.alert_type == 'pci'){
            this.types_alert = 'PCI';
            this.getPcidata();
        }
        else if(this.alert_type == 'tsc'){
            this.types_alert = 'TSC';
            this.getTscdata();
        }
        else if(this.alert_type == 'gpg'){
            this.types_alert = 'GPG';
            this.getGpgdata();
        }
        else if(this.alert_type == 'mitre'){
            this.types_alert = 'MITRE';
            this.getMitrdata();
        }
      
    }

getNistdata(){
    this.datas = [];
    this.loading = true;
    this.ComplianceConfigService.getComplianceNistData(this.interval, this.Customer_id, this.device_id,this.ip_address).subscribe((data: alertsInfo[]) => {
       if(data.length > 0){
        data.forEach(element => {
           this.datas.push({
            alert_gentime: element.alert_gentime,   
            rulename: element.nist_name,
            siem_alert_agent_name: element.siem_alert_agent_name,
            siem_alert_agent_ip: element.siem_alert_agent_ip,
            alert_description: element.alert_description,
            customer_name: element.customer_name,
            siem_alert_agent_location: element.siem_alert_agent_location,
            alert_level: element.alert_level,
            alert_rule_id: element.alert_rule_id

          });
       });
       }
      this.source.load(this.datas);
        this.loading = false;
    });

}
getHippdata(){
    this.datas = [];
    this.loading = true;
    this.ComplianceConfigService.getComplianceHippData(this.interval, this.Customer_id, this.device_id,this.ip_address).subscribe((data: alertsInfo[]) => {
        if(data.length > 0){
            data.forEach(element => {
               this.datas.push({
                alert_gentime: element.alert_gentime,   
                rulename: element.hipa_name,
                siem_alert_agent_name: element.siem_alert_agent_name,
                siem_alert_agent_ip: element.siem_alert_agent_ip,
                alert_description: element.alert_description,
                customer_name: element.customer_name,
                siem_alert_agent_location: element.siem_alert_agent_location,
                alert_level: element.alert_level,
                alert_rule_id: element.alert_rule_id
    
              });
           });
           }
      this.source.load(this.datas);
        this.loading = false;
    });

}

getGdperdata(){
    this.datas = [];
    this.loading = true;
    this.ComplianceConfigService.getComplianceGdperData(this.interval, this.Customer_id, this.device_id,this.ip_address).subscribe((data: alertsInfo[]) => {
        if(data.length > 0){
            data.forEach(element => {
               this.datas.push({
                alert_gentime: element.alert_gentime,   
                rulename: element.gdpr_name,
                siem_alert_agent_name: element.siem_alert_agent_name,
                siem_alert_agent_ip: element.siem_alert_agent_ip,
                alert_description: element.alert_description,
                customer_name: element.customer_name,
                siem_alert_agent_location: element.siem_alert_agent_location,
                alert_level: element.alert_level,
                alert_rule_id: element.alert_rule_id
    
              });
           });
           }
      this.source.load(this.datas);
        this.loading = false;
    });

}
getPcidata(){
    this.datas = [];
    this.loading = true;
    this.ComplianceConfigService.getCompliancePciData(this.interval, this.Customer_id, this.device_id,this.ip_address).subscribe((data: alertsInfo[]) => {
        if(data.length > 0){
            data.forEach(element => {
               this.datas.push({
                alert_gentime: element.alert_gentime,   
                rulename: element.pci_name,
                siem_alert_agent_name: element.siem_alert_agent_name,
                siem_alert_agent_ip: element.siem_alert_agent_ip,
                alert_description: element.alert_description,
                customer_name: element.customer_name,
                siem_alert_agent_location: element.siem_alert_agent_location,
                alert_level: element.alert_level,
                alert_rule_id: element.alert_rule_id
    
              });
           });
           }
      this.source.load(this.datas);
        this.loading = false;
    });

}
getTscdata(){
    this.datas = [];
    this.loading = true;
    this.ComplianceConfigService.getComplianceTscData(this.interval, this.Customer_id, this.device_id,this.ip_address).subscribe((data: alertsInfo[]) => {
        if(data.length > 0){
            data.forEach(element => {
               this.datas.push({
                alert_gentime: element.alert_gentime,   
                rulename: element.tsc_name,
                siem_alert_agent_name: element.siem_alert_agent_name,
                siem_alert_agent_ip: element.siem_alert_agent_ip,
                alert_description: element.alert_description,
                customer_name: element.customer_name,
                siem_alert_agent_location: element.siem_alert_agent_location,
                alert_level: element.alert_level,
                alert_rule_id: element.alert_rule_id
    
              });
           });
           }
      this.source.load(this.datas);
        this.loading = false;
    });

}
getGpgdata(){
    this.datas = [];
    this.loading = true;
    this.ComplianceConfigService.getComplianceGpgData(this.interval, this.Customer_id, this.device_id,this.ip_address).subscribe((data: alertsInfo[]) => {
        if(data.length > 0){
            data.forEach(element => {
               this.datas.push({
                alert_gentime: element.alert_gentime,   
                rulename: element.gpg_name,
                siem_alert_agent_name: element.siem_alert_agent_name,
                siem_alert_agent_ip: element.siem_alert_agent_ip,
                alert_description: element.alert_description,
                customer_name: element.customer_name,
                siem_alert_agent_location: element.siem_alert_agent_location,
                alert_level: element.alert_level,
                alert_rule_id: element.alert_rule_id
    
              });
           });
           }
      this.source.load(this.datas);
        this.loading = false;
    });

}

getMitrdata(){
  this.datas = [];
  this.loading = true;
  this.ComplianceConfigService.getComplianceMitrData(this.interval, this.Customer_id, this.device_id,this.ip_address).subscribe((data: alertsInfo[]) => {
      if(data.length > 0){
          data.forEach(element => {
             this.datas.push({
              alert_gentime: element.alert_gentime,   
              rulename: element.tactic_name,
              siem_alert_agent_name: element.siem_alert_agent_name,
              siem_alert_agent_ip: element.siem_alert_agent_ip,
              alert_description: element.alert_description,
              customer_name: element.customer_name,
              siem_alert_agent_location: element.siem_alert_agent_location,
              alert_level: element.alert_level,
              alert_rule_id: element.alert_rule_id
  
            });
         });
         }
    this.source.load(this.datas);
      this.loading = false;
  });

}
ngOnDestroy(): void {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }

    cancel() {
        this.activeModal.close(false);
      }
    
}