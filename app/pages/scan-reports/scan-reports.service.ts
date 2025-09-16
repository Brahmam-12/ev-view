import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { User } from "../../auth/models";
import { BehaviorSubject, Observable, of , Subscription } from 'rxjs';
import { JSONutils } from "../../auth/utils/JSONUtils";


@Injectable({ providedIn: 'root' }) 
export class SmsService {
    private hostname = window.location.host;
      refresh: Subscription ;
      refresh2: Subscription ;


    private allUsersURL = "https://10.2.5.232/fp/api/v1/sms/all";

    constructor(private httpClient: HttpClient) { }

    unsubscribeAll() {
        if (this.refresh) {
          this.refresh.unsubscribe();
        }
        if (this.refresh2) {
          this.refresh2.unsubscribe();
        }
      }

    // getScanReports () {
    //     return this.httpClient.get(this.allUsersURL, { headers: JSONutils.getHeaders() });
    // }
}