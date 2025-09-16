export class AlertDetails {
  _id: string;
  lastFinishedAt: string;
  data: {
    alert_enabled: boolean;
    notification_enabled: boolean;
    device_id: string;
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
    device_name: string;
    stats_name: string;
    email: string;
    phone: string;
    ospf_stats_tunnels?: string;

  }
}
