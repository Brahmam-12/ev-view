
import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { User } from "../../auth/models";
import { Observable } from "rxjs";
import { JSONutils } from "../../auth/utils/JSONUtils";
import { EmailData } from "./emailData";

@Injectable({ providedIn: 'root' })
export class EmailService {
  private hostname = window.location.host;
  private allUsersURL = "https://10.2.5.232/fp/api/v1/emails/all";
  private userOnlyURL = "https://10.2.5.232/fp/api/v1/users/users/useronly/";
  private userURL = "https://10.2.5.232/fp/api/v1/emails/";

  constructor(private httpClient: HttpClient) { }

  getAllEmails() {
    return this.httpClient.get(this.allUsersURL, { headers: JSONutils.getHeaders() });
  }

  getEmailOnly(username: string): Observable<EmailData[]> {
    return this.httpClient.post<EmailData[]>(this.userOnlyURL, { "username": username }, { headers: JSONutils.getHeaders() });
  }

  addUsers(user: EmailData) {
    return this.httpClient.post(this.userURL, user, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  updateUsers(user: EmailData, uID: string) {
    return this.httpClient.put<EmailData[]>(this.userURL + uID, user, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  deleteUsers(uID: string) {
    return this.httpClient.delete<EmailData[]>(this.userURL + uID, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  // // header and locstorage use
  // getUser(user: EmailData): Observable<EmailData> {
  //   return this.httpClient.get<EmailData>(this.userURL + user.userEmail, { headers: JSONutils.getHeaders() });
  // }
}
