import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { JSONutils } from "../../auth/utils/JSONUtils";
import { DashboardData } from "./custom-dashboard";

@Injectable({ providedIn: 'root' })
export class CustomDashboardService {
  private hostname = window.location.host;
  private allDataURL = "https://10.2.5.232/fp/api/v1/dashboard/all";
  private editDataURL = "https://10.2.5.232/fp/api/v1/dashboard/";
  private addCustomDashboard = "https://10.2.5.232/fp/api/v1/dashboard/add/custom";

  constructor(private httpClient: HttpClient) { }

  getDashboardConfig() {
    return this.httpClient.get(this.allDataURL, { headers: JSONutils.getHeaders() });
  }
  updateDAshboardConfig(data: DashboardData, uID: string) {
    return this.httpClient.put<DashboardData[]>(this.editDataURL + uID, data, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  addCustom(){
  return this.httpClient.get(this.addCustomDashboard,{ headers: JSONutils.getHeaders()})
  }

}