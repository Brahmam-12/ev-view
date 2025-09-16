import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../analytics.service';
import { TextAlert } from './textAlerts';
import { LocalS } from 'app/auth/utils/Locstorage';

@Component({
  selector: 'device-alerts',
  templateUrl: './device-alerts.component.html',
  styleUrls: ['./device-alerts.component.scss'],
  providers:[LocalS]
})
export class DeviceAlertsComponent implements AfterViewInit, OnDestroy {
  criticalAlerts = [];
  majorAlerts = [];
  warningAlerts = [];
  infoAlerts = [];
  loading = false;
  timeFormat:any;
  time:any;

  alertTriggers = {
    'device_route_overlay_status': "Device Route Overlay Status",
    'device_status': "Device Status",
    'isp_status': "ISP Status",
    'line_failover_status':"Line Failover Status",
    'router_status': "Router Status",
    'bw_download': "Interface Bandwidth Download",
    'bw_upload': "Interface Bandwidth Upload",
    'interface_stats_latency': "Interface Latency",
    'interface_stats_jitter': "Interface Jitter",
    'interface_stats_pktloss': "Interface Packet Loss",
    'ipsec_tunnel': "IPSec Tunnel Status",
    'tunnel': "MPSec Overlay Status",
    'tunnel_stats_latency': "MPSec Overlay Latency",
    'tunnel_stats_jitter': "MPSec Overlay Jitter",
    'tunnel_stats_pktloss_in': "MPSec Overlay Packet Loss In",
    'tunnel_stats_pktloss_out': "MPSec Overlay Packet Loss Out",
    'wan_data_rate_stats_inbound': "WAN Data Rate Inbound",
    'wan_data_rate_stats_outbound': "WAN Data Rate Outbound",
    'cpu_used_percent': "CPU Utilization",
    'memory_used_percent': "Memory Utilization",
    'login_attempts':"Login Status",
    'bgp_stats':"BGP Status",
    'ospf_stats':"OSPF Status",
    'ids_stats':"IDS Status",
    'threat_stats':"Threat Status",
    'temp_stats':"CPU Temeprature Stats"
  };

  sub: any;

  constructor(private analyticsService: AnalyticsService,private local:LocalS) { }

