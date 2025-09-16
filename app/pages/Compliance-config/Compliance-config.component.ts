import { Component } from "@angular/core";
import { NbToastrService } from '@nebular/theme';
import { LocalDataSource } from 'ng2-smart-table';
import { AlertsService } from '../alerts/alerts.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ComplianceConfigPopupComponent } from "./Compliance-config-popup/Compliance-config-popup.component";
import { ComplianceConfigService } from "./Compliance-config-service";
import { AlertCount } from "./alertcountinfo";
import { DeviceInfo } from "../devices/deviceInfo";

@Component({
  selector: "app-compliance-config",
  templateUrl: "./Compliance-config.component.html",
  styleUrls: ["./Compliance-config.component.scss"],
})
export class ComplianceConfigComponent {
  selectedCustomer = null;
  customers = [];
  // timeIntervals = timePeriods;
  filteredConfigDataArray: any[] = [];
  searchTerm: string = '';
  configData: any[] = [];
  alertData: any[] = [];
  devices = [];
  selectedDevice: any;
  selectedCustomerID = '';
  loading = false;
  source: LocalDataSource;
  combinedData: any[] = [];
  timeIntervals = [
    {
      name: "Last 24 Hours",
      value: "24 hours",
    },
    {
      name: "Last 3 Days",
      value: "3 days",
    },
    {
      name: "Last Week",
      value: "1 weeks",
    },
    {
      name: "Last 15 Days",
      value: "15 days",
    },
    {
      name: "Last Month",
      value: "1 months",
    },
    {
      name: "Last 3 Months",
      value: "3 months",
    }
  ];
  selectedItem = this.timeIntervals[0].value;
  constructor(
    private alertService: AlertsService,
    private toastrService: NbToastrService,
    private ComplianceConfigService: ComplianceConfigService,
    private modalService: NgbModal,
  ) {
    this.source = new LocalDataSource();
  }


  ngOnInit(): void {
    this.getDevices();
  }


   getDevices() {
     this.devices = [];
     this.alertService.getAllDevices().subscribe((data: DeviceInfo[]) => {
       data.forEach(result => {
         this.devices = [...this.devices, { name: result.device_name, id: result.device_id }];
         //this.selectedDevice = this.devices[0].id;
         
       });
       this.selectedDevice = this.devices[0].id;
       this.getConfigData(this.selectedCustomer, this.selectedDevice);
      this.getAlertCountData(this.selectedCustomer, this.selectedDevice);
      });
      
   }


  updateDevice(data) {
    this.selectedDevice = data;
    this.getConfigData(this.selectedCustomer, this.selectedDevice);
    this.getAlertCountData(this.selectedCustomer, this.selectedDevice);
  }

  // updatetime(data) {
  //   this.selectedItem = data;
  //   this.getConfigData(this.selectedCustomer, this.selectedDevice);
  //   this.getAlertCountData(this.selectedCustomer, this.selectedDevice);
  // }

  // Check if all checkboxes in a row are selected
  isRowSelected(config: any): boolean {
    return config.nistalert && config.hipaaalert && config.gdpralert &&
      config.pcialert && config.tscalert && config.gpgalert;
  }

  // Toggle all checkboxes in a row
  toggleRowSelection(config: any) {
    const newValue = !this.isRowSelected(config); // Toggle based on current state

    // Update all alert fields
    config.nistalert = newValue;
    config.hipaaalert = newValue;
    config.gdpralert = newValue;
    config.pcialert = newValue;
    config.tscalert = newValue;
    config.gpgalert = newValue;

    // Save the updated configuration
    this.saveConfig(config);
  }

  // New method to toggle all checkboxes in a column
  toggleColumnSelection(field: string) {
    const allSelected = this.combinedData.every(config => config[field]);
    const newValue = !allSelected; // Toggle based on current column state

    this.combinedData.forEach(config => {
      config[field] = newValue;
      this.saveConfig(config); // Save each row's updated config
    });
  }

  // Existing updateStatus method (unchanged)
  updateStatus(config: any, field: string) {
    config[field] = !config[field];
    this.saveConfig(config);
  }


  // Existing saveConfig method (unchanged)
  saveConfig(config: any) {
    // Create a new object with only the fields you want to save
    const configToSave: any = {
      username: config.username,
      ipAddress: config.ipAddress,
      group: config.group,
      nistalert: config.nistalert,
      hipaaalert: config.hipaaalert,
      gdpralert: config.gdpralert,
      pcialert: config.pcialert,
      tscalert: config.tscalert,
      gpgalert: config.gpgalert,
      mitrealert: config.mitrealert
    };

    this.ComplianceConfigService.updateConfig(configToSave, this.selectedDevice, this.selectedCustomer).subscribe({
      next: (response) => {
        //this.toastrService.success('Configuration updated successfully!');
      },
      error: (error) => {
        this.toastrService.warning('Failed to update configuration.', 'Error');
      },
    });
  }

