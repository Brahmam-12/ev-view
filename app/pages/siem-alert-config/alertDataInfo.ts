export class AlertDataInfo {
    _id?: string;
    data: {
      alert_id:string;
      enable_alert: boolean;
      stats_name: string;
      period: string;
      level: string;
      username: string;
      email?: string;
      password: string;
      customer_id:string;
      customer_name: string;
      server_ip:string;
      phone:string;
      location:string
      
    }
  }
  