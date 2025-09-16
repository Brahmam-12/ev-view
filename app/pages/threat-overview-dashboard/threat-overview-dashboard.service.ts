import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JSONutils } from 'app/auth/utils/JSONUtils';

@Injectable({
  providedIn: 'root'
})
export class ThreatOverviewDashboardService {

  constructor(private http : HttpClient) { }

  getCustomerStats(interval: string, start_time: string, end_time: string): Observable<any[]> {
    let templateUrl = 'https://10.2.5.232/fp/api/v1/customerstats/customerstats';
    return this.http.get<any[]>(templateUrl, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('start_time', start_time).set('end_time', end_time) });
  }

  getDeviceStatsDetails(interval: string, device_id: string, stats: string,start_time: string, end_time: string): Observable<any[]> {
    let templateUrl = 'https://10.2.5.232/fp/api/v1/customerstats/devicestatsdrilldown';
    return this.http.get<any[]>(templateUrl, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('device_id', device_id).set('stats', stats).set('start_time', start_time).set('end_time', end_time) });
  }

  getDeviceSSLVPNStatsDetails(interval: string, device_id: string, start_time: string, end_time: string): Observable<any[]> {
    let templateUrl = 'https://10.2.5.232/fp/api/v1/customerstats/data/sslvpn/customer';
    return this.http.get<any[]>(templateUrl, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('device_id', device_id).set('start_time', start_time).set('end_time', end_time) });
  }
}
