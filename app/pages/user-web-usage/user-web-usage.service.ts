import { Injectable } from '@angular/core';
import { UserOverallStats } from './userStatsOverall';
import { JSONutils } from 'app/auth/utils/JSONUtils';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { SiemComplianceData } from '../siem-stats-pages/siem-compliance-reports/siem-compliance-data';
import { SiemComplianceAlertData } from '../siem-stats-pages/siem-compliance-reports/siem-compliance-alert-data';

@Injectable({
  providedIn: 'root'
})
export class UserWebUsageService {
  private hostname = window.location.host;

  refresh: Subscription;
  refresh2: Subscription;

  currentDevice = new BehaviorSubject<string>(null);
  currentDeviceName = new BehaviorSubject<string>(null);
  currentTime = new BehaviorSubject<string>(null);

  constructor(private http: HttpClient) { }

  getUserOverallData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, selectedUser: string): Observable<UserOverallStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/alluserusage";
    let items = this.http.get<UserOverallStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', selectedUser) });
    return items;
  }
  getUserWebFilterlData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<UserOverallStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/webfilterusage";
    let items = this.http.get<UserOverallStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }
  getUserThreatData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<UserOverallStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/threatdata";
    let items = this.http.get<UserOverallStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }

  getUserDNSFiltertData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<UserOverallStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/dnsfilterdata";
    let items = this.http.get<UserOverallStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }

  getUserIDSData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<UserOverallStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/idsdata";
    let items = this.http.get<UserOverallStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }

  getUserAlertLevelCount(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/alertsEvolLineChart";
    let items = this.http.get<UserOverallStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }
  getUserApplicationlData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<UserOverallStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/sessionstats";
    let items = this.http.get<UserOverallStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }

  getIDSAlertsCount(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<any[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/idsalertscount";
    let items = this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }

  getDLPthreatsCount(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<any[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/dlpthreattype/categories";
    let items = this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }

  getDDOSAttacks(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string): Observable<any[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/ddosattacks";
    let items = this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice) });
    return items;
  }
  getApplicationUsage(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<any[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/applicationusage";
    let items = this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }
  getWebFilterUrl(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<any[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/webfilterurl";
    let items = this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }
  getDNSBlacklistIPS(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<any[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/dnsblacklistedips";
    let items = this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }
  getThreatNames(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, src_ip: string): Observable<any[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/threatname";
    let items = this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('src_ip', src_ip) });
    return items;
  }
  getSSlVPNStats(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, username: string): Observable<any[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/sslvpnstats";
    let items = this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('username', username) });
    return items;
  }


  //siem compliance on user level
  getPCICountChart(interval: string, siem_start_time: string, siem_end_time: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertspcicompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getGDPRCountChart(interval: string, siem_start_time: string, siem_end_time: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertsgdprcompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getNISTCountChart(interval: string, siem_start_time: string, siem_end_time: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertsnistcompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getTSCCountChart(interval: string, siem_start_time: string, siem_end_time: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertstsccompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getHIPAACountChart(interval: string, siem_start_time: string, siem_end_time: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertshipacompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getGPGCountChart(interval: string, siem_start_time: string, siem_end_time: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertsgpgcompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getNISTAlertDetailsChart(timestamp: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertsnistcompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getHIPAAlertDetailsChart(timestamp: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertshipacompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getGDPRAlertDetailsChart(timestamp: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertsgdprcompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getPCIAlertDetailsChart(timestamp: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertspcicompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getTSCAlertDetailsChart(timestamp: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertstsccompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }
  getGPGAlertDetailsChart(timestamp: string, selectedCustomer: string, selectedDevice: string, src_ip: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/alertsgpgcompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('src_ip', src_ip) });
  }

  //userconfig services
  getUserConfigData(device_id: string): Observable<any[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/all/usercongigdetails";
    return this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', device_id) });
  }

  getUserConfigDetails(device_id: string, user: string): Observable<any[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/usercongigdetails";
    return this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', device_id).set('username', user) });
  }

  saveUserConfigData(data: any): Observable<HttpResponse<any[]>> {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/userconfig";
    return this.http.put<any[]>(tempURL,data, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

}
