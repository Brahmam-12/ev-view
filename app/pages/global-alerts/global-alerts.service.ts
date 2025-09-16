import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from "@angular/common/http";
import { BehaviorSubject, Observable, of } from 'rxjs';
import { JSONutils } from "../../auth/utils/JSONUtils";
import { AlertCount } from './alertCount';
import { AlertDetails } from './alertDetails';
import { DeviceInfo } from '../devices/deviceInfo';
import { AlertStates } from './alertStates';
import { AlertHistory } from './alertHistory';
import { AlertReport } from './alertReport';

@Injectable({ providedIn: 'root' })
export class GlobalAlertsService {
  private hostname = window.location.host;

  currentDevice = new BehaviorSubject<string>(null);

  constructor(private http: HttpClient) { }

  getAllDevices(): Observable<DeviceInfo[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/devices/all";
    let items = this.http.get<DeviceInfo[]>(tempURL, { headers: JSONutils.getHeaders() });
    return items;
  }

  getAlertCount(): Observable<AlertCount[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/alertlog/" + this.currentDevice.value + "/alertcount";
    return this.http.get<AlertCount[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', "1 hours") });
  }

  getAlertLog(interval: string): Observable<AlertCount[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/alertlog/" + this.currentDevice.value + "/log";
    return this.http.get<AlertCount[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getAlertHistory(interval: string, alert_id: string, alarms: string): Observable<AlertHistory[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/alertlog/" + this.currentDevice.value + "/history";
    return this.http.get<AlertHistory[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('alertid', alert_id).set('alarms', alarms) });
  }

  getAlertStates(): Observable<AlertStates[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/alertlog/" + this.currentDevice.value + "/state";
    return this.http.get<AlertStates[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', "6 hours") });
  }

  getAlertDetails(ruleID: string): Observable<AlertDetails> {
    let tempURL = "https://10.2.5.232/fp/api/v1/alertconfigv2/alert/" + ruleID;
    return this.http.get<AlertDetails>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getAlertReport(bodyPayload): Observable<AlertReport[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/alertlog/" + this.currentDevice.value + "/report";
    return this.http.post<AlertReport[]>(tempURL, bodyPayload, { headers: JSONutils.getHeaders() });
  }
  
  getAlertStatsCount(interval: string): Observable<AlertCount[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/alertlog/" + this.currentDevice.value + "/statsname";
    return this.http.get<AlertCount[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }
}
