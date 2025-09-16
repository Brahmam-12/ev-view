import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { User } from "../../auth/models";
import { Observable } from "rxjs";
import { JSONutils } from "../../auth/utils/JSONUtils";
import { SmsData } from "./smsData";

@Injectable({ providedIn: 'root' })
export class SmsService {
  private hostname = window.location.host;
  private allUsersURL = "https://10.2.5.232/fp/api/v1/sms/all";
  private userOnlyURL = "https://10.2.5.232/fp/api/v1/sms/";
  private userURL = "https://10.2.5.232/fp/api/v1/sms/";

  constructor(private httpClient: HttpClient) { }

  getAllSms() {
    return this.httpClient.get(this.allUsersURL, { headers: JSONutils.getHeaders() });
  }

  getEmailOnly(username: string): Observable<SmsData[]> {
    return this.httpClient.post<SmsData[]>(this.userOnlyURL, { "username": username }, { headers: JSONutils.getHeaders() });
  }

  addSmsConfig(user: SmsData) {
    return this.httpClient.post(this.userURL, user, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  updateSmsConfig(user: SmsData, uID: string) {
    return this.httpClient.put<SmsData[]>(this.userURL + uID, user, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  deleteSmsConfig(uID: string) {
    return this.httpClient.delete<SmsData[]>(this.userURL + uID, { headers: JSONutils.getHeaders(), observe: 'response' });
  }
}