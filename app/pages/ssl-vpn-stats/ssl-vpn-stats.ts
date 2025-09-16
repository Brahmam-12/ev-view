export class SslVpnStatsData {
    time_created:string;    
    time_expired:string;
    profile_name: string; // same as port    
    bytes_in :number;
    bytes_out:number;
    real_ip:string;
    virtual_ip:string;
   utc_time:string;
   login_time:string;
   total_bytes?:string;
   total_hours?:string;
   total_minutes?:string;
   total_seconds?:number;
   type?:string

}
