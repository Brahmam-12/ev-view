export class TextAlert {
  alert_level: number;
  stats_name: string;
  time: string;
  data: {
    count: string;
    state: string;
    isp_name?: string;
    name?:string;
    wan_interface?: number; // same as port
    port?: number; // same as wan interface
    vpn_name?: string; //mpsec overlay
    tunnel_name?: string; //ipsec tunnels
    ip_address?:string;//login
    username?:string;
    thresholdValue?:string;
    consecutive_periods?:string;
    threshold?:string;
    neighbor_ip:string;
    neighbor_id:string;
    src_ip:string;
    threat_dest_ip:string;
    threat_severity:string;
    threat_type:string;
    threat_name:string;
    dst_ip:string;
    severity:string;
    classtype:string;
    temp_value?:string;
    label?:string;
  }
}
