export class SiemInfo {
    siem_agent_name:string;
    siem_agent_id:string;
    siem_agent_group:string;
    siem_agent_ip:string;
    bytes_in:number;
    bytes_out:number;
    config: {
  config:{
        username: string;
        ipAddress: string;
        group: string;
        nistalert: boolean; 
        hipaalert: boolean; 
        gdpralert: boolean; 
        pcialert: boolean; 
        tscalert: boolean; 
        gpgalert: boolean; 
        mitrealert: boolean;
        
      
  }
  }
}