import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { JSONutils } from '../../../auth/utils/JSONUtils';

@Injectable({
    providedIn: 'root'
})

export class DrillDownService {
    constructor(private http: HttpClient) { }

    tempUrl = "https://10.2.5.232/fp/api/v1/idsstats/data/"

    getSourceIPs(device: string, interval: string, src_ip: string, start: string, end: string) {
        return this.http.get<[]>(this.tempUrl + device + "/drilldownsources", { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('src_ip', src_ip).set('fromDateTime', start).set('toDateTime', end) });
    }

    getDestinationIPs(device: string, interval: string, dst_ip: string, start: string, end: string) {
        return this.http.get<[]>(this.tempUrl + device + "/drilldowndestinations", { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('dst_ip', dst_ip).set('fromDateTime', start).set('toDateTime', end) });
    }

    getAttacksBySeverity(device: string, interval: string, severity: string, start: string, end: string) {
        return this.http.get<[]>(this.tempUrl + device + "/drilldownseverity", { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('severity', severity).set('fromDateTime', start).set('toDateTime', end) });
    }

    getAttacksByCategory(device: string, interval: string, category: string, start: string, end: string) {
        return this.http.get<[]>(this.tempUrl + device + "/drilldowncategory", { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('category', category).set('fromDateTime', start).set('toDateTime', end) });
    }

    getAttackClassificationByType(device: string, interval: string, classtype: string, start: string, end: string) {
        return this.http.get<[]>(this.tempUrl + device + "/drilldownclasstype", { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('classtype', classtype).set('fromDateTime', start).set('toDateTime', end) });
    }

    getAttacksBySignatureID(device: string, interval: string, sig_sid: string, start: string, end: string) {
        return this.http.get<[]>(this.tempUrl + device + "/drilldownsignatureid", { headers: JSONutils.getHeaders(), params: new HttpParams().set('interval', interval).set('sig_sid', sig_sid).set('fromDateTime', start).set('toDateTime', end) });
    }
}
