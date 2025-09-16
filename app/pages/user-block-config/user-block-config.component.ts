import { Component } from '@angular/core';
import { NbToastrService, NbToastRef } from '@nebular/theme';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LocalS } from '../../auth/utils/Locstorage';
import { AnalyticsService } from '../analytics/analytics.service';
import { LocalDataSource } from 'ng2-smart-table';
import { SiemConfig } from './siem_config';
import { CustomerInfo } from './customerInfo';
import { AlertsService } from '../alerts/alerts.service';
import { DeviceInfo } from '../devices/deviceInfo'
import { SiemAgent } from './agent';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../analytics/deviceTimePeriods';

@Component({
  selector: 'user-block-config',
  templateUrl: './user-block-config.component.html',
  styleUrls: ['./user-block-config.component.scss']
})
export class UserBlockConfigComponent {

  selectedCustomer = null;
  email:any;
  filteredConfigDataArray: any[] = [];
  searchTerm: string = '';
  customers = [];
   timeIntervals = timePeriods;
    selectedItem = this.timeIntervals[0].value;
  configData :any[]= []
  devices = [];
  selectedDevice: any;
  selectedDeviceName:any;
  selectedCustomerID = '';
  loading = false;
  isDark: boolean;
  isAdmin = false;
  source: LocalDataSource
  constructor(private customerService: AnalyticsService,private modalService: NgbModal, private toastrService: NbToastrService,private alertService: AlertsService) {
    this.source = new LocalDataSource()
   
  }
  ngOnInit(): void {
   // this.getAllCustomers();
    this.isDark = LocalS.getCurrentTheme() == 'dark' ? true : false;
    //this.getConfigData()
    this.getDevices();
  }

  getAllCustomers() {
    this.customers = [];
    this.customerService.getCustomers().subscribe((data: CustomerInfo[]) => {
      data.forEach(result => {
        this.customers = [...this.customers, { name: result.name, id: result.id }];
      });
      this.selectedCustomer = this.customers[0].id;
      //this.getDevices(this.selectedCustomer)
      this.selectedDevice = this.devices[0].id;
      this.getConfigData()
    });
  }
  getDevices() {
    this.devices = []; // Reset the devices array
    this.alertService.getAllDevices().subscribe((data: DeviceInfo[]) => {
        
        // Check if data exists and is an array
        if (data) {
            // Map the data to the desired format and assign directly to devices
            this.devices = data.map(result => ({
                name: result.device_name,
                id: result.device_id
            }));
            
            // Set selectedDevice if devices array is not empty
            if (this.devices.length > 0) {
                console.log('Selected device ID:', this.selectedDevice);
            }
            this.selectedDevice = this.devices[0].id;
            this.getConfigData()
        } else {
            console.error('Invalid data format:', data);
        }
    });
}


  updateDevice(selectedCustomer,selectedDevice){
   // this.getData(selectedCustomer,selectedDevice)
  }

  updateStatus(config: any, field: string) {
    console.log(config,field)
    // Update the specific field
    config[field] = !config[field];
    
    // Immediately send the entire row data to the service
    this.saveConfig(config);
  }

  saveConfig(config: any) {
    console.log(config);
    this.customerService.updateConfig(config, this.selectedDevice,this.selectedCustomer).subscribe({
      next: (response) => {
        console.log('Config updated successfully', response);
        this.toastrService.success('Configuration updated successfully!'); // Success notification
      },
      error: (error) => {
        console.error('Error updating config', error);
        this.toastrService.warning('Failed to update configuration.', 'Error'); // Error notification
        // Optionally revert the change if the save fails
        // config[field] = !config[field];
      },
    });
  }

  getConfigData() {
    this.configData = [];
    this.loading = true;
    
    this.customerService.getSiemAgents(this.selectedDevice, this.selectedItem).subscribe((data: SiemAgent[]) => {
        data.forEach(result => {
            // Generate random values
            const randomSeconds = Math.floor(Math.random() * 43201);

            // Convert seconds into HH:mm:ss format
            const hours = Math.floor(randomSeconds / 3600);
            const minutes = Math.floor((randomSeconds % 3600) / 60);
            const seconds = randomSeconds % 60;
            const formattedBrowsingTime = `${hours}h ${minutes}m ${seconds}s`;
            
            // Assuming result contains bytes_in and bytes_out properties
            const bytesIn = Number(result.total_bytes_in) ;  // Fallback random if not provided
            const bytesOut = Number(result.total_bytes_out); // Fallback random if not provided
            
            // Calculate total bytes
            const num = bytesIn + bytesOut;
          
            let usage = "";
            if (num < 1024)
              usage = num + " B";
            else if (num >= 1024 && num < (1024 * 1024))
              usage = (num / 1024).toFixed(2) + " KB";
            else if (num >= (1024 * 1024) && num < (1024 * 1024 * 1024))
              usage = (num / (1024 * 1024)).toFixed(2) + " MB";
            else if (num >= (1024 * 1024 * 1024))
              usage = (num / (1024 * 1024 * 1024)).toFixed(2) + " GB";

            const configItem = {
                group: result.siem_agent_group,
                username: result.siem_agent_name,
                ipAddress: result.siem_agent_ip,
                antivirus: result.config?.config?.antivirus ?? false,
                antiSpam: result.config?.config?.antiSpam ?? false,
                ids: result.config?.config?.ids ?? false,
                dlp: result.config?.config?.dlp ?? false,
                urlFilter: result.config?.config?.urlFilter ?? false,
                dnsFilter: result.config?.config?.dnsFilter ?? false,
                ddosBlock: result.config?.config?.ddosBlock ?? false,
                browsingTime: formattedBrowsingTime,
                bandwidthUsage: `${usage}`,
                bytesIn: bytesIn,
                bytesOut: bytesOut,
                email: result.config?.config?.email ?? false,
            };
            
            this.configData.push(configItem);
        });
        
        // Sort configData by total bandwidth (bytesIn + bytesOut) in descending order
        this.configData.sort((a, b) => (b.bytesIn + b.bytesOut) - (a.bytesIn + a.bytesOut));
        
        this.filteredConfigDataArray = [...this.configData]; // Initialize filtered data
        console.log(this.filteredConfigDataArray,"array")
        this.source.load(this.filteredConfigDataArray);
        this.loading = false;
    });
}

filteredConfigData() {
  if (!this.searchTerm) {
    this.filteredConfigDataArray = [...this.configData]; // Reset to full data if search term is empty
  } else {
    const searchLower = this.searchTerm.toLowerCase();
    this.filteredConfigDataArray = this.configData.filter(config => 
      (config.group?.toLowerCase().includes(searchLower) || '') ||
      (config.username?.toLowerCase().includes(searchLower) || '') ||
      (config.ipAddress?.toLowerCase().includes(searchLower) || '')
    );
  }
  this.source.load(this.filteredConfigDataArray); // Update the table data source
}
  // updateStatus(config: any, field: string) {
  //   // Logic to handle status updates (e.g., send to backend)
  //   console.log(`${config.username}'s ${field} updated to:`, config[field]);
  // }

