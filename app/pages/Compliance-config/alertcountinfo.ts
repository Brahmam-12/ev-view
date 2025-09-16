export class alertsInfo{
    alert_level:string;
    alert_description:string;
    alert_rule_id:string;
    alert_gentime:string;
    siem_alert_agent_ip:string;
    siem_alert_agent_name:string;
    siem_alert_agent_location:string;
    customer_name:string;
    tactic_name:string;
    nist_name:string;
    hipa_name:string;
    gdpr_name:string;
    pci_name:string;
    tsc_name:string;
    gpg_name:string;
    mitre_name:string;


}

export class AlertCount{
    device_id:string;
    ip:string;
    agentname:string;
    hipaa_alert_count:string;
    gdpr_alert_count:string;
    pci_alert_count:string;
    tsc_alert_count:string;
    gpg_alert_count:string;
    mitre_alert_count:string;
    nist_alert_count:string;


}