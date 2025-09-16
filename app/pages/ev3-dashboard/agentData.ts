export class AgentData {
    siem_alert_rule_level:string;
    siem_alert_agent_name:string;
    siem_alert_agent_id:string;
    alert_count:string;
    _id:string;
    // siem_alert_rule_level:string;
    // siem_alert_agent_name:string;
    siem_agent_name:string;
    siem_agent_ip:string;
   agent_id?:string;
   agent_name?:string;
   agent_ip?:string;
    siem_agent_id:string;
    // alert_count:string;
    siem_alert_agent_ip:string;
    siem_agent_group:string;
    GPG:string;
    group:string;
    NIST:string;
    GDPR:string;
    PCI:string;
    TSC:string;
    sms:boolean;
    email:boolean;
    time_period:string;
    report :string;
    name:string;
    data:{
    agent_details:[],
    group:string;
    agent_id?:string;
    siem_agent_id:string
    }
  }
  