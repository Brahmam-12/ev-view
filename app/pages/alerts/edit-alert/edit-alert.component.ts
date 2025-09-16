import { Component, OnInit, Input } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { AlertsService } from '../alerts.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgForm } from '@angular/forms';
// import { Observable } from 'rxjs';
import { AlertRule } from '../alertRule';
// import { DeviceInfo } from '../../devices/deviceInfo';
import { LocalS } from '../../../auth/utils/Locstorage';
import { Interface } from '../interface';
import { TunnelIPs } from '../../statistics/tunnel/tunnelIPs';
import { IPSecTunnel } from '../../statistics/ipsec/ipsecTunnel';
import { BgpTunnel } from 'app/pages/statistics/bgp/bgpTunnel';
import { OspfTunnel } from 'app/pages/statistics/ospf/ospfTunnel';


@Component({
  selector: 'edit-device',
  templateUrl: './edit-alert.component.html',
  styleUrls: ['./edit-alert.component.scss'],
  providers: [NbToastrService]
})
export class EditAlertComponent implements OnInit {
  @Input() public alertRule: AlertRule;
  devices = [];
  selectedDeviceID = "";
  selectedDeviceName = "(Please Select a Device...)";
  emailPattern = new RegExp(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
  loading = false;  
  isDark: boolean;
  submitClicked = false;
  validForm = false;
  enabledAlert = false;
  enabledCooldown = false;
  enabledNotifications = false;
  threshold = "";
  consecutive_periods = "";
  attempts = false;
  loginType = false;
  receiverEmail = "";
  temp=false;
  temp_value :any;
  tempType = false;
  phone = ""; 
  threat =false;
  threatType = false;
  emailInvalid = false;
  alertTriggers = [
    { alertGroup: "Device", name: "Device Status", value: 'device_status' }, 
    { alertGroup: "Ospf", name: "Ospf Status ", value: 'ospf_stats' },  
    { alertGroup: "Device Route Overlay", name: "Device Route Overlay Status", value: 'device_route_overlay_status' },
    { alertGroup: "Interface", name: "ISP Status", value: 'isp_status' },
    { alertGroup: "Interface", name: "Line Failover Status ", value: 'line_failover_status' },
     { alertGroup: "Interface", name: "Router Status", value: 'router_status' },
    { alertGroup: "Interface", name: "Interface Bandwidth Download", value: 'bw_download' },
    { alertGroup: "Interface", name: "Interface Bandwidth Upload", value: 'bw_upload' },
    { alertGroup: "Interface", name: "Interface Latency", value: 'interface_stats_latency' },
    { alertGroup: "Interface", name: "Interface Jitter", value: 'interface_stats_jitter' },
    { alertGroup: "Interface", name: "Interface Packet Loss", value: 'interface_stats_pktloss' },
    { alertGroup: "IPSec Tunnel", name: "IPSec Tunnel Status", value: 'ipsec_tunnel' },
    { alertGroup: "BGP", name: "BGP Status", value: 'bgp_stats' },
    { alertGroup: "Login", name: "Login Attempts", value: 'login_attempts' },
    { alertGroup: "MPSec Overlay", name: "MPSec Overlay Status", value: 'tunnel' },
    { alertGroup: "MPSec Overlay", name: "MPSec Overlay Latency", value: 'tunnel_stats_latency' },
    { alertGroup: "MPSec Overlay", name: "MPSec Overlay Jitter", value: 'tunnel_stats_jitter' },
    { alertGroup: "MPSec Overlay", name: "MPSec Overlay Packet Loss In", value: 'tunnel_stats_pktloss_in' },
    { alertGroup: "MPSec Overlay", name: "MPSec Overlay Packet Loss Out", value: 'tunnel_stats_pktloss_out' },
    { alertGroup: "System", name: "CPU Utilization", value: "cpu_used_percent" },
    { alertGroup: "System", name: "Memory Utilization", value: "memory_used_percent" },
    { alertGroup: "WAN Data Rate", name: "WAN Data Rate Inbound", value: 'wan_data_rate_stats_inbound' },
    { alertGroup: "WAN Data Rate", name: "WAN Data Rate Outbound", value: 'wan_data_rate_stats_outbound' },
    { alertGroup: "IDS", name: "IDS Stats", value: 'ids_stats' },
    { alertGroup: "Threat", name: "Threat Stats", value: 'threat_stats' },
     { alertGroup: "Temperature", name: "Temperature Stats", value: 'temp_stats' },
  ];
  alertTrigger = this.alertTriggers[0];
  alertTriggerName = this.alertTriggers[0].name;
  alertLevels = [{ name: 'Critical', value: "1" }, { name: 'Major', value: "2" }, { name: 'Warning', value: "3" }, { name: 'Info', value: "4" }];
  selectedAlertLevel = this.alertLevels[0].value;
  options = [{ name: "Max", value: "max" }, { name: "Average", value: "avg" }, { name: "Min", value: "min" }];
  selectedOption = this.options[0].value;
  comparisons = [{ name: "Greater Than", value: ">" }, { name: "Greater Than or Equal To", value: ">=" }, { name: "Equals", value: "==" },
                 { name: "Less Than or Equal To", value: "<=" }, { name: "Less Than", value: "<" }];
  selectedComparison = this.comparisons[0].value;
  periods = [{ name: "5 minutes", value: "5 minutes" }, { name: "15 minutes", value: "15 minutes" }, { name: "1 hour", value: "1 hours" }, { name: "6 hours", value: "6 hours" },{ name: "12 hours", value: "12 hours" }];
  cooldowmPeriods = [{ name: "12 hours", value: "12 hours"}, { name: "1 day", value: "24 hours"}, { name: "2 days", value: "2 days"}]
  selectedPeriod = this.periods[0].value;
  selectedCooldownPeriod = '';
  loginSelectedPeriod = '';
  ipsecTunnels = [];
  idsType=false;
  ids = false;
  bgpTunnels = [];
  selectedBgpTunnels: any;
  ospfTunnels =[];
  selectedIPSecTunnels: any;
  selectedOspfTunnels:any;
  tunnels = [];
  selectedTunnels: any;
  interfaces = [];
  selectedInterfaces: any;
  status = false;
  line_status = false;
  percent = false;
  ms = false;
  mbps = false;
  deviceType = true;
  interfaceType = false;
  ipsecTunnelType = false;
  bgpTunnelType = false;
  ospfTunnelType=false;
  tunnelType = false;
  systemType = false;
  count = '';
  constructor(private activeModal: NgbActiveModal, private alertService: AlertsService, private toastrService: NbToastrService) { }
  ngOnInit() {
    this.isDark = LocalS.getCurrentTheme() == 'dark' ? true : false;
    this.enabledAlert = this.alertRule.alert_enabled;
    this.enabledCooldown = this.alertRule.cooldown_enabled;
    this.selectedCooldownPeriod = this.alertRule.cooldown_period;
    this.enabledNotifications = this.alertRule.notification_enabled;
    this.selectedDeviceID = this.alertRule.device_id;
    this.selectedDeviceName = this.alertRule.device_name;
    this.alertTrigger = this.alertTriggers.find(trigger => trigger.value === this.alertRule.stats_name);
    this.alertTriggerName = this.alertTrigger.name;
    this.selectedOption = this.alertRule.option;
    this.selectedComparison = this.alertRule.operator;
    this.count = String(this.alertRule.consecutive_periods)
    this.threshold = String(this.alertRule.threshold);
    this.consecutive_periods = String(this.alertRule.consecutive_periods);
    this.selectedPeriod = this.alertRule.period;
    this.loginSelectedPeriod = this.alertRule.period;
    if (this.alertTrigger.alertGroup == "Interface" || this.alertTrigger.alertGroup == "WAN Data Rate" || this.alertTrigger.alertGroup == "Device Route Overlay") {
      this.selectedInterfaces = this.alertRule.interfaces.split(",").map(Number);
    }
    if (this.alertTrigger.alertGroup == "IPSec Tunnel") {
      this.selectedIPSecTunnels = this.alertRule.ipsec_tunnels.split(",");
    }
    if (this.alertTrigger.alertGroup == "BGP") {
      this.selectedBgpTunnels = this.alertRule.bgp_stats_tunnels.split(",");
    }
    if (this.alertTrigger.alertGroup == "Ospf") {
      setTimeout(() => {
        this.selectedOspfTunnels = this.alertRule.ospf_stats_tunnels.split(",");
      });
    }
   
    if (this.alertTrigger.alertGroup == "MPSec Overlay" || this.alertTrigger.alertGroup == "Device Route Overlay") {
      if (this.alertRule.mpsec_tunnels) {
      this.selectedTunnels = this.alertRule.mpsec_tunnels.split(",");
      } else {
        this.selectedTunnels = [];
      }
    }
    this.temp_value = this.alertRule.temp_value;
    this.selectedAlertLevel = this.alertRule.alert_level;
    this.receiverEmail = this.alertRule.email;
    this.phone = this.alertRule.phone;
    this.getConnectionsInfo(this.selectedDeviceID);
    this.changeAlertTrigger(this.alertTrigger);
  }
  isInRange(value) {
    let range = parseInt(value);
    if (range > 100) {
      return false;
    } else {
      return true;
    }
  }
  getConnectionsInfo(device_id) {
    this.interfaces = [];
    this.alertService.getDeviceInterfaces(device_id).subscribe((data: Interface[]) => {
      if (data.length > 0) {
        data.forEach(result => {          
          let interface_label_name=(Number(result.wan_interface) - 1) >20?"VWAN" + (Number(result.wan_interface) - 21):"WAN" + (Number(result.wan_interface) - 1);                                      
          this.interfaces = [...this.interfaces, { name: interface_label_name , value: result.wan_interface }];
        });
      }
    });
    this.ipsecTunnels = [];
    this.alertService.getDeviceIPSecTunnels(device_id).subscribe((data: IPSecTunnel[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.ipsecTunnels = [...this.ipsecTunnels, { name: result.tunnel_name }];
        });
      }
    });
    this.bgpTunnels = [];
    this.alertService.getDeviceBgpTunnels(device_id).subscribe((data: BgpTunnel[])=>{
      if (data.length > 0) {
        data.forEach(result => {
          this.bgpTunnels = [...this.bgpTunnels, { name: result.name }];
        });
      }
    })

