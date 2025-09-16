import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { JSONutils } from 'app/auth/utils/JSONUtils';

@Injectable({ providedIn: 'root' })

export class HeaderService {
    private hostname = window.location.host; 
    private URLs="https://10.2.5.232/fp/api/v1/utils/datas";

    constructor(private http: HttpClient) { }

    version(): Observable<string> {
        return this.http.get<string>(this.URLs, { headers: JSONutils.getHeaders() });
      }
}