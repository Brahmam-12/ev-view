import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../analytics.service';
import { NbThemeService } from '@nebular/theme';
import { MpSecStatus } from './mpsecStatus';
import { ispName } from './ispName';

@Component({
  selector: 'mpsec-status',
  templateUrl: './mpsec-status.component.html',
  styleUrls: ['./mpsec-status.component.scss']
})
export class MpsecStatusComponent implements AfterViewInit, OnDestroy {
  tunnels = [];
  loading = false;
  isDark = false;
  sub: any;
  ISPName=[]
  themeSub: any;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService) { }

  ngAfterViewInit() {
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null)
        this.getData();
    });

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  getISP(){
    this.ISPName = [];
    this.analyticsService.getISPName().subscribe((data:ispName[]) =>{
      if (data.length != 0) {
        data.forEach(result =>{
          let wan_int = "eth"+ (parseInt(result.wan_interface)-1)
          this.ISPName.push({wan_interface:wan_int,isp_name:result.isp_name})
        })
      }
    })
   }
  
  getData() {
    this.getISP();
    this.tunnels = [];
    this.loading = true;
    let isp_name;
    this.analyticsService.getTunnelStats("5 minutes").subscribe((data: MpSecStatus[]) => {
      if (data.length != 0) {
        data.forEach(result => { 
          isp_name = this.ISPName.find(el => el.wan_interface === result.interface)?.isp_name || '';
          console.log(isp_name)  
          let wan_int = result.interface.slice(3, result.interface.length);
         // getting from  eth1,2,3,4  and 21,22 like that.so reducing 20 for VWAN or 0  for WAN Interface here 
         let interface_label_name=(Number(wan_int)) >20?"VWAN" + (Number(wan_int) - 20):"WAN" + (Number(wan_int));           
         let wanInterface = interface_label_name;
            
          let isUp = false;
          let primary = "Backup";
          let latency: any;
          let avgLatency = (result.average_latency / 1000).toFixed(0);
          let jitter: any;
          let pktLossIn: any;
          let pktLossOut: any;

          if (result.is_up)
            isUp = true;
          if (result.is_primary)
            primary = "Primary";

        if (result.latency != null){
              latency = (result.latency / 1000).toFixed(0);
              if(latency < 1){
                latency="<1"
              }
            }   
            else
              latency = "";
  
            if (result.jitter != null && result.jitter>=1)
              jitter = (result.jitter)
            else if(result.jitter<1)
              jitter = '<1'
            else
              jitter = "";

          if (result.pkt_loss_in != null)
            pktLossIn = result.pkt_loss_in;
          else
            pktLossIn = "";

          if (result.pkt_loss_out != null)
            pktLossOut = result.pkt_loss_out;
          else
            pktLossOut = "";

          this.tunnels.push({
            name: result.vpn_name, local_ip: result.local_ip, remote_ip: result.remote_ip, wan: wanInterface,isp_name:isp_name, weight: result.weight,
            status: isUp, state: primary, latency: latency, avgLatency: avgLatency, jitter: jitter, avgJitter: result.average_jitter,
            pktLossIn: pktLossIn, pktLossOut: pktLossOut, avgPktLossIn: result.average_in_pkt_loss, avgPktLossOut: result.average_out_pkt_loss
          });
        });
      } else {
        this.tunnels = [{
          name: "No Data", local_ip: "-", remote_ip: "-", wan: "-", status: false, weight: "-",isp_name:"-", state: "-", latency: "-", avgLatency: "-",
          jitter: "-", avgJitter: "-", pktLossIn: "-", pktLossOut: "-", avgPktLossIn: "-", avgPktLossOut: "-"
        }];
      }

      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