  getProgressColor(value: number): string {
 
    if (value > 100 && value <= 120) {
        return '#E74C3C';       // If value is greater than 120, return red
    } else if (value > 50 && value <= 100) {
        return '#E67E22';    // If value is between 51 and 100, return orange
    } else {
        return '1E3A8A';     // If value is 50 or less, return green
    }
}


  getProgressColor1(bandwidthUsage: string): string {
    // Extract the number from the string
    const value = parseFloat(bandwidthUsage);
    const unit = bandwidthUsage.replace(/[\d.]/g, '').trim();

    let bytes: number;
    switch(unit) {
        case 'B': bytes = value; break;
        case 'KB': bytes = value * 1024; break;
        case 'MB': bytes = value * 1024 * 1024; break;
        case 'GB': bytes = value * 1024 * 1024 * 1024; break;
        default: bytes = value;
    }

    if (bytes < 500 * 1024) return 'green';
    if (bytes < 1024 * 1024) return '#E67E22';
    return '#E74C3C';
}
// getProgressColor1(bandwidthUsage: string): string {
//   // Extract the number from the string
//   const value = parseFloat(bandwidthUsage);
//   const unit = bandwidthUsage.replace(/[\d.]/g, '').trim();

//   let bytes: number;
//   switch (unit) {
//       case 'B': bytes = value; break;
//       case 'KB': bytes = value * 1024; break;
//       case 'MB': bytes = value * 1024 * 1024; break;
//       case 'GB': bytes = value * 1024 * 1024 * 1024; break;
//       default: bytes = value;
//   }

//   // Assign colors based on thresholds
//   if (bytes < 500 * 1024) return '#2ECC71';   // Informational (Green)
//   if (bytes < 1024 * 1024) return '#F1C40F';  // Minor (Yellow)
//   if (bytes < 10 * 1024 * 1024) return '#E67E22'; // Major (Orange)
//   if (bytes < 100 * 1024 * 1024) return '#3498DB'; // Low (Blue)
//   return '#E74C3C';  // Critical (Red)
// }


 
  sendEmail(config: any) {
    // Toggle the email status if needed
    config.email = !config.email;

    if (config.email) { // Only send email if checkbox is checked
      // Construct email details
      const emailDetails = {
        username: config.username,
        subject: `Security Configuration Update for ${config.username}`,
        body: this.generateEmailBody(config, this.selectedDeviceName),
        device_id: this.selectedDevice
      };

      // Call the service to send the email
      this.customerService.sendEmail(emailDetails).subscribe(
        (response) => {
          if (response && response.status === 200) {
            this.toastrService.success('Email sent successfully!', 'Success');
            console.log('Email sent successfully:', response);
          }
          this.saveConfig(config);
        },
        (error) => {
          if (error.status === 400) {
            this.toastrService.warning('Email ID is not configured', 'Error');
          }
          config.email = false; // Revert checkbox on failure
        }
      );
    }else{
      this.updateStatus(config, 'email');
    }
}
  // Generate email body from row data
  private generateEmailBody(config: any,devicename): string {
    return `
      Dear ${config.username},<br><br>

      Here is your updated security configuration:<br><br>

      Group: ${config.group}<br>
      IP Address: ${config.ipAddress}<br>
      Antivirus: ${config.antivirus ? 'Enabled' : 'Disabled'}<br>
      AntiSpam: ${config.antiSpam ? 'Enabled' : 'Disabled'}<br>
      IDS: ${config.ids ? 'Enabled' : 'Disabled'}<br>
      DLP: ${config.dlp ? 'Enabled' : 'Disabled'}<br>
      URL Filter: ${config.urlFilter ? 'Enabled' : 'Disabled'}<br>
      DNS Filter: ${config.dnsFilter ? 'Enabled' : 'Disabled'}<br>
      DDoS Block: ${config.ddosBlock ? 'Enabled' : 'Disabled'}<br>
      Browsing Time: ${config.browsingTime}<br>
      Bandwidth Usage: ${config.bandwidthUsage} <br><br><br>

      Regards,<br>
      Security Team
    `;
  }
}