    this.selectedOspfTunnels = [];
    this.ospfTunnels = [];
    this.alertService.getDeviceOspfTunnels(device_id).subscribe((data: OspfTunnel[])=>{
      if (data.length > 0) {
        data.forEach(result => {
          this.ospfTunnels = [...this.ospfTunnels, { name: result.name }];
        });
      }
    });

    this.tunnels = [];
    this.alertService.getDeviceMPSecTunnels(device_id).subscribe((data: TunnelIPs[]) => {
      let tempList = [];
      data.forEach(result => {
        if (!tempList.includes(result.vpn_name)) {
          this.tunnels = [...this.tunnels, { name: result.vpn_name }];
          tempList.push(result.vpn_name);
        }
      });
    });
  }
  toggleAlertRule(event: boolean) {
    this.enabledAlert = event;
    this.submitClicked = false;
  }
  toggleCooldownEnabled(event: boolean) {
    this.enabledCooldown = event;
    this.selectedCooldownPeriod = event ? this.cooldowmPeriods[0].value : '';
  }
  toggleNotifications(event: boolean) {
    this.enabledNotifications = event;
    this.submitClicked = false;
  }
  changeAlertTrigger(selection) {
    this.submitClicked = false;
    this.alertTriggerName = selection.name;
    let trigger = selection.value;
    this.status = false;
    this.line_status = false;
    this.percent = false;
    this.ms = false;
    this.mbps = false;
    this.ids= false
    this.idsType=false;

    if ( trigger == 'ospf_stats' || trigger == 'bgp_stats' ||trigger == 'device_status' || trigger == 'isp_status' || trigger == 'router_status' || trigger == 'ipsec_tunnel' || trigger == 'tunnel' || trigger == 'device_route_overlay_status') {
      this.status = true;
    } 
    else if(trigger=='line_failover_status'){
      this.line_status = true;
    }else if(trigger == 'login_attempts'){
      this.attempts = true;
    } 
    else if (trigger == 'bw_download' || trigger == 'bw_upload' || trigger == 'interface_stats_pktloss' || trigger == 'tunnel_stats_pktloss_in' || trigger == 'tunnel_stats_pktloss_out' || trigger == 'cpu_used_percent' || trigger == 'memory_used_percent') {
      this.percent = true;
    } else if (trigger == 'interface_stats_latency' || trigger == 'interface_stats_jitter' || trigger == 'tunnel_stats_latency' || trigger == 'tunnel_stats_jitter') {
      this.ms = true;
    } else if (trigger == 'wan_data_rate_stats_inbound' || trigger == 'wan_data_rate_stats_outbound') {
      this.mbps = true;
    }else if(trigger == 'ids_stats'){
      this.ids = true;
    }else if(trigger == 'threat_stats'){
      this.threat = true;
    }else if(trigger == 'temp_stats'){
      this.temp = true;
    }
    let group = selection.alertGroup;
    this.ipsecTunnelType = false;
    this.bgpTunnelType = false;
    this.tunnelType = false;
    this.interfaceType = false;
    this.deviceType = false;
    this.systemType = false;
    this.ospfTunnelType = false;
    if (group == 'IPSec Tunnel') {
      this.ipsecTunnelType = true;
    }
    if(group == 'BGP'){
      this.bgpTunnelType = true;
    }
    if (group == 'MPSec Overlay' || group == "Device Route Overlay") {
      this.tunnelType = true;
    }
    if (group == 'Interface' || group == 'WAN Data Rate' || group == "Device Route Overlay") {
      this.interfaceType = true;
    }
    if (group == 'Device' || group == "Device Route Overlay") {
      this.deviceType = true;
    }
    if (group == 'System') {
      this.systemType = true;
    }  if(group == 'Login'){
      this.loginType = true;
    }
    if(group == 'Ospf'){
      this.ospfTunnelType = true;
    }if(group =='IDS'){
      this.idsType = true;
    }if(group == 'Threat'){
      this.threatType = true;
    }if(group == 'Temperature'){
      this.tempType = true;
    }
  }
  onKeyDown(event) {
    this.submitClicked = false;
    //allow numeric,num pad -numeric keys, backspace, tab
    if ((event.keyCode >= 48 && event.keyCode <= 57) || (event.keyCode >= 96 && event.keyCode <= 105) || event.keyCode == 8 || event.keyCode == 9 || event.keyCode == 187 || event.keyCode == 39 || event.keyCode == 37 || event.keyCode == 61) {
      return true;
    } else {
      return false;
    }
  }
  changeAlertLevel(event) {
    this.submitClicked = false;
  }
  onPhoneNumInput(event) {
    //this.submitted = false;
    // allow numeric, num pad, backspace, plus, dash
    if ((event.keyCode >= 48 && event.keyCode <= 57) || (event.keyCode >= 96 && event.keyCode <= 105) || event.keyCode == 8 || event.keyCode == 107 || event.keyCode == 189 || event.keyCode == 187 || event.keyCode == 39 || event.keyCode == 37 || event.keyCode == 61) {
      return true;
    } else {
      return false;
    }
  }
  
  onEmailInput(){
      this.emailInvalid = false;
      this.submitClicked = false; 
      if (this.receiverEmail) {
	      let tempList = this.receiverEmail.split(",");
	      tempList.forEach(email => {
	        if (this.emailPattern.test(email) == false) {
	          this.emailInvalid = true;
	          return { 'emails': true };
	        }
      	  });
      	return null;
    }
  }
  
  submit(form: NgForm) {
    this.submitClicked = true;
    if (this.selectedDeviceID == null || this.selectedDeviceID == "") {
      return;
    }
    if (!this.status && !this.line_status  && (this.threshold == null || this.threshold == "")) {
      return;
    }
    if (this.consecutive_periods == null || this.consecutive_periods == "") {
      return;
    }
    if (this.ipsecTunnelType) {
      // at least one ipsec tunnel has to be selected
      if (this.selectedIPSecTunnels.length > 0) {
        this.alertRule.ipsec_tunnels = this.selectedIPSecTunnels.join();
      } else {
        return;
      }
    }
    if (this.bgpTunnelType) {
      // at least one ipsec tunnel has to be selected
      if (this.selectedBgpTunnels.length > 0) {
        this.alertRule.bgp_stats_tunnels = this.selectedBgpTunnels.join();
      } else {
        return;
      }
    }
    if (this.tunnelType) {
      // at least one tunnel has to be selected
      if (this.selectedTunnels.length > 0) {
        this.alertRule.mpsec_tunnels = this.selectedTunnels.join();
      } else {
        if (this.selectedInterfaces.length > 0 && this.alertTrigger.value == "device_route_overlay_status") {
          // allow it to go through since it has Interfaces and is Device Route Overlay Status, set to "" because we might be removing existing tunnels
          this.alertRule.mpsec_tunnels = "";
        } else {
        return;
      }
      }
    }

    if (this.ospfTunnelType) {
      // at least one ipsec tunnel has to be selected
      if (this.selectedOspfTunnels.length > 0) {
        this.alertRule.ospf_stats_tunnels = this.selectedOspfTunnels.join();
      } else {
        return;
      }
    }

    if (this.interfaceType) {
      // at least one interface has to be selected
      if (this.selectedInterfaces.length > 0) {
        this.alertRule.interfaces = this.selectedInterfaces.join();
      } else {
        return;
      }
    }
    if (this.enabledNotifications) {
      this.validForm = false;
      if (form.invalid) {
        return;
      }
      if(this.emailInvalid){
      	 return;
      }
      this.validForm = true;
    }
    this.alertRule.alert_enabled = this.enabledAlert;
    this.alertRule.notification_enabled = this.enabledNotifications;
    this.alertRule.cooldown_enabled = this.enabledCooldown;
    this.alertRule.cooldown_period = this.selectedCooldownPeriod;
    this.alertRule.device_id = this.selectedDeviceID;
    this.alertRule.device_name = this.selectedDeviceName;
    this.alertRule.stats_name = this.alertTrigger.value;
    this.alertRule.option = this.selectedOption;
    this.alertRule.operator = this.selectedComparison;
    this.alertRule.threshold = Number(this.threshold);
    if(this.alertTrigger.value == 'login_attempts'){
      this.alertRule.consecutive_periods = Number(this.count);
      this.alertRule.period = this.loginSelectedPeriod;
    }else if(this.alertTrigger.value == 'ids_stats' || this.alertTrigger.value == 'threat_stats'){
      this.alertRule.period = this.selectedPeriod;
    }else{
    this.alertRule.consecutive_periods = Number(this.consecutive_periods);
    this.alertRule.period = this.selectedPeriod;
    }
    this.alertRule.alert_level = this.selectedAlertLevel;
    this.alertRule.email = this.receiverEmail;
    this.alertRule.phone = this.phone;
    this.alertRule.customer_id = LocalS.getCID();
    this.loading = true;
    let response = this.alertService.editAlertRule(this.alertRule);
    response.subscribe(res => {
      if (res.status == 200 || res.status == 201) {
        this.toastrService.success('', "Alert Rule Edited Successfully", { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
        this.activeModal.close(this.alertRule);
      }
    }, err => {
        this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
    });
  }
  cancel() {
    this.activeModal.close(false);
  }
}
