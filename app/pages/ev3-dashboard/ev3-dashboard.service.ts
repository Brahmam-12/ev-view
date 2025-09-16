
import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from '@angular/common/http';
import { JSONutils } from '../../auth/utils/JSONUtils';

import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({providedIn:'root'})
export class LicenseInfoService{
  constructor(private httpClient: HttpClient){}

  sendAgentEmail(recipientEmail: string, subject: string, body: string, customer_id: string, device_id: string, incident: string, type: string) {
    const tempUrl = 'https://10.2.5.232/fp/api/v1/sendreport/sendAgentEmail';
    const payload = {
      recipientEmail: recipientEmail,
      subject: subject,
      body: body,
      incident: incident,
      type: type
    };
    return this.httpClient.post(tempUrl, payload, { headers: JSONutils.getHeaders(), params: new HttpParams().set('customer_id', customer_id).set('device_id', device_id) });
  }

  sendAgentSMS(recipientPhone: string,  body: string, customer_id: string, device_id: string,incident: string, type: string) {
    const tempUrl = 'https://10.2.5.232/fp/api/v1/sendreport/sendAgentSms';
    const payload = {
      recipientPhone: recipientPhone,
      body: body, 
      incident: incident,
      type: type
    };
    return this.httpClient.post(tempUrl, payload, { headers: JSONutils.getHeaders(), params: new HttpParams().set('customer_id', customer_id).set('device_id', device_id) });
  }




}

