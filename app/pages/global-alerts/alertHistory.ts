export class AlertHistory {
  time: string;
  data: {
    count: string;
    state: string;
    isp_name?: string;
    wan_interface?: number; // same as port
    port?: number; // same as wan interface
    vpn_name?: string; //mpsec overlay
    tunnel_name?: string; //ipsec tunnels
    alert_type?: string; // device route overlay status
  }
}
