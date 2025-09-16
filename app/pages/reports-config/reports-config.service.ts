import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JSONutils } from '../../auth/utils/JSONUtils';

import { ReportsConfig } from './reportsConfig';
import { ReportsEmails } from './reportsEmails';

@Injectable({ providedIn: 'root' })
export class ReportsConfigService {
  private hostname = window.location.host;

  constructor(private httpClient: HttpClient) { }

  getReportsConfig(): Observable<ReportsConfig[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/reportsconfig/config/";
    return this.httpClient.get<ReportsConfig[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  saveReportsConfig(config: object) {
    let tempURL = "https://10.2.5.232/fp/api/v1/reportsconfig/config/";
    return this.httpClient.post<ReportsConfig>(tempURL, { "config": config }, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  getReportsEmail(): Observable<ReportsEmails[]> {
    let tempURL = "https://10.2.5.232/fp/api/v1/reportsconfig/emails/";
    return this.httpClient.get<ReportsEmails[]>(tempURL, { headers: JSONutils.getHeaders() });
  }

  saveReportsEmail(emails: string) {
    let tempURL = "https://10.2.5.232/fp/api/v1/reportsconfig/emails/";
    return this.httpClient.post<ReportsEmails>(tempURL, { "emails": emails }, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  downloadReport(report: string): Observable<any> {
	let tempURL = "https://"+ this.hostname + "/fp/api/v1/reportsconfig/download_report/";
	return this.httpClient.post(tempURL, { "report": report }, { headers: JSONutils.getHeaders(), responseType: "blob", observe: "response" });
  }

  emailReport() {

  }
}
