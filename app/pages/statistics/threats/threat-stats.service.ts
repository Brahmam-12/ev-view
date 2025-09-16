import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, of , Subscription } from 'rxjs';
import { JSONutils } from 'app/auth/utils/JSONUtils';
import { ThreatStats } from './threat-statsInfo';
import { DeviceInfo } from 'app/pages/devices/deviceInfo';
import { CustomerName } from 'app/pages/details-pages/customerData';

@Injectable({
  providedIn: 'root'
})
export class ThreatStatsService {

  refresh: Subscription ;
  refresh2: Subscription ;

  currentDevice = new BehaviorSubject<string>(null);
  currentDeviceName = new BehaviorSubject<string>(null);
  currentTime = new BehaviorSubject<string>(null);

  constructor(private http: HttpClient) { }

  unsubscribeAll() {
    if (this.refresh) {
      this.refresh.unsubscribe();
    }
    if (this.refresh2) {
      this.refresh2.unsubscribe();
    }
  }


  getAllDevices(): Observable<DeviceInfo[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/devices/all";
    let items = this.http.get<DeviceInfo[]>(tempURL, { headers: JSONutils.getHeaders() });
    return items;
  }


  getTimePeriod() {
    let tempURL = "https://10.2.5.232/fp/api/v1/utils/timeperiod";
    let items = this.http.get(tempURL, { headers: JSONutils.getHeaders() });
    return items;
  }
  getCustomerName():Observable<CustomerName>{
    let tempURL = "https://10.2.5.232/fp/api/v1/devices/data/" + this.currentDevice.value + "/name";
    return this.http.get<CustomerName>(tempURL, { headers: JSONutils.getHeaders() });
  }
  getDeviceInfo(): Observable<DeviceInfo[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/devices/" + this.currentDevice.value;
    return this.http.get<DeviceInfo[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getThreatStats(interval: string,threat_start_time: string,threat_end_time: string,selectedDevice:string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatstats/Ransomware";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',threat_start_time).set('toDateTime',threat_end_time) .set('selectedDevice',selectedDevice)});
  }

  getThreatStats1(interval: string,threat_start_time: string,threat_end_time: string,selectedDevice:string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatstats/antivirus";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',threat_start_time).set('toDateTime',threat_end_time) .set('selectedDevice',selectedDevice)});
  }
  getThreatStats2(interval: string,threat_start_time: string,threat_end_time: string,selectedDevice:string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatstats/dlp";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',threat_start_time).set('toDateTime',threat_end_time) .set('selectedDevice',selectedDevice)});
  }

  getThreatStats3(interval: string,threat_start_time: string,threat_end_time: string,selectedDevice:string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatstats/antimalware";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',threat_start_time).set('toDateTime',threat_end_time) .set('selectedDevice',selectedDevice)});
  }
  getThreatStatsCount(interval: string,threat_start_time: string,threat_end_time: string,selectedDevice:string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/count";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',threat_start_time).set('toDateTime',threat_end_time) .set('selectedDevice',selectedDevice)});
  }

  

  getThreatProtocol(interval: string,threat_start_time: string,threat_end_time: string,selectedDevice:string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatprotocol";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',threat_start_time).set('toDateTime',threat_end_time) .set('selectedDevice',selectedDevice)});
  }

  
  getThreatalwareStats(interval: string,threat_start_time: string,threat_end_time: string,selectedDevice:string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threathosts";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',threat_start_time).set('toDateTime',threat_end_time) .set('selectedDevice',selectedDevice)});
  }
  getThreatSrcport(interval: string,threat_start_time: string,threat_end_time: string,selectedDevice:string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/Srcport";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',threat_start_time).set('toDateTime',threat_end_time) .set('selectedDevice',selectedDevice)});
  }

  getThreatdestinationsport(interval: string,threat_start_time: string,threat_end_time: string,selectedDevice:string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/destinationsport";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',threat_start_time).set('toDateTime',threat_end_time) .set('selectedDevice',selectedDevice)});
  }


   getThreatTypesDrillDownData (interval: string, threat_start_time: string, threat_end_time: string, selectedDevice: string, threatType: string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatstats/drilldown";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('selectedDevice', selectedDevice).set('fromDateTime', threat_start_time).set('toDateTime', threat_end_time).set('threat_type', threatType) });
  }

  getThreatTypesDrillDownData2 (interval: string, threat_start_time: string, threat_end_time: string, selectedDevice: string, threatType: string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatstats/drilldown/host";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('selectedDevice', selectedDevice).set('fromDateTime', threat_start_time).set('toDateTime', threat_end_time).set('threat_name', threatType) });
  }

  getThreatTypesDrillDownData3 (interval: string, threat_start_time: string, threat_end_time: string, selectedDevice: string, threatType: string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatstats/drilldown/protocol";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('selectedDevice', selectedDevice).set('fromDateTime', threat_start_time).set('toDateTime', threat_end_time).set('threat_protocol', threatType) });
  }

  getThreatTypesDrillDownData4 (interval: string, threat_start_time: string, threat_end_time: string, selectedDevice: string, threatType: string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatstats/drilldown/destinationsport";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('selectedDevice', selectedDevice).set('fromDateTime', threat_start_time).set('toDateTime', threat_end_time).set('threat_dest_ip', threatType) });
  }

  getThreatTypesDrillDownData5 (interval: string, threat_start_time: string, threat_end_time: string, selectedDevice: string, threatType: string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatstats/drilldown/Srcport";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('selectedDevice', selectedDevice).set('fromDateTime', threat_start_time).set('toDateTime', threat_end_time).set('threat_src_ip', threatType) });
  }

   getDlpsDrillDownData (interval: string, threat_start_time: string, threat_end_time: string, selectedDevice: string, threatType: string): Observable<ThreatStats[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/threat_stats/data/threatstats/drilldown/dlp";
    return this.http.get<ThreatStats[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('selectedDevice', selectedDevice).set('fromDateTime', threat_start_time).set('toDateTime', threat_end_time).set('threat_category', threatType) });
  }

}
