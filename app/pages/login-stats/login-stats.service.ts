import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import {LoginStatsData  } from './loginstatsData';
import { JSONutils } from '../../auth/utils/JSONUtils';
        
@Injectable({ providedIn: 'root' })       
export class AuthlogService {        
    private hostname = window.location.host;
 private allLoginStatsURL = "https://10.2.5.232/fp/api/v1/loginstats/data"
    constructor(private httpClient: HttpClient) { }

    getAllLoginStatsData(interval: string): Observable < LoginStatsData[] > {
        return this.httpClient.get < LoginStatsData[] > (this.allLoginStatsURL,
        { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval)});
    }    
}
