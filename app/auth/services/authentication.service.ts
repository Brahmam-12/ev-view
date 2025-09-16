import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { Role } from '../models/role';
import { Router } from '@angular/router';
import { LocalS } from '../utils/Locstorage';
import { User } from '../models';
import { BehaviorSubject, Observable, Observer, of } from 'rxjs';
import { localizedString } from '@angular/compiler/src/output/output_ast';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  private hostname = window.location.host;
  private headers = new HttpHeaders().set('Content-Type', 'application/json');
  public tempTokenSubject = new BehaviorSubject<string | null>(null);
  public tempUserData: any = null;

  private LOGIN_URL = "https://10.2.5.232/fp/api/v1/auth/";
  private TWO_FA = "https://10.2.5.232/fp/api/v1/tfaverify/"

  constructor(private http: HttpClient, private _router: Router) { }

  login(username: string, password: string) {
    let token = LocalS.getToken();

    if (token == null || token == "") {
      this._router.navigate(['/auth/login/']);
    }

    let userDetails = { 'username': username, 'password': LocalS.getEncPwd(password)};
    return this.http.post<any>(this.LOGIN_URL, userDetails, { headers: this.headers }).pipe(map(user => {
      if (user != null) {
        let role = "";
        if (user['role'] == 0) {
          role = Role.Admin;
        } else {
          role = Role.User;
        }
        let menu_details ='';
        if (user['fatpipe'] === true){ menu_details = 'fatpipe';
        }
        else if (user['cybersecurity'] === true) {menu_details = 'cybersecurity';}
        else if (user['network'] === true) {menu_details = 'network';}
        else if (user['network'] === true) {menu_details = 'all_license';
        }else{
             menu_details = 'all_license';
        }       
        user = { ...user, ...{ username }, ...{ role },...{menu_details} };

        this.tempTokenSubject.next(user['fp-api-key']);
        this.tempUserData = user
      }
      return user;
    }));
  }

  verify2faCode(code: string, id: string): Observable<HttpResponse<any>>{
    const headers = new HttpHeaders().set('Content-Type', 'application/json');
    const params = new HttpParams().set('userId', id).set('otptoken', code);

    return this.http.get<HttpResponse<any>>(this.TWO_FA, { headers, params }).pipe((map((twofa: any)=>{
      if(twofa.message === '2FA verified successfully'){
        if (this.tempUserData) {
          LocalS.saveUser(this.tempUserData);
          this.tempUserData = null; // Clear temp data after saving
        }
      }
      return twofa
    })), catchError((error) => {
        throw error;
    }))
  }
}