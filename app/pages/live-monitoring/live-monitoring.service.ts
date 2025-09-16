import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { JSONutils } from "../../auth/utils/JSONUtils";
import { AgentData } from '../ev3-dashboard/agentData';
import { DevicesStats } from './devicesStats';
import { InterfaceStats } from './interfaceStats';
import { MPSecStats } from './mpsecStats';
import { TextAlert } from '../global-alerts/textAlerts';
import { BwUtilStats } from './bwUtilStats';
import { IPSecStats } from '../statistics/ipsec/ipsecStats';
import { SiemAlertsData } from '../siem-stats-pages/siem-alerts/siem-alerts-data';
import { AgentDetailsData } from '../agent-details/agentDetailsData';

@Injectable({ providedIn: 'root' })
export class LiveMonitoringService {
  private hostname = window.location.host;

  private devicesUpURL = "https://10.2.5.232/fp/api/v1/devicestatus/data/status/up";
  private devicesDownURL = "https://10.2.5.232/fp/api/v1/devicestatus/data/status/down";
  private tunnelStatusURL = "https://10.2.5.232/fp/api/v1/mpsecpathstats/data/mon/mpsecpathstatus";
  private interfaceStatusURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/mon/interfacestatus";
  private textAlertsURL = "https://10.2.5.232/fp/api/v1/alertlog/mon/alerts";
  private bandwidthUtilURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/bwutil/mon";
  private ipsecTunnelURL = "https://10.2.5.232/fp/api/v1/ipsectunnelstats/data/mon/tunnelstatus";
  private deviceDisableURL = "https://10.2.5.232/fp/api/v1/devicestatus/data/status/disable";

  private allagentsURL = "https://10.2.5.232/fp/api/v1/siem/agentByAllCustomer";
  private agentsByIdURL = "https://10.2.5.232/fp/api/v1/siem/agentByCustomerId";
  private siemAlertsURL = "https://10.2.5.232/fp/api/v1/alertlog/mon/siemalerts";
  private agentLevel = "https://10.2.5.232/fp/api/v1/siem/agentLevel"
  private agentLevel1 = "https://10.2.5.232/fp/api/v1/siem/dashboardAlertDetails"
  private criticalAlerts = "https://10.2.5.232/fp/api/v1/siem/dashboardCriticalAlertDetails"
  private AgentData = "https://10.2.5.232/fp/api/v1/siem/dashboardCriticalAlertDetailsByAgent"
  private AlertCount = "https://10.2.5.232/fp/api/v1/siem/dashboardCriticalAlertDetailsForAllLevel"
  private agentsDetails = "https://10.2.5.232/fp/api/v1/siem/agentInfo";
  private agentsDetailsByID = "https://10.2.5.232/fp/api/v1/siem/agentInfoById";
  private agentAdminEmail = "https://10.2.5.232/fp/api/v1/alertconfigv2/agentAdminEmail";
  private agentsGroupByIdURL = "https://10.2.5.232/fp/api/v1/siem/agentGroupDetailsByCustomerIdGroup";
  private alertsConfigV2URL2 = "https://10.2.5.232/fp/api/v1/alertconfigv2/siem_groupalert/";
  private alertsConfigV2URL1 = "https://10.2.5.232/fp/api/v1/alertconfigv2/siemGroupAlert/";
  private agentsDataURL = "https://10.2.5.232/fp/api/v1/siem/agentDetailsByCustomerId";
  private getAgentAlertsURL = "https://10.2.5.232/fp/api/v1/alertconfigv2/siemAgentAlert/"
  private agentsDetailsByDevice = "https://10.2.5.232/fp/api/v1/userusagestats/data/users";

  constructor(private http: HttpClient) { }

  getDevicesUp(): Observable<DevicesStats[]> {
    return this.http.get<DevicesStats[]>(this.devicesUpURL, { headers: JSONutils.getHeaders() });
  }

  getDevicesDown(): Observable<DevicesStats[]> {
    return this.http.get<DevicesStats[]>(this.devicesDownURL, { headers: JSONutils.getHeaders() });
  }

  getTunnelStatus(): Observable<MPSecStats[]> {
    return this.http.get<MPSecStats[]>(this.tunnelStatusURL, { headers: JSONutils.getHeaders() });
  }

  getInterfaceStatus(): Observable<InterfaceStats[]> {
    return this.http.get<InterfaceStats[]>(this.interfaceStatusURL, { headers: JSONutils.getHeaders() });
  }

