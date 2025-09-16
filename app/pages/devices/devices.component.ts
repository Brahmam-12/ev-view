import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Role } from "../../auth/models";
import { LocalS } from '../../auth/utils/Locstorage';
import { NbToastrService } from '@nebular/theme';
// import { AddDeviceComponent } from './add-device/add-device.component';
import { EditDeviceComponent } from './edit-device/edit-device.component';
// import { DeleteDeviceComponent } from './delete-device/delete-device.component';
import { DeviceInfo } from './deviceInfo';
import { DevicesService } from './devices.service';
import { LocalDataSource } from 'ng2-smart-table';

@Component({
  selector: 'devices',
  templateUrl: './devices.component.html',
  styleUrls: ['./devices.component.scss'],
  providers: [DevicesService]
})
export class DevicesComponent implements OnInit {
  devInfo: DeviceInfo;
  source: LocalDataSource;
  devices = [];
  loading = false;
  isAdmin = false;
  showCalendar: boolean;
  settings = {
    columns: {
      device_name: {
        title: 'Device Name',
        sortDirection: 'asc',
      },
      device_id: {
        title: 'Instance ID',
      },
      zone_name: {
        title: 'Zone Name',
      },
      city: {
        title: 'City'
      },
      state: {
        title: 'State'
      },
      country: {
        title: 'Country'
      }
    },
    mode: "external",
    actions: {
      add: false,
      delete: false,
      position: "right",
    },
    add: {
      addButtonContent: "<i class='nb-plus'></i>",
    },
    edit: {
      editButtonContent: '<i class="nb-edit"></i>',
    },
    delete: {
      deleteButtonContent: '<i class="nb-trash"></i>',
      confirmDelete: true,
    },
    pager: {
      perPage: 15,
    },
    noDataMessage: ""
  };

  constructor(private modalService: NgbModal, private deviceService: DevicesService, private toastrService: NbToastrService) {
    this.source = new LocalDataSource();
  }

  ngOnInit() {
    this.isAdmin = this.getRole();
    this.getData();
  }

  getRole(): boolean {
    let loginUserRole = LocalS.getRole();
    if (loginUserRole == Role.Admin) {
      return true;
    } else {
      return false;
    }
  }

  // getData() {
  //   this.devices = [];
  //   this.loading = true;
  //   this.deviceService.getAllDevices().subscribe((data: DeviceInfo[]) => {
  //     data.forEach(result => {
  //       this.devices.push({
  //         "zone_name": result.zone_name,
  //         "zone_description": result.zone_description,
  //         "device_name": result.device_name,
  //         "device_id": result.device_id,
  //         "device_description": result.device_description,
  //         "city": result.city,
  //         "state": result.state,
  //         "address": result.address,
  //         "country": result.country,
  //         "zip_code": result.zip_code,
  //         "license_info": result.license_info,
  //         "api_key": result.api_key,
  //         "disabled_reason":result.disabled_reason,
  //         "device_enabled":result.device_enabled,
  //         "device_haserial": result.device_haserial,
  //         "device_serial": result.device_serial,
  //         "license_expiry_date": result.license_expiry_date,
  //         "device_hapair": result.device_hapair

  //       });
  //     });
  //     this.source.load(this.devices);
  //     this.loading = false;
  //   });
  // }
  getData() {
    this.devices = [];
    this.deviceService.getAllDevices().subscribe(
      (data: { devices: DeviceInfo[], routerInfo: any[] }) => {
        if (Array.isArray(data.devices)) {
          data.devices.forEach(result => {
            this.devices.push({
              "customer_id": result.customer_id,
              "customer_name": result.customer_name,
              "zone_name": result.zone_name,
              "zone_description": result.zone_description,
              "device_name": result.device_name,
              "device_id": result.device_id,
              "device_description": result.device_description,
              "city": result.city,
              "state": result.state,
              "address": result.address,
              "country": result.country,
              "zip_code": result.zip_code,
              "license_info": result.license_info,
              "api_key": result.api_key,
              "device_enabled": result.device_enabled,
              "disabled_reason": result.disabled_reason,
              "device_haserial": result.device_haserial,
              "device_serial": result.device_serial,
              "license_expiry_date": result.license_expiry_date,
              "device_hapair": result.device_hapair,
              "email":result.email,
              "phone":result.phone
            });
          });
          this.source.load(this.devices);
           this.loading = false;
        } else {
          console.error("devices is not an array:", data.devices);
        }

      },
      (error) => {
        console.error("Error occurred while retrieving devices:", error);
      }
    );
  }

  openAddDevice() {
    // if (this.isAdmin) {
    //   this.devInfo = {
    //     zone_name: "", zone_description: "", device_name: "", device_id: "", device_description: "", city: "",
    //     state: "", address: "", country: "", zip_code: "", latitude: "", longitude: "", license_info: "", api_key: ""
    //   };

    //   const activeModal = this.modalService.open(AddDeviceComponent, { size: 'lg', backdrop: 'static' });
    //   activeModal.componentInstance.devInfo = this.devInfo;
    //   activeModal.result.then(res => {
    //     if (res != false) {
    //       this.getData();
    //     }
    //   });
    // } else {
      this.toastrService.warning("You don't have permission to Add Devices", 'Permission Denied', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    // }
  }

  openEditDevice(event) {
    if (this.isAdmin) {
      this.devInfo = new DeviceInfo;
      this.devInfo = event;
      const activeModal = this.modalService.open(EditDeviceComponent, { size: 'xl', backdrop: 'static' });
      activeModal.componentInstance.devInfo = this.devInfo;
      activeModal.result.then(res => {
        if (res != false) {
          let data = this.getData();
          console.log(data)
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Edit Devices", 'Permission Denied', { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  openDeleteDevice(event) {
    // if (this.isAdmin) {
    //   this.devInfo = new DeviceInfo;
    //   this.devInfo = event;
    //   const activeModal = this.modalService.open(DeleteDeviceComponent, { size: 'sm', backdrop: 'static' });
    //   activeModal.componentInstance.devInfo = this.devInfo;
    //   activeModal.result.then(res => {
    //     if (res != false) {
    //       this.getData();
    //     }
    //   });
    // } else {
      this.toastrService.warning("You don't have permission to Delete Devices", 'Permission Denied', { icon: 'trash-2-outline', destroyByClick: true, duration: 5000, limit: 3 });
    // }
  }

  toggleCalendar() {
    this.showCalendar = !this.showCalendar;
  }
}
