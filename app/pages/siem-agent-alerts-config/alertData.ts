export class AlertData1 {
    alert_id:string;
    _id:string;
    name: string;
    agent_name: string;
    group: string;
    GPG: string;
    HIPAA: string;
    NIST: string;
    TSC: string;
    PCI: string;
    email: boolean;
    sms: boolean;
    customer_id?:string;
    device_id?:string;
    period:string;
    agent_details=[]
   // name:"TopOutboundApplication", agent_name: result.siem_alert_agent_name,agent_ip:result.siem_alert_agent_ip, group: result.siem_agent_group,GPG:'8'|| result.GPG,HIPAA:"7" || result.GDPR,NIST:"9" || result.NIST,PCI:"5" || result.PCI,TSC:"4"||result.TSC,sms:1,email:1,time_period:'5 minutes' || result.time_period,GDPR:"12" || result.GDPR,report:"5 minutes"
  }
  