  getTextAlerts(interval: string, limit: string): Observable<TextAlert[]> {
    return this.http.get<TextAlert[]>(this.textAlertsURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit) });
  }

  getBandwidthUtilStats(interval: string): Observable<BwUtilStats[]> {
    return this.http.get<BwUtilStats[]>(this.bandwidthUtilURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }

  getIpSecStatus(): Observable<IPSecStats[]> {
    return this.http.get<IPSecStats[]>(this.ipsecTunnelURL, { headers: JSONutils.getHeaders() });
  }

  getDisableDevice(): Observable<DevicesStats[]> {
    return this.http.get<DevicesStats[]>(this.deviceDisableURL, { headers: JSONutils.getHeaders() });
  }
  
  getAllAgents(): Observable<AgentData[]> {
    return this.http.get<AgentData[]>(this.allagentsURL, { headers: JSONutils.getHeaders() });
  }

  getUsersByDevice(selectedDevice:string){
    return this.http.get(this.agentsDetailsByDevice, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', selectedDevice) });
  }

  getAgentsById(id:string,device_id:string): Observable<AgentData[]> {
    console.log(id)
    return this.http.get<AgentData[]>(this.agentsByIdURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', id).set('device_id', device_id) });
  }
  
  getSiemAlerts(interval: string, limit: string): Observable<TextAlert[]> {
    return this.http.get<TextAlert[]>(this.siemAlertsURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('limit', limit) });
  }
   
  getDashboardAlertDetails(from: string, to: string, selectedCustomer: string, selectedDevice: string): Observable<SiemAlertsData[]>{
    return this.http.get<SiemAlertsData[]>(this.agentLevel, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', selectedCustomer).set('from', from).set('to', to).set('device_id', selectedDevice) });
  }
  getDashboardAlertDetails1(selectedCustomer: string,selectedDevice:string): Observable<SiemAlertsData[]>{
    return this.http.get<SiemAlertsData[]>(this.agentLevel1, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', selectedCustomer).set('device_id', selectedDevice) });
  }
  
  getDashboardCriticalAlertDetails1(selectedCustomer: string,selectedDevice:string,interval:string): Observable<SiemAlertsData[]>{
    return this.http.get<SiemAlertsData[]>(this.criticalAlerts, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', selectedCustomer).set('device_id', selectedDevice).set('interval', interval) });
  }
  getDashboardAlertDetailsByAgents(from: string, to: string, selectedCustomer: string, name:string,selectedDevice:string): Observable<SiemAlertsData[]>{
    return this.http.get<SiemAlertsData[]>(this.AgentData, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', selectedCustomer).set('from', from).set('to', to).set('name',name).set('device_id',selectedDevice) });
  }

   getTotalAlertCount(selectedCustomer: string,selectedDevice:string){
    console.log(selectedCustomer)
    return this.http.get(this.AlertCount, { headers: JSONutils.getHeaders(), params: new HttpParams().set('id', selectedCustomer).set('device_id', selectedDevice) });
  }


  getAllAgentsDetails(selectedCustomer:string, selectedDevice:string): Observable<AgentDetailsData[]> {
    return this.http.get<AgentDetailsData[]>(this.agentsDetails, { headers: JSONutils.getHeaders(), params: new HttpParams().set('selectedCustomer', selectedCustomer).set('selectedDevice', selectedDevice) });
  }

  editAgentsDetails(data: AgentDetailsData): Observable<AgentDetailsData[]> {
    return this.http.put<AgentDetailsData[]>(this.agentsDetails, data, { headers: JSONutils.getHeaders(), params: new HttpParams() });
  }

  getAgentsDetailsById(agentId: string, agentIp: string, agent:string): Observable<AgentDetailsData[]> {
    return this.http.get<AgentDetailsData[]>(this.agentsDetailsByID, { headers: JSONutils.getHeaders(), params: new HttpParams().set('agent_id',agentId).set('agent_ip', agentIp).set('agent_name', agent) });
  }

  getAgentAdminEmail(id:string) {
    return this.http.get(this.agentAdminEmail, { headers: JSONutils.getHeaders(), params: new HttpParams().set('device_id', id) });
  }
  

  getAgentsGroupById(device_id:string): Observable<AgentData[]> {
    return this.http.get<AgentData[]>(this.agentsGroupByIdURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('device_id', device_id) });
  }

  getAgentsByGroup(device_id:string,group:string): Observable<AgentData[]> {
    return this.http.get<AgentData[]>(this.alertsConfigV2URL2, { headers: JSONutils.getHeaders(), params: new HttpParams().set('device_id', device_id).set('group', group) });
  }

  getAgentsGroupById1(device_id:string): Observable<AgentData[]> {
    return this.http.get<AgentData[]>(this.alertsConfigV2URL1, { headers: JSONutils.getHeaders(), params: new HttpParams().set('device_id', device_id) });
  }

  getAgents(device_id:string): Observable<AgentData[]> {
    return this.http.get<AgentData[]>(this.agentsDataURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('device_id', device_id) });
  }

  getAgentsAlerts(device_id:string): Observable<AgentData[]> {
    return this.http.get<AgentData[]>(this.getAgentAlertsURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('device_id', device_id).set('agent_siem_alerts', 'agent_siem_alerts') });
  }

}
