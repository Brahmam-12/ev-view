import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JSONutils } from 'app/auth/utils/JSONUtils';

@Injectable({
  providedIn: 'root'
})
export class DnsFilterService {

  constructor(private http: HttpClient) { }

  dnsFilterUrl = 'https://10.2.5.232/fp/api/v1/dnsfilterstats/data/';

  getDnsFilterData(selectedDevice: string, selectedTime: string, start_time: string, end_time: string): Observable<any> {
    return this.http.get(this.dnsFilterUrl + selectedDevice, {headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', selectedTime). set('from_time', start_time).set('to_time', end_time)});
  }

  getDnsTopSources(selectedDevice: string, selectedTime: string, start_time: string, end_time: string): Observable<any> {
    return this.http.get(this.dnsFilterUrl + selectedDevice + '/topsource', {headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', selectedTime). set('from_time', start_time).set('to_time', end_time)});
  }

  getDnsTopDest(selectedDevice: string, selectedTime: string, start_time: string, end_time: string): Observable<any> {
    return this.http.get(this.dnsFilterUrl + selectedDevice + '/topdest', {headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', selectedTime). set('from_time', start_time).set('to_time', end_time)});
  }

  getDnsTopIP(selectedDevice: string, selectedTime: string, start_time: string, end_time: string): Observable<any> {
    return this.http.get(this.dnsFilterUrl + selectedDevice + '/topblacklistip', {headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', selectedTime). set('from_time', start_time).set('to_time', end_time)});
  }

  getDnsTopDomain(selectedDevice: string, selectedTime: string, start_time: string, end_time: string): Observable<any> {
    return this.http.get(this.dnsFilterUrl + selectedDevice + '/topblacklistdomain', {headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', selectedTime). set('from_time', start_time).set('to_time', end_time)});
  }

}
