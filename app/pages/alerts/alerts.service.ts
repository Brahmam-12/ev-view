import { Injectable } from "@angular/core";
import { HttpClient,HttpParams } from "@angular/common/http";
import { AlertInfo } from "./alertInfo";
import { Interface } from './interface';
import { TunnelIPs } from '../statistics/tunnel/tunnelIPs';
import { IPSecTunnel } from '../statistics/ipsec/ipsecTunnel';
import { DeviceInfo } from '../devices/deviceInfo';
import { AlertRule } from './alertRule';
import { Observable } from 'rxjs';
import { JSONutils } from '../../auth/utils/JSONUtils';
import { BgpTunnel } from "../statistics/bgp/bgpTunnel";
import { OspfTunnel } from "../statistics/ospf/ospfTunnel";
import { AlertData } from "../siem-alert-config/alertData";
import { AlertDataInfo } from "../siem-alert-config/alertDataInfo";
import { BehaviorSubject} from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AlertsService {
  private hostname = window.location.host;

  private devicesURL = "https://10.2.5.232/fp/api/v1/devices/all/";
  private emailTestURL = "https://10.2.5.232/fp/api/v1/mailconfig/verify/email/";
  private phoneTestURL = "https://10.2.5.232/fp/api/v1/mailconfig/verify/phone/";
  private alertsConfigV2agentURL = "https://10.2.5.232/fp/api/v1/alertconfigv2/";
  private alertsConfigV2URL = "https://10.2.5.232/fp/api/v1/alertconfigv2/";
  private alertsConfigV2URL2 = "https://10.2.5.232/fp/api/v1/alertconfigv2/siemalert/"
  private deleteSiemURL = "https://10.2.5.232/fp/api/v1/alertconfigv2/siem/";
  private alertsConfigV2URL1 = "https://10.2.5.232/fp/api/v1/alertconfigv2/siemalert";
  private devicesURL1 = "https://10.2.5.232/fp/api/v1/qosstats/all/devices";
  selectedCustomerID = new BehaviorSubject<string>(null);
  constructor(private httpClient: HttpClient) { }



  

  getAllDevices(): Observable<DeviceInfo[]> {
    return this.httpClient.get<DeviceInfo[]>(this.devicesURL, { headers: JSONutils.getHeaders() });
  }

  getAllDevices1(selectedCustomer: string): Observable<DeviceInfo[]> {
    return this.httpClient.get<DeviceInfo[]>(this.devicesURL1 , { headers: JSONutils.getHeaders(), params: new HttpParams().set('customer_id', selectedCustomer),});
  }
  

  getDeviceInterfaces(device_id: string): Observable<Interface[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + device_id + "/wans/";
    return this.httpClient.get<Interface[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getDeviceMPSecTunnels(device_id: string): Observable<TunnelIPs[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/mpsecpathstats/data/" + device_id + "/mpsecpaths/";
    return this.httpClient.get<TunnelIPs[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getDeviceIPSecTunnels(device_id: string): Observable<IPSecTunnel[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/ipsectunnelstats/data/" + device_id + "/tunnels/";
    return this.httpClient.get<IPSecTunnel[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getDeviceBgpTunnels(device_id: string): Observable<BgpTunnel[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/bgpstats/data/" + device_id + "/bgpname";
    return this.httpClient.get<BgpTunnel[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  getAlertRules(): Observable<AlertInfo[]> {
    return this.httpClient.get<AlertInfo[]>(this.alertsConfigV2URL + "all1", { headers: JSONutils.getHeaders() })
  }
  getDeviceOspfTunnels(device_id: string): Observable<OspfTunnel[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/ospfstats/data/" + device_id + "/ospfname";
    return this.httpClient.get<OspfTunnel[]>(tempURL, { headers: JSONutils.getHeaders() });
  }


  addAlertRule(alertInfo: AlertRule) {
    return this.httpClient.post<AlertRule>(this.alertsConfigV2URL, alertInfo, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  editAlertRule(alertInfo: AlertRule) {
    return this.httpClient.put<AlertRule>(this.alertsConfigV2URL + alertInfo.alert_id, alertInfo, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  deleteAlertRule(alertInfo: AlertRule) {
    return this.httpClient.delete<AlertRule>(this.alertsConfigV2URL + alertInfo.alert_id, { headers: JSONutils.getHeaders(), observe: 'response' });
  }



  testEmailAddr(emailAddr: string) {
    let body = '{ "email": "' + emailAddr + '" }';
    return this.httpClient.post<string>(this.emailTestURL, body, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  testPhoneNum(phoneNum: string) {
    let body = '{ "phone": "' + phoneNum + '" }';
    return this.httpClient.post<string>(this.phoneTestURL, body, { headers: JSONutils.getHeaders(), observe: 'response' });
  }
  getAlertDetails():Observable<AlertDataInfo[]> {
    return this.httpClient.get<AlertDataInfo[]>(this.alertsConfigV2URL + "allAlertData", { headers: JSONutils.getHeaders() })
  }
  addAlertData(alertInfo: AlertData) {
    return this.httpClient.post<AlertData>(this.alertsConfigV2URL, alertInfo, { headers: JSONutils.getHeaders(), observe: 'response' });
  }
  editAlertData(alertInfo: AlertData) {
    return this.httpClient.put<AlertData>(this.alertsConfigV2URL + alertInfo.alert_id, alertInfo, { headers: JSONutils.getHeaders(), observe: 'response' });
  }
  deleteAlertData(alertInfo: AlertData) {
    console.log(alertInfo.alert_id)
    return this.httpClient.delete<AlertData>(this.alertsConfigV2URL + alertInfo.alert_id, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  addAgentAlert(data1:any):Observable<any>{
    console.log('testess')
    return this.httpClient.post<any>(this.alertsConfigV2agentURL, data1,{ headers: JSONutils.getHeaders(), observe: 'response' });
    }

    addAlert(data1:any):Observable<any>{
      return this.httpClient.post<any>(this.alertsConfigV2URL1, data1,{ headers: JSONutils.getHeaders(), observe: 'response' });
      }
  
  editAgentAlert(data:any,alert_id):Observable<any>{
    return this.httpClient.put<any>(this.alertsConfigV2URL2+alert_id, data,{ headers: JSONutils.getHeaders(), observe: 'response' });
  }
  deleteSiemAlert(alert_id) {
    return this.httpClient.delete<AlertData>(this.deleteSiemURL + alert_id, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

}
