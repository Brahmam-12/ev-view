import { SiemAlertsData } from './siem-alerts-data';
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { JSONutils } from '../../../auth/utils/JSONUtils';
import { SiemAlertsChartData } from './siem-alerts-chart-data';
import { SiemAlertsCounttData } from './siem-alerts-count-data';
import { TopMitreTacticData } from './siem-mitre-chart-data';
import { AgentVulnerabilityData } from './siem-vulnerability-data';
import { SiemAlertsCountTableData } from './siem-alerts-count-table-data';


@Injectable({
  providedIn: 'root'
})
export class SiemAlertsService {

  private hostname = window.location.host;

  currentDevice = new BehaviorSubject<string>(null);
  currentDeviceName = new BehaviorSubject<string>(null);
  currentTime = new BehaviorSubject<string>(null);

  constructor(private http: HttpClient) { }


  getAlertCounts(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsCounttData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertstotal/";
    return this.http.get<SiemAlertsCounttData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }
  getAlertgt12(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsCounttData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertlevel12/";
    return this.http.get<SiemAlertsCounttData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }
  getAlert9to12(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsCounttData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertlevel9to12/";
    return this.http.get<SiemAlertsCounttData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice)  });
  }
  getAlert5to8(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsCounttData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertlevel5to8/";
    return this.http.get<SiemAlertsCounttData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice)  });
  }
  getAlert0to4(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsCounttData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertlevel0to4/";
    return this.http.get<SiemAlertsCounttData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice)  });
  }
  getAlertAuthSuccess(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsCounttData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsauthok/";
    return this.http.get<SiemAlertsCounttData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice)  });
  }
  getAlertAuthFailure(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsCounttData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsauthfail/";
    return this.http.get<SiemAlertsCounttData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }

  getAlertCountChart(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsChartData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsCountBarChart/";
    return this.http.get<SiemAlertsChartData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }

  getAlertCountChartDetails(timestamp: string): Observable<SiemAlertsCountTableData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsCountDetails/";
    return this.http.get<SiemAlertsCountTableData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('timestamp', timestamp) });
  }


  getAlertEvolChart(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsChartData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsEvolLineChart/";
    return this.http.get<SiemAlertsChartData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }


  getAlertTopAgentsChart(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsChartData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsTopFiveAgents/";
    return this.http.get<SiemAlertsChartData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }


  getSiemTable(interval: string, rows: string, siem_start_time: string, siem_end_time: string, selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/allsiemalerts/"
    return this.http.get<SiemAlertsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rows', rows).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }

  getAlertTopEvolChart(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsChartData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/alertsEvolTop5/";
    return this.http.get<SiemAlertsChartData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }

  getToken(): Observable<SiemAlertsCounttData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/getToken/";
    return this.http.get<SiemAlertsCounttData[]>(tempURL, { headers: JSONutils.getHeaders()});
  }

  getAgentDetails(selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsCounttData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/getAgentDetails/";
    return this.http.get<SiemAlertsCounttData[]>(tempURL, { headers: JSONutils.getHeaders(), params:new HttpParams().set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice)});
  }

  getTopMitreTactics(interval: string, siem_start_time: string, siem_end_time: string,selectedCustomer:string, selectedDevice:string) : Observable<TopMitreTacticData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/topmitretactics/";
    return this.http.get<TopMitreTacticData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }
  getMitreTacticsDetails(interval: string, siem_start_time: string, siem_end_time: string) : Observable<SiemAlertsChartData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/mitretacticdetails/";
    return this.http.get<SiemAlertsChartData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time) });
  }
  
  getAlertAuthTable(interval: string, rows: string, siem_start_time: string, siem_end_time: string): Observable<SiemAlertsData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/allauthalerts/"
    return this.http.get<SiemAlertsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rows', rows).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time) });
  }

  getAgentVulnerability(agent: string,selectedCustomer:string, selectedDevice:string): Observable<AgentVulnerabilityData[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/getagentvulnerabilities/"
    return this.http.get<AgentVulnerabilityData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('agent', agent).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice)});
  }

  
  getAlertDetails(name:string,interval:string,siem_start_time:string,siem_end_time:string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsData[]> {
    console.log(name)
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/topAgentDetails/"
    return this.http.get<SiemAlertsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('name', name).set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }
  getMitreDetails(name:string,interval:string,siem_start_time:string,siem_end_time:string,selectedCustomer:string, selectedDevice:string): Observable<SiemAlertsData[]> {
    console.log(name)
    let tempURL = "https://10.2.5.232/fp/api/v1/siem/topMitreDetails/"
    return this.http.get<SiemAlertsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('name', name).set('interval', interval).set('fromDateTime', siem_start_time).set('toDateTime', siem_end_time).set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }


 

  // getAlertDetails() {
  //   return "hi";

  // }

  //getSiemTable(interval: string, rows: string,siem_start_time: string,siem_end_time: string): Observable<SiemAlertsData[]> {
  //  let tempURL = "https://10.2.5.232/fp/api/v1/siem/allsiemalerts/" + this.currentDevice.value ;
  //  return this.http.get<SiemAlertsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rows', rows).set('fromDateTime',siem_start_time).set('toDateTime',siem_end_time) });
  // }
  //getSiemTable(interval: string, rows: string,siem_start_time: string,siem_end_time: string): Observable<SiemAlertsData[]> {
  // let tempURL = "https://10.2.5.232/fp/api/v1/siem/allsiemalerts/" + this.currentDevice.value ;
  //return this.http.get<SiemAlertsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rows', rows).set('fromDateTime',siem_start_time).set('toDateTime',siem_end_time) });
  //}
  // getSiemTable(interval: string, rows: string,siem_start_time: string,siem_end_time: string): Observable<SiemAlertsData[]> {
  //  let tempURL = "https://10.2.5.232/fp/api/v1/siem/allsiemalerts/" + this.currentDevice.value ;
  // return this.http.get<SiemAlertsData[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('rows', rows).set('fromDateTime',siem_start_time).set('toDateTime',siem_end_time) });
  // }
}
