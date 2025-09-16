import { Component, OnInit, Input, AfterViewInit } from '@angular/core';
import { NbToastrService, NbThemeService  } from '@nebular/theme';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgForm } from '@angular/forms';
import { DashboardData } from '../custom-dashboard';
import { CustomDashboardService } from '../custom-dashboard.service';
import {
  FormBuilder,
  FormGroup,
  FormArray,
  FormControl,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'edit-custom-dashboard',
  templateUrl: './edit-custom-dashboard.component.html',
  styleUrls: ['./edit-custom-dashboard.component.scss']
})
export class EditCustomDashboardComponent implements OnInit {
  @Input() public data: DashboardData;
  loading = false;
  isDark: boolean;
  enabledAlert = false;
  submitClicked = false;
  themeSub: any;
  selectedItemsList = [];
  components: any;
  checkedCategoryList: any = [];
  analyticsItem: any = [];

  constructor(private activeModal: NgbActiveModal, private toastrService: NbToastrService, private dashboardService: CustomDashboardService,private themeService: NbThemeService) {

  }

  ngOnInit() {
    console.log(this.data)

    if (this.data.pages == 'monitoring') {
      this.components = [
        { name: "Up Status", value: 'up_status', isSelected: false },
        { name: "Down Status", value: 'down_status', isSelected: false },
        { name: "Interface Status", value: 'interface_status', isSelected: false },
        { name: "MPSEC Overlay Status", value: 'mpsec_overlay_status', isSelected: false },
        { name: "IPSEC Tunnel Status", value: 'ipsec_tunnel_status', isSelected: false },
        { name: "FatPipes - Devices", value: 'fatpipes', isSelected: false },
        { name: "Top Bandwidth Usage from Last 5 Minutes", value: 'Top bandwidth usage from last 5 minutes', isSelected: false },
        { name: "Top 10 Critical Alerts from Last 5 Minutes", value: 'Top 10 Critical Alerts from Last 5 Minutes', isSelected: false },
      ];
      if(this.data.status){
        this.enabledAlert = false;
      }else{
        this.enabledAlert =true;
      }
      this.data.custom_value.map((x:any)=>{
        this.checkedCategoryList.push(x)
      })
      console.log(this.checkedCategoryList)
      if (this.data.custom_value.length) {
        this.data.custom_value.map((x: any) => {
          this.components.map((y: any) => {
            if (x == y.name) {
              y.isSelected = true
            }
          })
        })
      }
    }
    else {
      this.components = [
        { name: "Device Info", value: 'device_info', isSelected: false },
        { name: "ISP Uptime", value: 'isp_uptime', isSelected: false },
        { name: "Interface Status", value: 'interface_status', isSelected: false },
        { name: "Recent Alert Summary", value: 'recent_alert_summary', isSelected: false },
        { name: "Bandwidth Utilization - Upload", value: 'bandwidth_upload', isSelected: false },
        { name: "Bandwidth Utilization - Download", value: 'bandwidth_download', isSelected: false },
        { name: "Interface Diagnostics", value: 'interface_diagnostics', isSelected: false },
        { name: "WAN Data Rate - Outbound(Upload)", value: 'interface_diagnostics', isSelected: false },
        { name: "WAN Data Rate - Inbound(Download)", value: 'interface_diagnostics', isSelected: false },
        { name: "MPSEC Status", value: 'interface_status', isSelected: false },
        { name: "Top Application Usage", value: 'interface_status', isSelected: false },
        { name: "Top Application Usage by Pattern", value: 'interface_status', isSelected: false },
        { name: "Top Conversations", value: 'interface_status', isSelected: false },
        { name: "Latency", value: 'interface_status', isSelected: false },
        { name: "Jitter", value: 'interface_status', isSelected: false },
        { name: "Packet Loss", value: 'interface_status', isSelected: false },
        { name: "CPU & Memory Utilization", value: 'interface_status', isSelected: false }

      ];
      if(this.data.status){
        this.enabledAlert = false;
      }else{
        this.enabledAlert =true;
      }
      this.data.custom_value.map((x:any)=>{
        this.analyticsItem.push(x)
      })
      if (this.data.custom_value.length) {
        this.data.custom_value.map((x: any) => {
          this.components.map((y: any) => {
            if (x == y.name) {
              y.isSelected = true
            }
          })
        })
      }
    }

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  changeHandler(item) {
    if (this.data.pages == 'monitoring') {
      if (this.checkedCategoryList.length) {
        let target = this.checkedCategoryList.find(value => value == item.name)
        if (target) {
          let x = this.checkedCategoryList.indexOf(item.name)
          this.checkedCategoryList.splice(x, 1)
        }
        else {
          this.checkedCategoryList.push(item.name)
        }
        console.log(this.checkedCategoryList)
      } else {
        this.checkedCategoryList.push(item.name)
      }
    }
     else if(this.data.pages == 'analytics') {
      if (this.analyticsItem.length) {
        let target = this.analyticsItem.find(value => value == item.name)
        if (target) {
          let x = this.analyticsItem.indexOf(item.name)
          this.analyticsItem.splice(x, 1)
        }
        else {
          this.analyticsItem.push(item.name)
        }
      } else {
        this.analyticsItem.push(item.name)
      }
    }

  }


  submit() {
    if (this.data.pages == 'monitoring') {
      this.data.custom_value = this.checkedCategoryList
    } else {
      this.data.custom_value = this.analyticsItem
    }

      if(this.enabledAlert){
      this.data.status=false
    }else{
      this.data.status=true
    }
    this.submitClicked = true;
    this.loading = true;
    this.dashboardService.updateDAshboardConfig(this.data, this.data.id).subscribe(resp => {
      if (resp.status == 200 || resp.status == 201) {
        this.toastrService.success("", "Custom Dashboard successfully edited!", { icon: "person-outline", destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
        this.activeModal.close(this.data);
      }
    }, err => {
      this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "person-outline", destroyByClick: true, duration: 5000, limit: 3 });
      this.loading = false;
    });

  }
  cancel() {
    this.activeModal.close(false);
  }

}
