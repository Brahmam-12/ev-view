export class TextAlert {
  device_name: string;
  stats_name: string;
  time?: string;
  alert_agent?:string;
  alert_agent_id?:string;
  alert_level?:string;
  location?:string;
  data: {
    alert_agent?:string;
    alert_agent_id?:string;
    alert_level?:string;
    location?:string;
    count: string;
    state: string;
    isp_name?: string;
    name?:string;
    thresholdValue?:string;
    consecutive_periods? :string,
    wan_interface?: number; // same as port
    port?: number; // same as wan interface
    vpn_name?: string; //mpsec overlay
    tunnel_name?: string; //ipsec tunnels
    ip_address?:string;//loginstats
    username?:string;//loginstats
    threshold:string;
    neighbor_ip:string;
    neighbor_id:string;
    src_ip:string;
    dst_ip:string;
    severity:string;
    classtype:string;
    threat_dest_ip?:string;
    threat_severity?:string;
    threat_type?:string;
  threat_name?:string;
  temp_value?:string;
  label?:string;
  current?:string

  }
}
