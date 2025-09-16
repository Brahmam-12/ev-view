export class SiemAgent {
    siem_agent_name:string;
    siem_agent_id:string;
    siem_agent_group:string;
    siem_agent_ip:string;
    total_bytes_in:number;
    total_bytes_out:number;
    config: {
  config:{
        username: string;

        ipAddress: string;

        group: string;

        antivirus: boolean; 
        antiSpam: boolean; 
        ids: boolean; 
        dlp: boolean; 
        urlFilter: boolean; 
        dnsFilter: boolean; 
        ddosBlock: boolean;
        email:boolean
  }
  }
}