  ngAfterViewInit() {
    this.timeFormat = LocalS.getCurrentTime();
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null)
        this.getTextAlerts();
    });

    this.time = this.analyticsService.currentTime.subscribe((value:string) =>{
      if (value != null) {
        this.timeFormat = value;
        this.getTextAlerts()
      }
    })
  }

  getTextAlerts() {
    this.criticalAlerts = [];
    this.majorAlerts = [];
    this.warningAlerts = [];
    this.infoAlerts = [];
    this.loading = true;
    this.analyticsService.getTextAlerts().subscribe((data: TextAlert[]) => {
      data.forEach(result => {
        let date = this.local.time_format(result.time,this.timeFormat)
        let tempData = "";
        if (result.data.wan_interface != null) {
          // getting from  eth1,2,3,4  and 21,22 like that.so reducing 20 for VWAN or 0  for WAN Interface here
          let interface_label_name=(Number(result.data.wan_interface)) >20?"VWAN" + (Number(result.data.wan_interface) - 20):"WAN" + (Number(result.data.wan_interface));
          tempData += " - " +interface_label_name;
          tempData += " - " + result.data.isp_name;
        } else if (result.data.isp_name != null) {
          tempData += " - " + result.data.isp_name;
        } else if (result.data.port != null) {
          let interface_label_name=(Number(result.data.port) - 1) >20?"VWAN" + (Number(result.data.port) - 21):"WAN" + (Number(result.data.port) - 1);
          tempData += " - " + interface_label_name;
        } else if (result.data.vpn_name != null) {
          tempData += " - " + result.data.vpn_name;
        } else if (result.data.tunnel_name != null) {
          tempData += " - " + result.data.tunnel_name;
        } else if (result.data.ip_address != null && result.data.username != null) {
          tempData += " - " + result.data.ip_address + " - " + result.data.username;
        }
        if (result.stats_name == 'isp_status') {
          if(result.data.threshold == 'down'){
          tempData += " Down "
          }else{
            tempData += " Up "
          }
          //tempData += result.data.threshold
        } else if (result.stats_name == 'line_failover_status') {
          if (Number(result.data.threshold) >= 100) {
            tempData += result.data.wan_interface + " reached 100% threshold";
          } else if (Number(result.data.threshold) >= 95) {
            tempData += result.data.wan_interface + " reached 95% threshold";
          } else if (Number(result.data.threshold) >= 90) {
            tempData += result.data.wan_interface + " reached 90% threshold";
          } else if (result.data.threshold == "down") {
            tempData += result.data.wan_interface + " line deactivated";
          } else if (result.data.threshold == "up") {
            tempData += result.data.wan_interface + " line activated";
          }
        } else if (result.stats_name == 'device_status') {
          tempData += " Down "
        } else if (result.stats_name == 'bgp_stats') {
          tempData += " - "+ result.data.name + " - "+ result.data.neighbor_ip + " - " + " Down "
        } else if(result.stats_name =='ospf_stats'){
          tempData += " - "+ result.data.name + " - " + result.data.neighbor_id + " - " +  " Down "
        } else if (result.stats_name == 'device_route_overlay_status') {
          tempData += " Down "
        } else if (result.stats_name == 'interface_stats_latency' || result.stats_name == 'interface_stats_jitter' || result.stats_name == 'tunnel_stats_latency' || result.stats_name == 'tunnel_stats_jitter' ) {
          tempData += " Reached " + result.data.thresholdValue + "ms threshold"
        } else if (result.stats_name == 'ipsec_tunnel' || result.stats_name == 'tunnel') {
          tempData += " Down "
        } else if (result.stats_name == 'bw_upload' || result.stats_name == 'bw_download' || result.stats_name == 'tunnel_stats_pktloss_in' || result.stats_name == 'tunnel_stats_pktloss_out' || result.stats_name == 'interface_stats_pktloss') {
          tempData += " Reached " + result.data.thresholdValue + "% threshold"
        } else if (result.stats_name == 'cpu_used_percent' || result.stats_name == 'memory_used_percent') {
          tempData += " Reached " + result.data.thresholdValue + "% threshold"
        } else if (result.stats_name == 'login_attempts') {
          tempData += " Failed " + result.data.consecutive_periods + "attempts"
        } else if (result.stats_name == 'wan_data_rate_stats_inbound' || result.stats_name == 'wan_data_rate_stats_outbound') {
          tempData += " Reached " + result.data.thresholdValue + "Mbps threshold"
        }else if(result.stats_name == 'ids_stats'){
          tempData +=  result.data.src_ip +" - "+result.data.dst_ip +" - "+ result.data.severity +" - "+ result.data.classtype
        } else if(result.stats_name == 'threat_stats'){
          tempData += result.data.threat_dest_ip +" - "+ result.data.threat_severity +" - "+ result.data.threat_type +" - "+result.data.threat_name
        }else if(result.stats_name == 'temp_stats'){
          tempData += result.data.label + ' - -' +" Reached " + result.data.temp_value + "°C threshold"
        }  else {
          tempData += result.data.wan_interface + " Down "
        }
        if (result.alert_level == 1) {
          this.criticalAlerts.push({ time: date, stats_name: this.alertTriggers[result.stats_name], data: tempData });
        } else if (result.alert_level == 2) {
          this.majorAlerts.push({ time: date, stats_name: this.alertTriggers[result.stats_name], data: tempData });
        } else if (result.alert_level == 3) {
          this.warningAlerts.push({ time: date, stats_name: this.alertTriggers[result.stats_name], data: tempData });
        } else if (result.alert_level == 4) {
          this.infoAlerts.push({ time: date, stats_name: this.alertTriggers[result.stats_name], data: tempData });
        }
      });
      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
  }
}
