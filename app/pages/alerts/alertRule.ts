export class AlertRule {
  alert_id?: string;
  alert_enabled: boolean;
  cooldown_enabled: boolean;
  cooldown_period?: string;
  notification_enabled: boolean;
  device_id: string;
  device_name?: string;
  stats_name?: string;
  option: string;
  operator: string;
  threshold: number;
  consecutive_periods: number;
  period: string;
  ipsec_tunnels?: string;
  bgp_stats_tunnels?: string;
  mpsec_tunnels?: string;
  interfaces?: string;
  alert_level: string;
  description?: string;
  email?: string;
  phone?: string;
  customer_id?: string;
  ospf_stats_tunnels?: string;
  temp_value?:number;
}
