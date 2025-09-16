import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { JSONutils } from '../../auth/utils/JSONUtils';
import { DeviceInfo } from '../devices/deviceInfo';
import { InterfaceUsageStats } from './interface-usage-report-chart/interfaceUsageStats';
import { WanDataRateStats } from './wan-data-rate-report-chart/wanDataRateStats';
import { AppVisibilityStats } from '../analytics/application-visibility-chart/appVisibilityStats';
import { AppPatternStats } from './app-patterns-report-chart/appPatternStats';
import { AppProtocolsStats } from './app-protocols-report-chart/appProtocolsStats';
import { AppHostsStats } from './app-hosts-report-chart/appHostsStats';
import { ConversationStats } from './app-sessions-report/conversationStats';
import { JitterStats } from './jitter-report-chart/jitterStats';
import { LatencyStats } from './latency-report-chart/latencyStats';
import { PacketLossStats } from './packet-loss-report-chart/packetLossStats';
import { CpuMemStats } from './cpu-mem-report-chart/cpuMemStats';
import { BwUtilStats } from './bwutil-report-chart/bwUtilStats';

@Injectable({ providedIn: 'root' })
export class ReportsService {
  private hostname = window.location.host;

  private devicesURL = "https://10.2.5.232/fp/api/v1/devices/all";
  private applicationsURL = "https://10.2.5.232/fp/api/v1/reports/data/applications";
  private applicationSessionDetailsURL = "https://10.2.5.232/fp/api/v1/reports/data/sessions";
  private appPatternURL = "https://10.2.5.232/fp/api/v1/reports/data/patterns";
  private appProtocolURL = "https://10.2.5.232/fp/api/v1/reports/data/protocols";
  private appHostsURL = "https://10.2.5.232/fp/api/v1/reports/data/hosts";

  currentDevice = new BehaviorSubject<string>(null);
  interval = new BehaviorSubject<string>(null);
  period = new BehaviorSubject<string>(null);
  option = new BehaviorSubject<string>(null);

  constructor(private http: HttpClient) { }

  getAllDevices(): Observable<DeviceInfo[]> {
    let items = this.http.get<DeviceInfo[]>(this.devicesURL, { headers: JSONutils.getHeaders() });
    return items;
  }

  getWanDataRateStats(): Observable<WanDataRateStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    let tempURL = "https://10.2.5.232/fp/api/v1/reports/data/" + this.currentDevice.value + "/wandatarate";
    return this.http.get<WanDataRateStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value).set('period', this.period.value).set('option', this.option.value) });
  }

  getInterfaceUsageStats(): Observable<InterfaceUsageStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    let tempURL = "https://10.2.5.232/fp/api/v1/reports/data/" + this.currentDevice.value + "/usage";
    return this.http.get<InterfaceUsageStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value).set('period', this.period.value).set('option', this.option.value) });
  }

  getBwUtilStats(): Observable<BwUtilStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/reports/data/" + this.currentDevice.value + "/bw";
    return this.http.get<BwUtilStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value).set('period', this.period.value).set('option', this.option.value) });
  }

  getAppSessionsDetailsStats(): Observable<ConversationStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    return this.http.post<ConversationStats[]>(this.applicationSessionDetailsURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value) });
  }

  getApplicationStats(): Observable<AppVisibilityStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    return this.http.post<AppVisibilityStats[]>(this.applicationsURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value) });
  }

  getAppPatternStats(): Observable<AppPatternStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    return this.http.post<AppPatternStats[]>(this.appPatternURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value) });
  }

  getAppProtocolStats(): Observable<AppProtocolsStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    return this.http.post<AppProtocolsStats[]>(this.appProtocolURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value) });
  }

  getAppHostsStats(): Observable<AppHostsStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    return this.http.post<AppHostsStats[]>(this.appHostsURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value) });
  }

  getPacketLossStats(): Observable<PacketLossStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    let tempURL = "https://10.2.5.232/fp/api/v1/reports/data/" + this.currentDevice.value + "/packetloss";
    return this.http.get<PacketLossStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value).set('period', this.period.value).set('option', this.option.value) });
  }

  getLatencyStats(): Observable<LatencyStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    let tempURL = "https://10.2.5.232/fp/api/v1/reports/data/" + this.currentDevice.value + "/latency";
    return this.http.get<LatencyStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value).set('period', this.period.value).set('option', this.option.value) });
  }

  getJitterStats(): Observable<JitterStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    let tempURL = "https://10.2.5.232/fp/api/v1/reports/data/" + this.currentDevice.value + "/jitter";
    return this.http.get<JitterStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value).set('period', this.period.value).set('option', this.option.value) });
  }

  getCpuMemUtilStats(): Observable<CpuMemStats[]> {
    //let body = '{ "devices": "' + this.currentDevices.value.join(",") + '" }';
    let tempURL = "https://10.2.5.232/fp/api/v1/reports/data/" + this.currentDevice.value + "/sysusage";
    return this.http.get<CpuMemStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', this.interval.value).set('period', this.period.value).set('option', this.option.value) });
  }
}



