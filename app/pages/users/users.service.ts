import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { User } from "../../auth/models";
import { Observable } from "rxjs";
import { JSONutils } from "../../auth/utils/JSONUtils";
import { UserData } from "./userData";

@Injectable({ providedIn: 'root' })
export class UsersApiService {
  private hostname = window.location.host;
  private allUsersURL = "https://10.2.5.232/fp/api/v1/users/users/all/";
  private userOnlyURL = "https://10.2.5.232/fp/api/v1/users/users/useronly/";
  private userURL = "https://10.2.5.232/fp/api/v1/users/";

  constructor(private httpClient: HttpClient) { }

  getAllUsers(): Observable<UserData[]> {
    return this.httpClient.get<UserData[]>(this.allUsersURL, { headers: JSONutils.getHeaders() });
  }

  getUserOnly(username: string): Observable<UserData[]> {
    return this.httpClient.post<UserData[]>(this.userOnlyURL, { "username": username }, { headers: JSONutils.getHeaders() });
  }

  addUsers(user: UserData) {
    return this.httpClient.post<User[]>(this.userURL, user, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  updateUsers(user: UserData, uID: string) {
    return this.httpClient.put<UserData[]>(this.userURL + uID, user, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  deleteUsers(uID: string) {
    return this.httpClient.delete<UserData[]>(this.userURL + uID, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  // header and locstorage use
  getUser(user: UserData): Observable<UserData> {
    return this.httpClient.get<UserData>(this.userURL + user.username, { headers: JSONutils.getHeaders() });
  }
}
