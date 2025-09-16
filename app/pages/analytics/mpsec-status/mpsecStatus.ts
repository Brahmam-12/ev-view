export class MpSecStatus {

  vpn_name: string;
  remote_ip: string;
  local_ip: string;
  wan_index: number;
  interface: string;
  weight: string;
  is_up: number;
  is_primary: number;

  latency: number;

  average_latency: number;

  jitter: number;

  average_jitter: number;

  pkt_loss_in: number;

  pkt_loss_out: number;

  average_in_pkt_loss: number;

  average_out_pkt_loss: number;

}