  getConfigData(selectedCustomer, selectedDevice) {
    this.configData = [];
    this.loading = true;
    this.selectedDevice = selectedDevice;
    this.ComplianceConfigService.getSiemAgents(this.selectedDevice, this.selectedItem).subscribe((data: any[]) => {
      if (data.length > 0) {
        this.configData = data.map(result => ({
          group: result.siem_agent_group,
          username: result.siem_agent_name,
          ipAddress: result.siem_agent_ip,
          nistalert: result.config?.config?.nistalert ?? false,
          hipaalert: result.config?.config?.hipaalert ?? false,
          gdpralert: result.config?.config?.gdpralert ?? false,
          pcialert: result.config?.config?.pcialert ?? false,
          tscalert: result.config?.config?.tscalert ?? false,
          gpgalert: result.config?.config?.gpgalert ?? false,
          mitrealert: result.config?.config?.mitrealert ?? false
        }));
      }
      this.loading = false;
      this.getAlertCountData(selectedCustomer, selectedDevice); // Combine data after config is fetched
    });
  }

  getAlertCountData(selectedCustomer, selectedDevice) {
    this.alertData = [];
    this.selectedDevice = selectedDevice;
    this.ComplianceConfigService.getSiemAgentsAlertCount(this.selectedDevice, this.selectedItem, this.selectedCustomer).subscribe((data: AlertCount[]) => {
      if (data.length > 0) {
        this.alertData = data.map(result => ({
          username: result.agentname,
          device_id: result.device_id,
          gdpr_alert_count: result.gdpr_alert_count,
          gpg_alert_count: result.gpg_alert_count,
          hipaa_alert_count: result.hipaa_alert_count,
          ipAddress: result.ip,
          nist_alert_count: result.nist_alert_count,
          pci_alert_count: result.pci_alert_count,
          tsc_alert_count: result.tsc_alert_count,
          mitre_alert_count: result.mitre_alert_count
        }));
      }
      this.combineData(); // Combine data after alerts are fetched
    });
  }

  combineData() {
    this.combinedData = this.configData.map(config => {
      const alert = this.alertData.find(a => a.ipAddress === config.ipAddress);
      return {
        group: config.group,
        username: config.username,
        ipAddress: config.ipAddress,
        nistalert: config.nistalert,
        hipaaalert: config.hipaaalert,
        gdpralert: config.gdpralert,
        pcialert: config.pcialert,
        tscalert: config.tscalert,
        gpgalert: config.gpgalert,
        mitrealert: config.mitrealert,
        alertCounts: alert ? {
          nist: alert.nist_alert_count,
          hipaa: alert.hipaa_alert_count,
          gdpr: alert.gdpr_alert_count,
          pci: alert.pci_alert_count,
          tsc: alert.tsc_alert_count,
          gpg: alert.gpg_alert_count,
          mitre: alert.mitre_alert_count
        } : { nist: 0, hipaa: 0, gdpr: 0, pci: 0, tsc: 0, gpg: 0, mitre: 0 }
      };
    }).sort((a, b) => {
      const usernameA = a.username ?? ''; // Use empty string as fallback
      const usernameB = b.username ?? '';
      return usernameA.localeCompare(usernameB); // Sort only by username
    });
  
    this.filteredConfigDataArray = [...this.combinedData]
  }

  filteredConfigData() {
    if (this.combinedData.length === 0 || this.alertData.length === 0) {
      this.filteredConfigDataArray = [];
      return;
    }
    if (!this.searchTerm) {
      this.filteredConfigDataArray = [...this.combinedData];
    } else {
      const searchLower = this.searchTerm.toLowerCase();
      this.filteredConfigDataArray = this.combinedData.filter(config =>
        (config.group?.toLowerCase().includes(searchLower) || '') ||
        (config.username?.toLowerCase().includes(searchLower) || '') ||
        (config.ipAddress?.toLowerCase().includes(searchLower) || '')
      );
    }

  }

  onLinkClick1(
    group: string,
    username: string,
    ipAddress: string,
    count: number,
    type: string,
    event?: MouseEvent
  ): void {
    event?.preventDefault();
    const onclickdata: string = `Group: ${group}\nUsername: ${username}\nIP Address: ${ipAddress}\n${type.toUpperCase()} Alert Count: ${count}\nalert Type: ${type}`;
    if (count > 0) {
      const activeModal = this.modalService.open(ComplianceConfigPopupComponent, { size: 'xl', backdrop: 'static' });
      const modalData = {
        onclickdata: onclickdata,
        customerID: this.selectedCustomerID,
        device: this.selectedDevice,
        item: this.selectedItem
      };
      activeModal.componentInstance.agentData = modalData;
    } else {
      this.toastrService.info('No alerts found for this agent.', 'Info');
    }
  }

}