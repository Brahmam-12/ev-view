import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Devices } from './gmaps/devices';
import { DevicesStats } from '../live-monitoring/devicesStats';
import { IfaceStatus } from '../analytics/interface-status/ifaceStatus'
import { JSONutils } from '../../auth/utils/JSONUtils';

@Injectable({
  providedIn: 'root'
})
export class MapService {
  private hostname = window.location.host;

  private devicesURL = "https://10.2.5.232/fp/api/v1/devices/all";
  private devicesUpURL = "https://10.2.5.232/fp/api/v1/devicestatus/data/status";

  constructor(private http: HttpClient) { }

  getDevices(): Observable<Devices[]> {
    return this.http.get<Devices[]>(this.devicesURL, { headers: JSONutils.getHeaders() });
  }

  getDevicesUp(): Observable<DevicesStats[]> {
    return this.http.get<DevicesStats[]>(this.devicesUpURL, { headers: JSONutils.getHeaders() });
  }

  getInterfaceStatus(interval: string, device_id): Observable<IfaceStatus[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/interfacestats/data/" + device_id + "/ifacestatus";
    return this.http.get<IfaceStatus[]>(tempURL, { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval) });
  }
}
