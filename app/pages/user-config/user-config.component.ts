import { Component, OnInit } from '@angular/core';
import { AnalyticsService } from '../analytics/analytics.service';
import { UserWebUsageService } from '../user-web-usage/user-web-usage.service';
import { LocalDataSource } from 'ng2-smart-table';
import { NbToastrService } from '@nebular/theme';

@Component({
  selector: 'user-config',
  templateUrl: './user-config.component.html',
  styleUrls: ['./user-config.component.scss']
})
export class UserConfigComponent implements OnInit {

  selectedDevice: any;
  settings = {
    columns: {
      username: {
        title: 'User Name',
        editable: false
      },
      email: {
        title: 'Email'
      },
      phone: {
        title: 'Phone'
      },
      src_ip:{
        title: 'Source IP',
        editable: false
      },
      device_id:{
        title: 'Device ID',
        editable: false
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
    delete:false,
    pager: {
      display:true,
      perPage: 20
    },
    mode: 'internal',
    noDataMessage: 'No Data Found',
  }
  source = new LocalDataSource()
  loading = false;
  userData = []

  constructor(private analyticsService: AnalyticsService, private userwebusage: UserWebUsageService, private toastrService: NbToastrService) { 
    this.source = new LocalDataSource()
  }

  ngOnInit(): void {
    this.analyticsService.currentDevice.subscribe(device => {
      this.selectedDevice = device;
      if(device != null) {
        console.log("Selected Device: ", device);
        this.getData()
      }
    })
  }
  

  getData(){
    if(this.selectedDevice){
      this.loading = true;
      this.userwebusage.getUserConfigData(this.selectedDevice).subscribe((data: any[])=>{
        if(data.length>0){
          data.forEach(element => {
            this.userData.push(element)
          })
        }
        this.source.load(data)
        this.loading = false;
      })
    }
  }

  saveUserEditData(event){
    this.userwebusage.saveUserConfigData(event.newData).subscribe((resp: any)=>{
      if(resp.status == 200 || resp.status == 201){
        this.toastrService.success("", "User successfully edited!", { icon: "person-outline", destroyByClick: true, duration: 5000, limit: 3 });
        event.confirm.resolve(event.newData);
      }
    }, err => {
      this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "person-outline", destroyByClick: true, duration: 5000, limit: 3 });
      event.confirm.reject();
    })
  }

}
