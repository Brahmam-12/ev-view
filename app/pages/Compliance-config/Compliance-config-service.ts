import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable  } from 'rxjs';
import { JSONutils } from '../../auth/utils/JSONUtils';
import { SiemInfo } from './sieminfo';
import { alertsInfo,AlertCount } from './alertcountinfo';
import { ComplianceConfig } from './complianceConfigInfo';

@Injectable({ providedIn: 'root' })
export class ComplianceConfigService {
  private hostname = window.location.host;
  

  okCodes = [200, 201, 202];
  constructor(private http: HttpClient) { }

  updateConfig(config: object,id:string,Customer_id:string): Observable<any> {
    let tempURL = "https://10.2.5.232/fp/api/v1/Complianceconfig/config";
    return this.http.post<any>(tempURL, { "config": config }, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', id).set('customer_id', Customer_id), observe: 'response' });
  }
  getSiemAgents(id:string,interval:any): Observable<SiemInfo[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/Complianceconfig/data/complianceuser";
     return this.http.get<SiemInfo[]>(allCustomersURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', id).set('interval', interval) });
   }
  
   getSiemAgentsAlertCount(id:string,interval:any,Customer_id:string): Observable<AlertCount[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/Complianceconfig/configs1";
     return this.http.get<AlertCount[]>(allCustomersURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', id).set('interval', interval).set('customer_id', Customer_id) });
   }
   getComplianceNistData(interval:string, Customer_id:string, device_id:string,ip_address:string): Observable<alertsInfo[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/Complianceconfig/nistdrildown";
    return this.http.get<alertsInfo[]>(allCustomersURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', device_id).set('interval', interval).set('customer_id', Customer_id).set('ip_address', ip_address) });
   }
   getComplianceGdperData(interval:string, Customer_id:string, device_id:string,ip_address:string): Observable<alertsInfo[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/Complianceconfig/gdprdrildown";
    return this.http.get<alertsInfo[]>(allCustomersURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', device_id).set('interval', interval).set('customer_id', Customer_id).set('ip_address', ip_address) });
   }
  
   getCompliancePciData(interval:string, Customer_id:string, device_id:string,ip_address:string): Observable<alertsInfo[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/Complianceconfig/pcidrildown";
    return this.http.get<alertsInfo[]>(allCustomersURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', device_id).set('interval', interval).set('customer_id', Customer_id).set('ip_address', ip_address) });
   }
  
   getComplianceTscData(interval:string, Customer_id:string, device_id:string,ip_address:string): Observable<alertsInfo[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/Complianceconfig/tscdrildown";
    return this.http.get<alertsInfo[]>(allCustomersURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', device_id).set('interval', interval).set('customer_id', Customer_id).set('ip_address', ip_address) });
   }
  
   getComplianceGpgData(interval:string, Customer_id:string, device_id:string,ip_address:string): Observable<alertsInfo[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/Complianceconfig/gpgdrildown";
    return this.http.get<alertsInfo[]>(allCustomersURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', device_id).set('interval', interval).set('customer_id', Customer_id).set('ip_address', ip_address) });
   }
  
   getComplianceHippData(interval:string, Customer_id:string, device_id:string,ip_address:string): Observable<alertsInfo[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/Complianceconfig/hipadrildown";
    return this.http.get<alertsInfo[]>(allCustomersURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', device_id).set('interval', interval).set('customer_id', Customer_id).set('ip_address', ip_address) });
   }
   
   getComplianceMitrData(interval:string, Customer_id:string, device_id:string,ip_address:string): Observable<alertsInfo[]> {
    let allCustomersURL = "https://10.2.5.232/fp/api/v1/Complianceconfig/mitrerildown";
    return this.http.get<alertsInfo[]>(allCustomersURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', device_id).set('interval', interval).set('customer_id', Customer_id).set('ip_address', ip_address) });
   }
  
}