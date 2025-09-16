import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { FileIntegrityData } from './fileintegrity.data';
import { JSONutils } from 'app/auth/utils/JSONUtils';

@Injectable({
  providedIn: 'root'
})
export class FileintegrityService {

  private hostname = window.location.host;

  currentDevice = new BehaviorSubject<string>(null);
  currentDeviceName = new BehaviorSubject<string>(null);
  currentTime = new BehaviorSubject<string>(null);

  constructor(private http: HttpClient) { }

  getFIMEvents(interval: string, siem_start_time: string, siem_end_time: string, selectedCustomer: string, selectedDevice: string): Observable<FileIntegrityData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/fimevents/";
    return this.http.get<FileIntegrityData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }
  getPolicyEvents(interval: string, siem_start_time: string, siem_end_time: string, selectedCustomer: string, selectedDevice: string): Observable<FileIntegrityData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/policyevents/";
    return this.http.get<FileIntegrityData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }
  getFIMCountByLevel(interval: string, siem_start_time: string, siem_end_time: string, selectedCustomer: string, selectedDevice: string): Observable<FileIntegrityData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/fimeventcountlevel/";
    return this.http.get<FileIntegrityData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }
  getPolicyCountByLevel(interval: string, siem_start_time: string, siem_end_time: string, selectedCustomer: string, selectedDevice: string): Observable<FileIntegrityData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/policyeventcountlevel/";
    return this.http.get<FileIntegrityData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }
  getCustomerName(device_id: string){
    let tempURL = "https://10.2.5.232/fp/api/v1/devices/data/" + device_id + "/name";
    return this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders() });
  }
}
