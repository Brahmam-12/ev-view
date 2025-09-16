import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { JSONutils } from 'app/auth/utils/JSONUtils';
// import { BlockedData } from 'app/pages/blocked-data/blocked-data';
import { BehaviorSubject, Subscription } from 'rxjs';
import { Observable } from 'rxjs-compat';

@Injectable({
  providedIn: 'root'
})
export class UserWebDetailsService {

  constructor(private http: HttpClient) { }


  getWebData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, user: string, website: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/userwebfilterdetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('user', user).set('web', website) });
    return items;
  }
  getDnsData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, user: string, website: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/userdnsdetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('user', user).set('web', website) });
    return items;
  }
  getSessionData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, user: string, website: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/usersessiondetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('user', user).set('web', website) });
    return items;
  }
  getThreatData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, user: string, website: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/userthreatdetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('user', user).set('web', website) });
    return items;
  }
  getIDSData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, user: string, website: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/useridsdetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('user', user).set('web', website) });
    return items;
  }
  getStatsData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, name: string, stats_name: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/statsdetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('name', name).set('stats_name', stats_name) });
    return items;
  }
  getSiemAlertsData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, level: string, ip: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/siemalertdetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', applications_start_time).set('toDateTime', applications_end_time).set('id', selectedDevice).set('level', level).set('ip', ip) });
    return items;
  }

  getDLPThreatCategoryData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, user: string, category: string): any {  
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/dlpthreattype/categorydetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',applications_start_time).set('toDateTime',applications_end_time).set('id',selectedDevice).set('src_ip', user).set('threat_category', category) }); 
    return items;
  }

  getBlacklistedIPData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, user: string, ip: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/blacklistedipdetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',applications_start_time).set('toDateTime',applications_end_time).set('id',selectedDevice).set('src_ip', user).set('blacklisted_ip', ip) }); 
    return items;
  }
  getThreatMalwareData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, user: string, malware: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/threatnamedetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',applications_start_time).set('toDateTime',applications_end_time).set('id',selectedDevice).set('src_ip', user).set('threat_name', malware) }); 
    return items;
  }
  getSSLVPNData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, user: string){
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/sslvpnstatsdetails";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',applications_start_time).set('toDateTime',applications_end_time).set('id',selectedDevice).set('username', user) }); 
    return items;
  }
  
  getSSLVPNChartData(interval: any, applications_start_time: any, applications_end_time: any, selectedDevice: string, user: string){
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/sslvpndetail/drilldownchart";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime',applications_start_time).set('toDateTime',applications_end_time).set('id',selectedDevice).set('username', user) }); 
    return items;
  }

  getBlockedState(device: string,user: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/data/getblockedstate";
    let items = this.http.get<[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('user', user).set('device', device) });
    return items;
  }

  setBlockedState(selectedDevice: string, user: string, state: string, username: string): any {
    let tempURL = "https://10.2.5.232/fp/api/v1/userusagestats/setblockedstate/";
    let data = { id: selectedDevice, user: user, state: state, username: username};
    return this.http.post(tempURL, data, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

}
