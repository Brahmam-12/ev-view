import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { JSONutils } from '../../auth/utils/JSONUtils';
import { AppTableStats1 } from '../statistics/application/speedTableData';
import { DeviceInfo } from '../devices/deviceInfo';
import { TextAlert } from './device-alerts/textAlerts';
import { SystemUptime } from './device-info/systemUptime';
import { DeviceStatus } from './device-info/deviceStatus';
import { ReportTime } from './device-info/reportTime';
import { IfaceStatus } from './interface-status/ifaceStatus';
import { ispUptimeStats } from './isp-uptime/ispUptimeStats';
import { MpSecStatus } from './mpsec-status/mpsecStatus';
import { IfaceDiagStats } from './interface-diagnostics/ifaceDiagStats';
import { WanDataRateInStats } from './device-wan-data-rate-inbound-chart/wanDataRateInStats';
import { WanDataRateOutStats } from './device-wan-data-rate-outbound-chart/wanDataRateOutStats';
import { InboundStats } from './device-bwutil-inbound-chart/inboundStats';
import { OutboundStats } from './device-bwutil-outbound-chart/outboundStats';
import { AppVisibilityStats } from './application-visibility-chart/appVisibilityStats';
import { LatencyStats } from './device-latency-chart/latencyStats';
import { JitterStats } from './device-jitter-chart/jitterStats';
import { PacketLossStats } from './device-packet-loss-chart/packetLossStats';
import { CpuMemStats } from './cpu-mem-chart/cpuMemStats';
import { WanOptIPs } from './wan-opt-stats-chart/wanOptIPs';
import { WanOptStats } from './wan-opt-stats-chart/wanOptStats';
import { ConversationStats } from './top-conversations/conversationStats';
import { DiskUsageStats } from '../statistics/system/diskUsageStats';
import { WanDataRateAllStats } from '../statistics/wan-data-rate/wanDataRateAllStats';
import { InterfaceAllStats } from '../statistics/interface/interfaceAllStats';
import { TunnelIPs } from '../statistics/tunnel/tunnelIPs';
import { TunnelStatus } from '../statistics/tunnel/tunnelStatus';
import { TunnelLatency } from '../statistics/tunnel/tunnelLatency';
import { TunnelJitter } from '../statistics/tunnel/tunnelJitter';
import { TunnelPktLoss } from '../statistics/tunnel/tunnelPktLoss';
import { AHStats } from '../statistics/interface/ahStats';
import { ESPStats } from '../statistics/interface/espStats';
import { GREStats } from '../statistics/interface/greStats';
import { ICMPStats } from '../statistics/interface/icmpStats';
import { TCPStats } from '../statistics/interface/tcpStats';
import { UDPStats } from '../statistics/interface/udpStats';
import { IfaceStats } from '../statistics/interface/ifaceStats';
import { IPSecStatus } from '../statistics/ipsec/ipsecStatus';
import { IPSecTunnel } from '../statistics/ipsec/ipsecTunnel';
import { IPSecTunnelStatus } from '../statistics/ipsec/ipsecTunnelStatus';
import { QosRules } from '../statistics/qos/qosRules';
import { QosTrafficInbound } from '../statistics/qos/qosTrafficInbound';
import { QosTrafficOutbound } from '../statistics/qos/qosTrafficOutbound';
import { QosLossInbound } from '../statistics/qos/qosLossInbound';
import { QosLossOutbound } from '../statistics/qos/qosLossOutbound';
import { AppPatternStats } from './application-usage-pattern/appPatternStats';
import { AppHostsStats } from '../statistics/application/appHostsStats';
import { AppProtocolsStats } from '../statistics/application/appProtocolsStats';
import { MpSecQosRules } from '../statistics/mpsec-qos/mpsecQosRules';
import { MpSecQosSites } from '../statistics/mpsec-qos/mpsecQosSites';
import { MpSecQosLocalIPs } from '../statistics/mpsec-qos/mpsecQosLocalIPs';
import { MpSecQosRemoteIPs } from '../statistics/mpsec-qos/mpsecQosRemoteIPs';
import { MpSecQosTrafficInbound } from '../statistics/mpsec-qos/mpsecQosTrafficInbound';
import { MpSecQosTrafficOutbound } from '../statistics/mpsec-qos/mpsecQosTrafficOutbound';
import { MpSecQosLossInbound } from '../statistics/mpsec-qos/mpsecQosLossInbound';
import { MpSecQosLossOutbound } from '../statistics/mpsec-qos/mpsecQosLossOutbound';
import { AppTableStats } from '../statistics/application/appTableStats';
import { AppBandWidth } from '../statistics/application/appBandWidth';
import { AppUserStats } from '../statistics/application/appUserStats';
import { LoginStatsData } from '../login-stats/loginstatsData';
import { ispName } from './mpsec-status/ispName';
import { InboundData } from '../details-pages/top-host/inboundData';
import { OutboundData } from '../details-pages/top-host/outboundData';
import { ProtocolData } from '../details-pages/top-protocols/protocolData';
import { ProtocolDetailsData } from '../details-pages/top-protocols-details/ProtocolDetailsData';
import { PatternData } from '../details-pages/top-patterns/patternData';
import { PatternsDetailsData } from '../details-pages/top-patterns-details/patternsDetailsData';
import { ApplicationData } from '../details-pages/top-applications/applicationData';
import { ApplicationDetailsData } from '../details-pages/top-applications-details/applicationDetailsData';
import { UserData } from '../details-pages/top-users/userData';
import { UserDetailsData } from '../details-pages/top-users-details/userDetailsData';
import { TopHostDetailsTable } from '../details-pages/top-host-details/topHostDetailsTable';
import { ConversationData } from '../details-pages/top-conversations/conversationData';
import { CustomerName } from '../details-pages/customerData';
import { BgpData } from '../statistics/bgp/bgpData';
import { BgpStatus } from '../statistics/bgp/bgpStatus';
import { BgpTunnel } from '../statistics/bgp/bgpTunnel';
import { BgpTunnelStatus } from '../statistics/bgp/bgpTunnelStatus';
import { OspfTunnel } from '../statistics/ospf/ospfTunnel';
import { OspfStatus } from '../statistics/ospf/ospfStatus';
import { OspfTunnelStatus } from '../statistics/ospf/ospfTunnelStatus';
import { OspfData } from '../statistics/ospf/ospfData';
import { SslVpnStatsData } from '../ssl-vpn-stats/ssl-vpn-stats';
import { BlockedData } from '../blocked-data/blocked-data';
import { SiemAgent } from '../user-block-config/agent';
import { FirewallConfig } from '../user-block-config/firewallConfig';
import { CustomerInfo } from '../user-block-config/customerInfo';
import { SiemConfig } from '../user-block-config/siem_config';
import { ScanData } from '../scan-reports/scanInfo';
import { TempStats } from '../statistics/system/tempStats';
import { LiveStats } from '../statistics/system/liveStats';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private hostname = window.location.host;

  currentDevice = new BehaviorSubject<string>(null);
  currentDeviceName = new BehaviorSubject<string>(null);
  currentUser = new BehaviorSubject<{ userIp: string | null, userName: string | null }>({ userIp: null, userName: null });
  currentTime = new BehaviorSubject<string>(null);
  alertType = new BehaviorSubject<string>(null);

  constructor(private http: HttpClient) { }

  getAllDevices(): Observable<DeviceInfo[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/devices/all";
    let items = this.http.get<DeviceInfo[]>(tempURL, { headers: JSONutils.getHeaders() });
    return items;
  }

  getTimePeriod() {
    let tempURL = "https://10.2.5.232/fp/api/v1/utils/timeperiod";
    let items = this.http.get(tempURL, { headers: JSONutils.getHeaders() });
    console.log(items, "itmes")
    return items;
  }

  getCustomerName(): Observable<CustomerName> {
    console.log(this.currentDevice.value)
    let tempURL = "https://10.2.5.232/fp/api/v1/devices/data/" + this.currentDevice.value + "/name";
    return this.http.get<CustomerName>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getDeviceInfo(): Observable<DeviceInfo[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/devices/" + this.currentDevice.value;
    return this.http.get<DeviceInfo[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getTextAlerts(): Observable<TextAlert[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/alertlog/" + this.currentDevice.value + "/all";
    return this.http.get<TextAlert[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getDeviceStatus(): Observable<DeviceStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/devicestatus/data/" + this.currentDevice.value + "/status";
    return this.http.get<DeviceStatus[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getLastReportTime(): Observable<ReportTime> {
    let tempURL = "https://10.2.5.232/fp/api/v1/devicestatus/data/" + this.currentDevice.value + "/lastreptime";
    return this.http.get<ReportTime>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getSysUptime(): Observable<SystemUptime[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/systemstats/data/" + this.currentDevice.value + "/uptime";
    return this.http.get<SystemUptime[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getInterfaceStatus(interval: string): Observable<IfaceStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/ifacestatus";
    return this.http.get<IfaceStatus[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getISPUptime(interval: string): Observable<ispUptimeStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/ispuptime";
    return this.http.get<ispUptimeStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getTunnelStats(interval: string): Observable<MpSecStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecpathstats/data/" + this.currentDevice.value + "/mpsecpathstats";
    return this.http.get<MpSecStatus[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWanDataRateInboundStats(interval: string): Observable<WanDataRateInStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/wandataratestats/data/" + this.currentDevice.value + "/indatarate";
    return this.http.get<WanDataRateInStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWanDataRateOutboundStats(interval: string): Observable<WanDataRateOutStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/wandataratestats/data/" + this.currentDevice.value + "/outdatarate";
    return this.http.get<WanDataRateOutStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getInboundStats(interval: string): Observable<InboundStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/bwutil/inbound";
    return this.http.get<InboundStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getOutboundStats(interval: string): Observable<OutboundStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/bwutil/outbound";
    return this.http.get<OutboundStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getAppVisibleStats(interval: string): Observable<AppVisibilityStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/usage";
    return this.http.get<AppVisibilityStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', '15') });
  }

  getAppPatternStats(interval: string, patterns_start_time: string, patterns_end_time: string): Observable<AppPatternStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/patterns";
    return this.http.get<AppPatternStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', patterns_start_time).set('toDateTime', patterns_end_time) });
  }

  getLatencyStats(interval: string): Observable<LatencyStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/latency";
    return this.http.get<LatencyStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getJitterStats(interval: string): Observable<JitterStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/jitter";
    return this.http.get<JitterStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getPacketLossStats(interval: string): Observable<PacketLossStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/packetloss";
    return this.http.get<PacketLossStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getCPUMemStats(interval: string): Observable<CpuMemStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/systemstats/data/" + this.currentDevice.value + "/all/";
    return this.http.get<CpuMemStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWanOptIps(): Observable<WanOptIPs[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/wanoptstats/data/" + this.currentDevice.value + "/remotesites";
    return this.http.get<WanOptIPs[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getWanOptStats(interval: string, ip_address: string): Observable<WanOptStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/wanoptstats/data/" + this.currentDevice.value + "/wanoptstats";
    return this.http.get<WanOptStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip_address', ip_address) });
  }

  getIfaceDiagStats(interval: string): Observable<IfaceDiagStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/ifacediagstats/data/" + this.currentDevice.value + "/ifacediagstats";
    return this.http.get<IfaceDiagStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getTopConversations(interval: string, conversations_start_time: string, conversations_end_time: string): Observable<ConversationStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/sessions";
    return this.http.get<ConversationStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', conversations_start_time).set('toDateTime', conversations_end_time) });
  }

  getTopUserStats(interval: string, users_start_time: string, users_end_time: string): Observable<AppUserStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/users";
    return this.http.get<AppUserStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', users_start_time).set('toDateTime', users_end_time) });
  }





  // Statistics System
  getDiskUsage(): Observable<DiskUsageStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/systemstats/data/" + this.currentDevice.value + "/diskusage";
    return this.http.get<DiskUsageStats[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  // Statistics WAN Data Rate
  getWanDataRateAllStats(interval: string): Observable<WanDataRateAllStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/wandataratestats/data/" + this.currentDevice.value + "/details";
    return this.http.get<WanDataRateAllStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  // Statistics Interface
  getInterfaceAllStats(interval: string): Observable<InterfaceAllStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/details";
    return this.http.get<InterfaceAllStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getTCPStats(interval: string): Observable<TCPStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/tcpcount";
    return this.http.get<TCPStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getUDPStats(interval: string): Observable<UDPStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/udpcount";
    return this.http.get<UDPStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getESPStats(interval: string): Observable<ESPStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/espcount";
    return this.http.get<ESPStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getGREStats(interval: string): Observable<GREStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/grecount";
    return this.http.get<GREStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getICMPStats(interval: string): Observable<ICMPStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/icmpcount";
    return this.http.get<ICMPStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getAHStats(interval: string): Observable<AHStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/ahcount";
    return this.http.get<AHStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getIfaceStats(interval: string): Observable<IfaceStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/ispstatus";
    return this.http.get<IfaceStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  // Statistics Application  
  getAppVisibleAllStats(interval: string, applications_start_time: string, applications_end_time: string): Observable<AppVisibilityStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/usage";
    return this.http.get<AppVisibilityStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time) });
  }

  getAppVisibleAllStatsUpload(interval: string): Observable<AppBandWidth[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/uploadbw";
    return this.http.get<AppBandWidth[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getAppVisibleAllStatsDownload(interval: string): Observable<AppBandWidth[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/downloadbw";
    return this.http.get<AppBandWidth[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getAppHostsStats(interval: string, hosts_start_time: string, hosts_end_time: string): Observable<AppHostsStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/hosts";
    return this.http.get<AppHostsStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', hosts_start_time).set('toDateTime', hosts_end_time) });
  }

  getAppProtocolStats(interval: string, protocols_start_time: string, protocols_end_time: string): Observable<AppProtocolsStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/protocols";
    return this.http.get<AppProtocolsStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', protocols_start_time).set('toDateTime', protocols_end_time) });
  }

  getAppTable(interval: string, rows: string, sessions_start_time: string, sessions_end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rows', rows).set('fromDateTime', sessions_start_time).set('toDateTime', sessions_end_time) });
  }

  // Statistics MPSec Overlay
  getTunnelRemoteIPs(): Observable<TunnelIPs[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecpathstats/data/" + this.currentDevice.value + "/mpsecpaths";
    return this.http.get<TunnelIPs[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getTunnelConnectionStatus(interval: string, remote_ips: any): Observable<TunnelStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecpathstats/data/" + this.currentDevice.value + "/mpsecpath/status";
    return this.http.get<TunnelStatus[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('remoteips', remote_ips) });
  }

  getTunnelLatency(interval: string, remote_ips: any): Observable<TunnelLatency[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecpathstats/data/" + this.currentDevice.value + "/mpsecpath/latency";
    return this.http.get<TunnelLatency[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('remoteips', remote_ips) });
  }

  getTunnelJitter(interval: string, remote_ips: any): Observable<TunnelJitter[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecpathstats/data/" + this.currentDevice.value + "/mpsecpath/jitter";
    return this.http.get<TunnelJitter[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('remoteips', remote_ips) });
  }

  getTunnelPktLoss(interval: string, remote_ips: any): Observable<TunnelPktLoss[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecpathstats/data/" + this.currentDevice.value + "/mpsecpath/pktloss";
    return this.http.get<TunnelPktLoss[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('remoteips', remote_ips) });
  }


  // Statistics IPSec Tunnel
  getIPSecInfo(): Observable<IPSecStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/ipsectunnelstats/data/" + this.currentDevice.value + "/tunnelstats";
    return this.http.get<IPSecStatus[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', "1 minutes") });
  }

  getOspfInfo(): Observable<OspfStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/ospfstats/data/" + this.currentDevice.value + "/ospfstats";
    return this.http.get<OspfStatus[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', "1 minutes") });
  }


  getOspfTunnels(): Observable<OspfTunnel[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/ospfstats/data/" + this.currentDevice.value + "/ospfname";
    return this.http.get<OspfTunnel[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getOspfTunnelStatus(interval: string, name: string): Observable<OspfTunnelStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/ospfstats/data/" + this.currentDevice.value + "/ospf/statusgraph";
    return this.http.get<OspfTunnelStatus[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('name', name) });
  }
  getOspfTable(interval: string, name: string): Observable<OspfData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/ospfstats/data/" + this.currentDevice.value + "/ospf/status";
    return this.http.get<OspfData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('name', name) });
  }

  getIPSecTunnels(): Observable<IPSecTunnel[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/ipsectunnelstats/data/" + this.currentDevice.value + "/tunnels";
    return this.http.get<IPSecTunnel[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getIPSecTunnelStatus(interval: string, tunnelName: string): Observable<IPSecTunnelStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/ipsectunnelstats/data/" + this.currentDevice.value + "/tunnels/status";
    return this.http.get<IPSecTunnelStatus[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('tunnelname', tunnelName) });
  }

  //Statistics Bgp

  getBgpInfo(): Observable<BgpStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/bgpstats/data/" + this.currentDevice.value + "/bgpstats";
    return this.http.get<BgpStatus[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', "1 minutes") });
  }

  getBgpTunnels(): Observable<BgpTunnel[]> {
    console.log(this.currentDevice.value, 'val')
    let tempURL = "https://10.2.5.232/fp/api/v1/bgpstats/data/" + this.currentDevice.value + "/bgpname";
    return this.http.get<BgpTunnel[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getBgpTunnelStatus(interval: string, tunnelName: string): Observable<BgpTunnelStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/bgpstats/data/" + this.currentDevice.value + "/bgp/statusgraph";
    return this.http.get<BgpTunnelStatus[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('name', tunnelName) });
  }

  getBgpTable(interval: string, tunnelName: string): Observable<BgpData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/bgpstats/data/" + this.currentDevice.value + "/bgp/status";
    return this.http.get<BgpData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('name', tunnelName) });
  }



  // Statistics QoS
  getQosRules(): Observable<QosRules[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/qosstats/data/" + this.currentDevice.value + "/rules";
    return this.http.get<QosRules[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getQosTrafficInbound(interval: string, rulename: string): Observable<QosTrafficInbound[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/qosstats/data/" + this.currentDevice.value + "/traffic/inbound";
    return this.http.get<QosTrafficInbound[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rulename', rulename) });
  }

  getQosTrafficOutbound(interval: string, rulename: string): Observable<QosTrafficOutbound[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/qosstats/data/" + this.currentDevice.value + "/traffic/outbound";
    return this.http.get<QosTrafficOutbound[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rulename', rulename) });
  }

  getQosLossInbound(interval: string, rulename: string): Observable<QosLossInbound[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/qosstats/data/" + this.currentDevice.value + "/loss/inbound";
    return this.http.get<QosLossInbound[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rulename', rulename) });
  }

  getQosLossOutbound(interval: string, rulename: string): Observable<QosLossOutbound[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/qosstats/data/" + this.currentDevice.value + "/loss/outbound";
    return this.http.get<QosLossOutbound[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rulename', rulename) });
  }

  // Statistics MPSec QoS
  getMPSecQosRules(interval: string): Observable<MpSecQosRules[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecqosstats/data/" + this.currentDevice.value + "/rules";
    return this.http.get<MpSecQosRules[]>(tempURL, { headers: JSONutils.getHeaders().set('interval', interval) });
  }

  getMPSecQosSites(interval: string): Observable<MpSecQosSites[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecqosstats/data/" + this.currentDevice.value + "/sites";
    return this.http.get<MpSecQosSites[]>(tempURL, { headers: JSONutils.getHeaders().set('interval', interval) });
  }

  getMPSecQosLocal(rulename: string, interval: string): Observable<MpSecQosLocalIPs[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecqosstats/data/" + this.currentDevice.value + "/local";
    return this.http.get<MpSecQosLocalIPs[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('rulename', rulename).set('interval', interval) });
  }

  getMPSecQosRemote(rulename: string, localIP: string, selectedSite: string, interval: string): Observable<MpSecQosRemoteIPs[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecqosstats/data/" + this.currentDevice.value + "/remote";
    return this.http.get<MpSecQosRemoteIPs[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('rulename', rulename).set('localwan', localIP).set('sitename', selectedSite).set('interval', interval) });
  }

  getMPSecQosTrafficIn(interval: string, rule: string, site: string, localIP: string, remoteIPs: any): Observable<MpSecQosTrafficInbound[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecqosstats/data/" + this.currentDevice.value + "/traffic/inbound";
    return this.http.get<MpSecQosTrafficInbound[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rulename', rule).set('sitename', site).set('localwan', localIP).set('remotewan', remoteIPs) });
  }

  getMPSecQosTrafficOut(interval: string, rule: string, site: string, localIP: string, remoteIPs: any): Observable<MpSecQosTrafficOutbound[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecqosstats/data/" + this.currentDevice.value + "/traffic/outbound";
    return this.http.get<MpSecQosTrafficOutbound[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rulename', rule).set('sitename', site).set('localwan', localIP).set('remotewan', remoteIPs) });
  }

  getMPSecQosLossIn(interval: string, rule: string, site: string, localIP: string, remoteIPs: any): Observable<MpSecQosLossInbound[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecqosstats/data/" + this.currentDevice.value + "/loss/in";
    return this.http.get<MpSecQosLossInbound[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rulename', rule).set('sitename', site).set('localwan', localIP).set('remotewan', remoteIPs) });
  }

  getMPSecQosLossOut(interval: string, rule: string, site: string, localIP: string, remoteIPs: any): Observable<MpSecQosLossOutbound[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecqosstats/data/" + this.currentDevice.value + "/loss/out";
    return this.http.get<MpSecQosLossOutbound[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rulename', rule).set('sitename', site).set('localwan', localIP).set('remotewan', remoteIPs) });
  }

  // Web Filter
  getWebFilterOverview() {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/requests/count/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams() });
  }

  getWebFilterAllowedRequests() {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/allowedrequests/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams() });
  }

  getWebFilterBlockedRequests() {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/blockedrequests/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams() });
  }

  getWebFilterUsageOverview() {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/usage/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams() });
  }

  getWebFilterRequests(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/all/requests/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWebFilterCategories(interval: string, limit: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/categories/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit) });
  }

  getWebFilterCategoriesAllowedHits(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/categories/allowed/hits/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWebFilterCategoriesBlockedHits(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/categories/blocked/hits/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWebFilterWebsites(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/urls/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWebFilterCategoriesList() {
    let items = this.http.get<[]>("https://10.2.5.232/fp/api/v1/webfilterstats/data/categories/all/" + this.currentDevice.value, { headers: JSONutils.getHeaders() });
    return items;
  }

  getWebFilterCategoriesTopHits(interval: string, category: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/categories/urls/hits/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('category', category) });
  }

  getWebFilterCategoriesTable(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/categories/details/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWebFilterWebsitesUsers(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/urls/hits/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWebFilterUserUsage(interval: string, limit: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/usage/users/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit) });
  }

  getWebFilterSources(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/source/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWebFilterAllowedUsers(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/allowed/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWebFilterBlockedUsers(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/blocked/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getWebFilterUsers() {
    let items = this.http.get<[]>("https://10.2.5.232/fp/api/v1/webfilterstats/data/users/all/" + this.currentDevice.value, { headers: JSONutils.getHeaders() });
    return items;
  }

  getWebFilterTimeSpent(interval: string, username: string, limit: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/webfilterstats/data/users/timespent/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('username', username).set('limit', limit) });
  }

  // DDOS Page
  getAllDDOSData(interval: string): Observable<[]> {
    return this.http.get<[]>("https://10.2.5.232/fp/api/v1/ddosstats/data/" + this.currentDevice.value, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getDDOSHits(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/ddosstats/data/hits/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getAllDDOSCountryBasedData(interval: string, country_name: string): Observable<[]> {
    return this.http.get<[]>("https://10.2.5.232/fp/api/v1/ddosstats/data/map/" + this.currentDevice.value + "/" + country_name, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getDDOSTop10MapDeviceInfo(interval: string): Observable<[]> {
    return this.http.get<[]>("https://10.2.5.232/fp/api/v1/ddosstats/data/map/top10/" + this.currentDevice.value, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getDDOSMapDeviceInfo(interval: string): Observable<[]> {
    return this.http.get<[]>("https://10.2.5.232/fp/api/v1/ddosstats/data/map/" + this.currentDevice.value, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  // DDOS MAP Service
  getDDOSMapStatus() {
    return this.http.get<[]>("https://10.2.5.232/fp/api/v1/ddosstats/data/map", { headers: JSONutils.getHeaders() });
  }

  //IPS Page
  getAllIPSData(interval: string) {
    return this.http.get<[]>("https://10.2.5.232/fp/api/v1/ipsstats/data/" + this.currentDevice.value, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getIPSAttackes(interval: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/ipsstats/data/attacks/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }
  //IDS Page
  //IDS Page
  getAllIDSData(interval: string, start_time: string, end_time: string) {
    return this.http.get<[]>("https://10.2.5.232/fp/api/v1/idsstats/data/" + this.currentDevice.value, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getIDSAttackes(interval: string, start_time: string, end_time: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/idsstats/data/attacks/" + this.currentDevice.value;
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getIDSCategories(interval: string, start_time: string, end_time: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/idsstats/data/" + this.currentDevice.value + "/categories";
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getIDSSources(interval: string, start_time: string, end_time: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/idsstats/data/" + this.currentDevice.value + "/sources";
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getIDSDestinations(interval: string, start_time: string, end_time: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/idsstats/data/" + this.currentDevice.value + "/destinations";
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getIDSClassTypes(interval: string, start_time: string, end_time: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/idsstats/data/" + this.currentDevice.value + "/classtype";
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getIDSSeverity(interval: string, start_time: string, end_time: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/idsstats/data/" + this.currentDevice.value + "/severity";
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getIDSSignatures(interval: string, start_time: string, end_time: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/idsstats/data/" + this.currentDevice.value + "/signatureid";
    return this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }
  //Login Stats

  getAllLoginStatsData(interval: string): Observable<LoginStatsData[]> {
    let allLoginStatsURL = "https://10.2.5.232/fp/api/v1/loginstats/data/" + this.currentDevice.value;
    return this.http.get<LoginStatsData[]>(allLoginStatsURL,
      { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getISPName(): Observable<ispName[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + this.currentDevice.value + "/interface";
    let test = this.http.get<ispName[]>(tempURL, { headers: JSONutils.getHeaders() });
    return test;
  }

  //TopHostSummary

  getSummaryInboundData(interval: string, limit: string, hosts_start_time: string, hosts_end_time: string): Observable<InboundData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/hosts/inbound/internal";
    return this.http.get<InboundData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', hosts_start_time).set('toDateTime', hosts_end_time) });
  }

  getSummaryOutboundData(interval: string, limit: string, hosts_start_time: string, hosts_end_time: string): Observable<OutboundData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/hosts/outbound/internal";
    return this.http.get<OutboundData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', hosts_start_time).set('toDateTime', hosts_end_time) });
  }



  //TopHostDetails
  getOutboundExternalData(interval: string, dst_ip: string, limit: string, hosts_start_time: string, hosts_end_time: string): Observable<TopHostDetailsTable[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/hosts/outbound/external/" + dst_ip + "";
    return this.http.get<TopHostDetailsTable[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', hosts_start_time).set('toDateTime', hosts_end_time) });
  }
  getOutboundInternalData(interval: string, src_ip: string, limit: string, hosts_start_time: string, hosts_end_time: string): Observable<TopHostDetailsTable[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/hosts/outbound/internal/" + src_ip + "";
    return this.http.get<TopHostDetailsTable[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', hosts_start_time).set('toDateTime', hosts_end_time) });
  }
  getInboundExternalData(interval: string, src_ip: string, limit: string, hosts_start_time: string, hosts_end_time: string): Observable<TopHostDetailsTable[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/hosts/inbound/external/" + src_ip + "";
    return this.http.get<TopHostDetailsTable[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', hosts_start_time).set('toDateTime', hosts_end_time) });
  }
  getInboundInternalData(interval: string, dst_ip: string, limit: string, hosts_start_time: string, hosts_end_time: string): Observable<TopHostDetailsTable[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/hosts/inbound/internal/" + dst_ip + "";
    return this.http.get<TopHostDetailsTable[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', hosts_start_time).set('toDateTime', hosts_end_time) });
  }


  //Top Protocol Summary

  getProtocolSummaryInboundData(interval: string, limit: string, protocols_start_time: string, protocols_end_time: string): Observable<ProtocolData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/protocols/inbound/internal";
    return this.http.get<ProtocolData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', protocols_start_time).set('toDateTime', protocols_end_time) });
  }

  getProtocolSummaryOutboundData(interval: string, limit: string, protocols_start_time: string, protocols_end_time: string): Observable<ProtocolData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/protocols/outbound/internal";
    return this.http.get<ProtocolData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', protocols_start_time).set('toDateTime', protocols_end_time) });
  }

  //Top Protocol Details
  getProtocolOutboundExternalData(interval: string, protocol: string, limit: string, protocols_start_time: string, protocols_end_time: string): Observable<ProtocolDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/protocols/outbound/external/" + protocol + "";
    return this.http.get<ProtocolDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', 'limit').set('fromDateTime', protocols_start_time).set('toDateTime', protocols_end_time) });
  }
  getProtocolOutboundInternalData(interval: string, protocol: string, limit: string, protocols_start_time: string, protocols_end_time: string): Observable<ProtocolDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/protocols/outbound/internal/" + protocol + "";
    return this.http.get<ProtocolDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', protocols_start_time).set('toDateTime', protocols_end_time) });
  }
  getProtocolInboundExternalData(interval: string, protocol: string, limit: string, protocols_start_time: string, protocols_end_time: string): Observable<ProtocolDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/protocols/inbound/external/" + protocol + "";
    return this.http.get<ProtocolDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', protocols_start_time).set('toDateTime', protocols_end_time) });
  }
  getProtocolInboundInternalData(interval: string, protocol: string, limit: string, protocols_start_time: string, protocols_end_time: string): Observable<ProtocolDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/protocols/inbound/internal/" + protocol + "";
    return this.http.get<ProtocolDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', protocols_start_time).set('toDateTime', protocols_end_time) });
  }

  //Top Patterns
  getPatternSummaryInboundData(interval: string, limit: string, patterns_start_time: string, patterns_end_time: string): Observable<PatternData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/patterns/inbound/internal";
    return this.http.get<PatternData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', patterns_start_time).set('toDateTime', patterns_end_time) });
  }

  getPatternSummaryOutboundData(interval: string, limit: string, patterns_start_time: string, patterns_end_time: string): Observable<PatternData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/patterns/outbound/internal";
    return this.http.get<PatternData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', patterns_start_time).set('toDateTime', patterns_end_time) });
  }

  //Top Patterns Details

  getPatternOutboundExternalData(interval: string, pattern: string, limit: string, patterns_start_time: string, patterns_end_time: string): Observable<PatternsDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/patterns/outbound/external/" + pattern + "";
    return this.http.get<PatternsDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', patterns_start_time).set('toDateTime', patterns_end_time) });
  }
  getPatternOutboundInternalData(interval: string, pattern: string, limit: string, patterns_start_time: string, patterns_end_time: string): Observable<PatternsDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/patterns/outbound/internal/" + pattern + "";
    return this.http.get<PatternsDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', patterns_start_time).set('toDateTime', patterns_end_time) });
  }
  getPatternInboundExternalData(interval: string, pattern: string, limit: string, patterns_start_time: string, patterns_end_time: string): Observable<PatternsDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/patterns/inbound/external/" + pattern + "";
    return this.http.get<PatternsDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', patterns_start_time).set('toDateTime', patterns_end_time) });
  }
  getPatternInboundInternalData(interval: string, pattern: string, limit: string, patterns_start_time: string, patterns_end_time: string): Observable<PatternsDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/patterns/inbound/internal/" + pattern + "";
    return this.http.get<PatternsDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', patterns_start_time).set('toDateTime', patterns_end_time) });
  }

  //Top Application
  getApplicationSummaryInboundData(interval: string, limit: string, applications_start_time: string, applications_end_time: string): Observable<ApplicationData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/applications/inbound/internal";
    return this.http.get<ApplicationData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time) });
  }

  getApplicationSummaryOutboundData(interval: string, limit: string, applications_start_time: string, applications_end_time: string): Observable<ApplicationData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/applications/outbound/internal";
    return this.http.get<ApplicationData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time) });
  }

  //Top Application Details
  getApplicationOutboundExternalData(interval: string, application: string, limit: string, applications_start_time: string, applications_end_time: string): Observable<ApplicationDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/applications/outbound/external/" + application + "";
    return this.http.get<ApplicationDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time) });
  }
  getApplicationOutboundInternalData(interval: string, application: string, limit: string, applications_start_time: string, applications_end_time: string): Observable<ApplicationDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/applications/outbound/internal/" + application + "";
    return this.http.get<ApplicationDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time) });
  }
  getApplicationInboundExternalData(interval: string, application: string, limit: string, applications_start_time: string, applications_end_time: string): Observable<ApplicationDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/applications/inbound/external/" + application + "";
    return this.http.get<ApplicationDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time) });
  }
  getApplicationInboundInternalData(interval: string, application: string, limit: string, applications_start_time: string, applications_end_time: string): Observable<ApplicationDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/applications/inbound/internal/" + application + "";
    return this.http.get<ApplicationDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time) });
  }

  //Top Users
  getUserSummaryInboundData(interval: string, limit: string, users_start_time: string, users_end_time: string): Observable<UserData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/users/inbound/internal";
    return this.http.get<UserData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', users_start_time).set('toDateTime', users_end_time) });
  }

  getUserSummaryOutboundData(interval: string, limit: string, users_start_time: string, users_end_time: string): Observable<UserData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/users/outbound/internal";
    return this.http.get<UserData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', users_start_time).set('toDateTime', users_end_time) });
  }

  //Top User Details
  getUserOutboundExternalData(interval: string, user: string, limit: string, users_start_time: string, users_end_time: string): Observable<UserDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/users/outbound/external/" + user + "";
    return this.http.get<UserDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', users_start_time).set('toDateTime', users_end_time) });
  }
  getUserOutboundInternalData(interval: string, user: string, limit: string, users_start_time: string, users_end_time: string): Observable<UserDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/users/outbound/internal/" + user + "";
    return this.http.get<UserDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', users_start_time).set('toDateTime', users_end_time) });
  }
  getUserInboundExternalData(interval: string, user: string, limit: string, users_start_time: string, users_end_time: string): Observable<UserDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/users/inbound/external/" + user + "";
    return this.http.get<UserDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', users_start_time).set('toDateTime', users_end_time) });
  }
  getUserInboundInternalData(interval: string, user: string, limit: string, users_start_time: string, users_end_time: string): Observable<UserDetailsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/users/inbound/internal/" + user + "";
    return this.http.get<UserDetailsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('fromDateTime', users_start_time).set('toDateTime', users_end_time) });
  }

  //TopConversations
  getConversationSummaryInboundData(interval: string, limit: string, value: string, conversations_start_time: string, conversations_end_time: string): Observable<ConversationData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/conversations/inbound/internal";
    return this.http.get<ConversationData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('value', value).set('fromDateTime', conversations_start_time).set('toDateTime', conversations_end_time) });
  }

  getConversationSummaryOutboundData(interval: string, limit: string, value: string, conversations_start_time: string, conversations_end_time: string): Observable<ConversationData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/conversations/outbound/internal";
    return this.http.get<ConversationData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit).set('value', value).set('fromDateTime', conversations_start_time).set('toDateTime', conversations_end_time) });
  }

  //Flow Counts

  getAppTableData(interval: string, ip: string, protocol: string, ads_user: string, src_port: string, dst_port: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/test";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip', ip).set('src_port', src_port).set('protocol', protocol).set('ads_user', ads_user).set('dst_port', dst_port).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getAppTableData1(interval: string, ip: string, protocol: string, ads_user: string, src_port: string, dst_port: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/test1";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip', ip).set('src_port', src_port).set('protocol', protocol).set('ads_user', ads_user).set('dst_port', dst_port).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getHostTableData(interval: string, ip: string, protocol: string, ads_user: string, src_port: string, dst_port: string, src_ip: string, dst_ip: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/inbound/host";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip', ip).set('src_port', src_port).set('protocol', protocol).set('ads_user', ads_user).set('dst_port', dst_port).set('src_ip', src_ip).set('dst_ip', dst_ip).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getHostTableData1(interval: string, ip: string, protocol: string, ads_user: string, src_port: string, dst_port: string, src_ip: string, dst_ip: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/outbound/host";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip', ip).set('src_port', src_port).set('protocol', protocol).set('ads_user', ads_user).set('dst_port', dst_port).set('src_ip', src_ip).set('dst_ip', dst_ip).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getPatternsTableData(interval: string, ip: string, protocol: string, ads_user: string, src_port: string, dst_port: string, src_ip: string, dst_ip: string, pattern: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/inbound/patterns";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip', ip).set('src_port', src_port).set('protocol', protocol).set('ads_user', ads_user).set('dst_port', dst_port).set('src_ip', src_ip).set('dst_ip', dst_ip).set('pattern', pattern).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getPatternsTableData1(interval: string, ip: string, protocol: string, ads_user: string, src_port: string, dst_port: string, src_ip: string, dst_ip: string, pattern: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/outbound/patterns";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip', ip).set('src_port', src_port).set('protocol', protocol).set('ads_user', ads_user).set('dst_port', dst_port).set('src_ip', src_ip).set('dst_ip', dst_ip).set('pattern', pattern).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getConversationTableData(interval: string, ads_user: string, src_ip: string, dst_ip: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/inbound/conversations";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ads_user', ads_user).set('src_ip', src_ip).set('dst_ip', dst_ip).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getConversationTableData1(interval: string, ads_user: string, src_ip: string, dst_ip: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/outbound/conversations";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ads_user', ads_user).set('src_ip', src_ip).set('dst_ip', dst_ip).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getUserTableData(interval: string, ip: string, protocol: string, users: string, src_port: string, dst_port: string, src_ip: string, dst_ip: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/inbound/users";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip', ip).set('src_port', src_port).set('protocol', protocol).set('users', users).set('dst_port', dst_port).set('src_ip', src_ip).set('dst_ip', dst_ip).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getUserTableData1(interval: string, ip: string, protocol: string, users: string, src_port: string, dst_port: string, src_ip: string, dst_ip: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/outbound/users";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip', ip).set('src_port', src_port).set('protocol', protocol).set('users', users).set('dst_port', dst_port).set('src_ip', src_ip).set('dst_ip', dst_ip).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getProtocolTableData(interval: string, ip: string, protocol: string, users: string, src_port: string, dst_port: string, src_ip: string, dst_ip: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/inbound/protocol";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip', ip).set('src_port', src_port).set('protocol', protocol).set('users', users).set('dst_port', dst_port).set('src_ip', src_ip).set('dst_ip', dst_ip).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getProtocolTableData1(interval: string, ip: string, protocol: string, users: string, src_port: string, dst_port: string, src_ip: string, dst_ip: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/details/outbound/protocol";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('ip', ip).set('src_port', src_port).set('protocol', protocol).set('users', users).set('dst_port', dst_port).set('src_ip', src_ip).set('dst_ip', dst_ip).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }

  getBandwidthSpeed(interval: string, application: string, WAN: string, start_time: string, end_time: string): Observable<AppTableStats[]> {
    console.log(start_time, end_time)
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/speedchart";
    return this.http.get<AppTableStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('application', application).set('WAN', WAN).set('fromDateTime', start_time).set('toDateTime', end_time) });
  }
  getAppTable1(interval: string, speed_start_time: string, speed_end_time: string): Observable<AppTableStats1[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sessionstats/data/" + this.currentDevice.value + "/speed";
    return this.http.get<AppTableStats1[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', speed_start_time).set('toDateTime', speed_end_time) });
  }
  //ssl-vpn
  getSslVpnData(interval: string, speed_start_time: string, speed_end_time: string): Observable<SslVpnStatsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/sslvpn_stats/data/" + this.currentDevice.value + "/sslvpn";
    return this.http.get<SslVpnStatsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', speed_start_time).set('toDateTime', speed_end_time) });
  }
  //userblocked
  getAllUserBlockedData(): Observable<BlockedData[]> {
    let allLoginStatsURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/" + this.currentDevice.value;
    return this.http.get<BlockedData[]>(allLoginStatsURL,
      { headers: JSONutils.getHeaders(), params: new HttpParams() });
  }

  unblockUser(user_ip: string): Observable<any> {
    let allLoginStatsURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/unblock/" + this.currentDevice.value;
    return this.http.delete(allLoginStatsURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('user_ip', user_ip) });
  }
  //service-user-block-config

  private getAllConfigData = "https://10.2.5.232/fp/api/v1/qosstats/all";
  private siemConfigURL = "https://10.2.5.232/fp/api/v1/qosstats/siemconfig/";

  getCustomers(): Observable<CustomerInfo[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/qosstats/customers/all";
    return this.http.get<CustomerInfo[]>(allCustomersURL, { headers: JSONutils.getHeaders() });
  }

  getSiemConfigById(customer_id: string): Observable<SiemConfig[]> {
    return this.http.get<SiemConfig[]>(this.siemConfigURL + customer_id, { headers: JSONutils.getHeaders() })
  }

  getAllSiemConfig(): Observable<SiemConfig[]> {
    return this.http.get<SiemConfig[]>(this.getAllConfigData, { headers: JSONutils.getHeaders() })
  }

  getSiemAgents(id: string, interval: any): Observable<SiemAgent[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/qosstats/data/siemagents";
    return this.http.get<SiemAgent[]>(allCustomersURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', id).set('interval', interval) });
  }

  updateConfig(config: object, id: string, customer_id: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/qosstats/config";
    return this.http.post<FirewallConfig>(tempURL, { "config": config }, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', id).set('customer_id', customer_id), observe: 'response' });
  }

  sendEmail(email: object) {
    const tempUrl = 'https://10.2.5.232/fp/api/v1/sendreport/send-userconfig';
    return this.http.post(tempUrl, email, { headers: JSONutils.getHeaders(), observe: 'response' });
  }


  //ssl-vpn
  //  getSslVpnData(interval: string,speed_start_time: string,speed_end_time: string): Observable<SslVpnStatsData[]> {
  //    console.log(this.currentDevice.value)
  //    let tempURL = "https://10.2.5.232/fp/api/v1/sslvpn_stats/data/" + this.currentDevice.value + "/sslvpn";
  //    return this.http.get<SslVpnStatsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',speed_start_time).set('toDateTime',speed_end_time) });
  //  }


  getSslVpnBandwidth(interval: string, speed_start_time: string, speed_end_time: string): Observable<SslVpnStatsData[]> {
    console.log(this.currentDevice.value)
    let tempURL = "https://10.2.5.232/fp/api/v1/sslvpn_stats/data/" + this.currentDevice.value + "/data/usage";
    return this.http.get<SslVpnStatsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', speed_start_time).set('toDateTime', speed_end_time) });
  }

  getUsertimeUsaage(interval: string, speed_start_time: string, speed_end_time: string): Observable<SslVpnStatsData[]> {
    console.log(this.currentDevice.value)
    let tempURL = "https://10.2.5.232/fp/api/v1/sslvpn_stats/data/" + this.currentDevice.value + "/user/usage";
    return this.http.get<SslVpnStatsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', speed_start_time).set('toDateTime', speed_end_time) });
  }

  getDrillDownBandwidthData(profile_name: string, interval: string, speed_start_time: string, speed_end_time: string): Observable<SslVpnStatsData[]> {
    console.log(this.currentDevice.value)
    let tempURL = "https://10.2.5.232/fp/api/v1/sslvpn_stats/data/" + this.currentDevice.value + "/data/usage/drilldown";
    return this.http.get<SslVpnStatsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('profile_name', profile_name).set('interval', interval).set('fromDateTime', speed_start_time).set('toDateTime', speed_end_time) });
  }

  getDrillDownUserUsageData(profile_name: string, interval: string, speed_start_time: string, speed_end_time: string): Observable<SslVpnStatsData[]> {
    console.log(this.currentDevice.value)
    let tempURL = "https://10.2.5.232/fp/api/v1/sslvpn_stats/data/" + this.currentDevice.value + "/user/usage/drilldown";
    return this.http.get<SslVpnStatsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('profile_name', profile_name).set('interval', interval).set('fromDateTime', speed_start_time).set('toDateTime', speed_end_time) });
  }

//scan-report
getScanReports (interval: string,start_time:string, end_time:string): Observable<ScanData[]> {
  //console.log(this.currentDevice.value, "currentDevice");
  let tempURL = "https://10.2.5.232/fp/api/v1/threatanalysisstats/data/" + this.currentDevice.value + "/info";
   return this.http.get<ScanData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',start_time).set('toDateTime',end_time) });
}

//tempstats

 getTempStats(interval: string): Observable<TempStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/qosstats/data/" + this.currentDevice.value + "/cpuhistory";
    return this.http.get<TempStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

   getTempLiveStats(interval: string): Observable<LiveStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/qosstats/data/" + this.currentDevice.value + "/cpulive";
    return this.http.get<LiveStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }
}
