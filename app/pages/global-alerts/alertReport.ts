export class AlertReport {
  time_period?: string;
  device_id?: string;
  wan_interface?: number;
  isp_name?: string;
  isp_up?: number;
  router_up?: number;
  percent?: string;
  time?: string;
  latency?: string;
  jitter?: string;
  packetloss?: string;
  pkt_loss_in?: string;
  pkt_loss_out?: string;
  port?: number;
  in_rate?: string;
  out_rate?: string;
  status?: string;
  is_up?: string;
  cpu_util?: string;
  mem_util?: string;
  tunnel_name?: string;
  vpn_name?: string;
  count?:string;
  name: string;
  state: string;
  label?: string;
  current?: string;

}
