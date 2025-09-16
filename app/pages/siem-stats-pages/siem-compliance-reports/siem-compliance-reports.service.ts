import { Injectable } from '@angular/core';
import { SiemComplianceData } from './siem-compliance-data';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { JSONutils } from '../../../auth/utils/JSONUtils';
import { SiemComplianceAlertData } from './siem-compliance-alert-data';
import { TopMitreTacticData } from '../siem-alerts/siem-mitre-chart-data';
import { SiemAlertsData } from '../siem-alerts/siem-alerts-data';

@Injectable({
  providedIn: 'root'
})
export class SiemComplianceReportsService {

  private hostname = window.location.host;

  currentDevice = new BehaviorSubject<string>(null);
  currentDeviceName = new BehaviorSubject<string>(null);
  currentTime = new BehaviorSubject<string>(null);

  constructor(private http: HttpClient) { }


  getPCICountChart(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertspcicompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  getGDPRCountChart(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsgdprcompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  getNISTCountChart(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsnistcompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  getTSCCountChart(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertstsccompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  getHIPAACountChart(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertshipacompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  getGPGCountChart(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsgpgcompliance/";
    return this.http.get<SiemComplianceData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  getTopMitreTactics(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string, severityClause: string) : Observable<TopMitreTacticData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/topmitretactics/level/";
    return this.http.get<TopMitreTacticData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }


  getNISTAlertDetailsChart(timestamp: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsnistcompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  getHIPAAlertDetailsChart(timestamp: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertshipacompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  getGDPRAlertDetailsChart(timestamp: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsgdprcompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause)  });
  }
  getPCIAlertDetailsChart(timestamp: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertspcicompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  getTSCAlertDetailsChart(timestamp: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertstsccompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause)  });
  }
  getGPGAlertDetailsChart(timestamp: string,selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemComplianceAlertData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsgpgcompliancedetails/";
    return this.http.get<SiemComplianceAlertData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  getMitreDetails(name:string,interval:string,siem_start_time:string,siem_end_time:string, selectedCustomer:string, selectedDevice:string, severityClause: string): Observable<SiemAlertsData[]> {
    console.log(name)
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/topMitreDetails/level/";
    return this.http.get<SiemAlertsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('name', name).set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice).set('severityClause', severityClause) });
  }
  
}
