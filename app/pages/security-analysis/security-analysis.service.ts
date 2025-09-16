import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { JSONutils } from "../../auth/utils/JSONUtils";

@Injectable({
  providedIn: 'root'
})
export class SecurityAnalysisService {

  constructor(private http: HttpClient) { }

  mitretacktics = 'https://10.2.5.232/fp/api/v1/siem/securitymitretacticsreport';
  logonReport = 'https://10.2.5.232/fp/api/v1/siem/securitylogonreport'

  getSecurityMitreTacticsData(interval: string, startTime: string, endTime: string, selectedDevice: string, selectedRows: string){
    return this.http.get(this.mitretacktics, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', startTime).set('toDateTime', endTime).set('limit', selectedRows).set('device_id', selectedDevice) }, );
  }

  getSecurityLogonData(interval: string, startTime: string, endTime: string, selectedDevice: string, selectedRows: string){
    return this.http.get(this.logonReport, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', startTime).set('toDateTime', endTime).set('limit', selectedRows).set('device_id', selectedDevice) }, );
  }

  getCustomerName(device_id: string){
    let tempURL = "https://10.2.5.232/fp/api/v1/devices/data/" + device_id + "/name";
    return this.http.get<any[]>(tempURL, { headers: JSONutils.getHeaders() });
  }
}
