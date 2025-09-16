import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { DeviceInfo } from './deviceInfo';
import { JSONutils } from '../../auth/utils/JSONUtils';
import { router_info } from './router_Info';

@Injectable({ providedIn: 'root' })
export class DevicesService {
  private hostname = window.location.host;

  private allDevicesURL = "https://10.2.5.232/fp/api/v1/devices/all1";
  private devicesURL = "https://10.2.5.232/fp/api/v1/devices/";
  private apiKeyURL = "https://10.2.5.232/fp/api/v1/api_key/apikey/";
  private RouterURL = "https://10.2.5.232/fp/api/v1/devices/Router";

  devices: DeviceInfo[];
  okCodes = [200, 201, 202];

  constructor(private httpClient: HttpClient) { }

  getAllDevices(): Observable<{ devices: DeviceInfo[], routerInfo: any[] }> {
    return this.httpClient.get<{ devices: DeviceInfo[], routerInfo: any[] }>(this.allDevicesURL, { headers: JSONutils.getHeaders() });
  }

  getApiKey(device: DeviceInfo): void {
    this.httpClient.get(this.apiKeyURL, { headers: JSONutils.getHeaders() }).subscribe(response => {
      device.api_key = response['api_key'].trim();
      device.device_id = response['id'].trim();
    });
  }

  // addDevice(device: DeviceInfo): Observable<HttpResponse<any>> {
  //   return this.httpClient.post(this.devicesURL, device, { headers: JSONutils.getHeaders(), observe: 'response' });
  // }

  updateDevice(device_id: string, device: DeviceInfo): Observable<HttpResponse<any>> {
    return this.httpClient.put(this.devicesURL + device_id, device, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  // deleteDevice(device_id: string): Observable<HttpResponse<any>> {
  //   return this.httpClient.delete(this.devicesURL + device_id, { headers: JSONutils.getHeaders(), observe: 'response' });
  // }

  addRouterInfo(Router_info: router_info): Observable<HttpResponse<any>> {
    return this.httpClient.post(this.RouterURL, Router_info, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  updateRouter(router_ip: string, device_id: string, routerInfo: router_info): Observable<HttpResponse<any>> {
    return this.httpClient.put(`${this.RouterURL}/${device_id}/${router_ip}`, routerInfo, { headers: JSONutils.getHeaders(), observe: 'response' });
}


  deleteRouter(router_ip: string, device_id: string): Observable<HttpResponse<any>> {
    return this.httpClient.delete(`${this.RouterURL}/${router_ip}/${device_id}`, {
      headers: JSONutils.getHeaders(),
      observe: 'response'
    });
  }


}
