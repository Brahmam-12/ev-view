//import { User } from "../models";
import * as SecureLS from 'secure-ls';
import MD5 from 'crypto-js/md5';
//import { UserData } from '../../pages/users/userData';
import { DatePipe } from '@angular/common';
import { Injectable } from '@angular/core';

@Injectable()
export class LocalS {
  constructor(public datepipe: DatePipe) {
  }

  private static secureStorage: SecureLS;

  public static saveUser(data: any) {
    let apiKey = data["fp-api-key"];
    let cid = data["customer_id"];
    let username = data["username"];
    let role = data["role"];
    let customer_name = data["customer_name"];
    let menu_details = data["menu_details"];

    if (this.secureStorage == null) {
      this.secureStorage = new SecureLS({ encodingType: 'aes', isCompression: false, encryptionSecret: 'sKzYtZrdDNjYsYsFuzMdaFT8mqq63NFQzprNXSDpXxTyU8HK2twjkEgwhQg7mDTw3yp68vQPJRB2FcMj75qLDTN5tuqS63Qd8aC3ZXxRC46Gv9qr7ghh9sUUHqWHCyas' });
    }
    this.secureStorage.set("token", apiKey);
    this.secureStorage.set("cid", cid);
    this.secureStorage.set("user", username);
    this.secureStorage.set("role", role);
    this.secureStorage.set("customer_name", customer_name);
    localStorage.setItem("menu_details", JSON.stringify(menu_details));

    return Promise.resolve();
  }

  public static removeUser() {
    this.secureStorage.remove("token");
    this.secureStorage.remove("cid");
    this.secureStorage.remove("user");
    this.secureStorage.remove("role");
    this.secureStorage.remove("customer_name");
  }

  public static getToken() {
    if (this.secureStorage == null) {
      this.secureStorage = new SecureLS({ encodingType: 'aes', isCompression: false, encryptionSecret: 'sKzYtZrdDNjYsYsFuzMdaFT8mqq63NFQzprNXSDpXxTyU8HK2twjkEgwhQg7mDTw3yp68vQPJRB2FcMj75qLDTN5tuqS63Qd8aC3ZXxRC46Gv9qr7ghh9sUUHqWHCyas' });
    }
    return this.secureStorage.get("token");
  }

  public static getCID() {
    if (this.secureStorage == null) {
      this.secureStorage = new SecureLS({ encodingType: 'aes', isCompression: false, encryptionSecret: 'sKzYtZrdDNjYsYsFuzMdaFT8mqq63NFQzprNXSDpXxTyU8HK2twjkEgwhQg7mDTw3yp68vQPJRB2FcMj75qLDTN5tuqS63Qd8aC3ZXxRC46Gv9qr7ghh9sUUHqWHCyas' });
    }
    return this.secureStorage.get("cid");
  }

  public static getCustomerName() {
    if (this.secureStorage == null) {
      this.secureStorage = new SecureLS({ encodingType: 'aes', isCompression: false, encryptionSecret: 'sKzYtZrdDNjYsYsFuzMdaFT8mqq63NFQzprNXSDpXxTyU8HK2twjkEgwhQg7mDTw3yp68vQPJRB2FcMj75qLDTN5tuqS63Qd8aC3ZXxRC46Gv9qr7ghh9sUUHqWHCyas' });
    }
    return this.secureStorage.get("customer_name");
  }

  public static getMenuDetails() {
    // ✅ Retrieve menu_details from localStorage
    const menuDetails = localStorage.getItem("menu_details");
    return menuDetails ? JSON.parse(menuDetails) : null;
  }

  public static getUsername() {
    if (this.secureStorage == null) {
      this.secureStorage = new SecureLS({ encodingType: 'aes', isCompression: false, encryptionSecret: 'sKzYtZrdDNjYsYsFuzMdaFT8mqq63NFQzprNXSDpXxTyU8HK2twjkEgwhQg7mDTw3yp68vQPJRB2FcMj75qLDTN5tuqS63Qd8aC3ZXxRC46Gv9qr7ghh9sUUHqWHCyas' });
    }
    return this.secureStorage.get("user");
  }

  public static getRole() {
    if (this.secureStorage == null) {
      this.secureStorage = new SecureLS({ encodingType: 'aes', isCompression: false, encryptionSecret: 'sKzYtZrdDNjYsYsFuzMdaFT8mqq63NFQzprNXSDpXxTyU8HK2twjkEgwhQg7mDTw3yp68vQPJRB2FcMj75qLDTN5tuqS63Qd8aC3ZXxRC46Gv9qr7ghh9sUUHqWHCyas' });
    }
    return this.secureStorage.get("role");
  }

  //public static getUser(json: any): User {
  //  json = JSON.parse(json);
  //  if (json == null || json == '' || typeof (json) == 'undefined')
  //  return null;

  //  let username = this.getVal(json, 'username');
  //  let role = this.getVal(json, 'role');
  //  let token = this.getVal(json, 'fp-api-key');
  //  let status = this.getVal(json, 'status');
  //  let user: User = new User(username, token, role, status);
  //  return user;
  //}

  //public static getLoginUser(json: any): UserData {
  //  json = JSON.parse(json);
  //  if (json == null || json == '' || typeof (json) == 'undefined')
  //    return null;

  //  let username = this.getVal(json, 'username');

  //  let role = Number.parseInt(this.getVal(json, 'role'));
  //  let user: UserData = new UserData();

  //  user.username = username;
  //  user.role = role;

  //  return user;
  //}

  //private static getVal(json: string, key: string): string {
  //  if (json == null || json == '' || typeof (json) == 'undefined') {
  //    return null;
  //  }

  //  let value = json[key];
  //  return value != null ? value : null;
  //}

  /* private static checkExpiry(user: any) {
       return new Promise((resolve) => {
           if (user) {
               const dataObj = JSON.parse(user);
               let exp = moment(dataObj.expiry);
               let cur = moment();
               let diff = exp.diff(cur);//hours
               let duration = moment.duration(diff);

               let days = duration.days();
               let hours = duration.hours();
               let min = duration.minutes();

               if (dataObj.expiry && (days <= 0 && hours <= 0 && min < 0)) {

                   this.removeUser();
                   delete dataObj.expiry;
                   resolve(dataObj);
               }
  }
           resolve();
       });
   }*/


  //get live monitoring alert value
  public static getAlertValue() {
    return localStorage.getItem("isAlertEnabled");
  }

  //set live monitoring alert value
  public static isAlertEnabled(value: any) {
    return localStorage.setItem('isAlertEnabled', value)
  }
  //set previous alert response
  public static setAlertData(value: any) {
    return localStorage.setItem('alertData', value)
  }
  //get previous alert response
  public static getAlertData() {
    return localStorage.getItem('alertData');
  }
  public static getEncPwd(passwd: string) {
    return MD5(passwd).toString();
  }

  public static saveInstanceID(instanceID: string) {
    localStorage.setItem("instance_id", instanceID);
  }

  public static getInstanceID() {
    return localStorage.getItem("instance_id");
  }

  public static saveInstanceName(instanceName: string) {
    localStorage.setItem("instance_Name", instanceName);
  }
  public static getInstanceName() {
    return localStorage.getItem("instance_Name");
  }

  public static removeInstanceID() {
    return localStorage.removeItem("instance_id");
  }

  // @param data - set current theme
  public static saveCurrentTheme(theme: any) {
    localStorage.setItem("currentTheme", theme);
  }

  // get current selected theme
  public static getCurrentTheme() {
    return localStorage.getItem("currentTheme");
  }
  // public static getMenu(menu: any) {
  //   localStorage.setItem("menu_details", menu);
  // }

  // // get current selected theme
  // public static setMenu() {
  //   return localStorage.getItem("menu_details");
  // }

  // remove current theme on load.
  public static removeCurrentTheme() {
    return localStorage.removeItem("currentTheme");
  }

  public static saveCurrentTime(time: any) {
    localStorage.setItem("currentTime", time);
  }

  public static getCurrentTime() {
    return localStorage.getItem("currentTime");
  }

  public static removeCurrentTime() {
    return localStorage.removeItem("currentTime");
  }

  //Selected time  period
  public static saveSelectedTimePeriod(time: any) {
    localStorage.setItem("SelectedTimePeriod", time);
  }
  public static getSelectedTimePeriod() {
    return localStorage.getItem("SelectedTimePeriod");
  }
  public static removeSelectedTimePeriod() {
    return localStorage.removeItem("SelectedTimePeriod");
  }

  //Interface local storage slected time period
  public static saveInterfaceTimePeriod(time: any) {
    localStorage.setItem("SelectedInterfaceTimePeriod", time);
  }
  public static getInterfaceTimePeriod() {
    return localStorage.getItem("SelectedInterfaceTimePeriod");
  }
  public static removeInterfaceTimePeriod() {
    return localStorage.removeItem("SelectedInterfaceTimePeriod");
  }

  // ipsec local storage slected time period

  public static saveIpsecTimePeriod(time: any) {
    localStorage.setItem("SelectedIpsecTimePeriod", time);
  }
  public static getIpsecTimePeriod() {
    return localStorage.getItem("SelectedIpsecTimePeriod");
  }
  public static removeIpsecTimePeriod() {
    return localStorage.removeItem("SelectedIpsecTimePeriod");
  }

  // mpsecQos local storage slected time period

  public static saveMpsecQosTimePeriod(time: any) {
    localStorage.setItem("SelectedMpsecQosTimePeriod", time);
  }
  public static getMpsecQosTimePeriod() {
    return localStorage.getItem("SelectedMpsecQosTimePeriod");
  }
  public static removeMpsecQosTimePeriod() {
    return localStorage.removeItem("SelectedMpsecQosTimePeriod");
  }


    // Dns local storage slected time period
  public static saveDnsTimePeriod(time: any) {
    localStorage.setItem("SelectedDnsTimePeriod", time);
  }
  public static getDnsTimePeriod() {
    return localStorage.getItem("SelectedDnsTimePeriod");
  }
  public static removeDnsTimePeriod() {
    return localStorage.removeItem("SelectedDnsTimePeriod");
  }
  
  //Mpsec Overlay local storage slected time period
  public static saveMpsecOverlayTimePeriod(time: any) {
    localStorage.setItem("SelectedMpsecOverlayTimePeriod", time);
  }
  public static getMpsecOverlayTimePeriod() {
    return localStorage.getItem("SelectedMpsecOverlayTimePeriod");
  }
  public static removeMpsecOverlayTimePeriod() {
    return localStorage.removeItem("SelectedMpsecOverlayTimePeriod");
  }

//qos local storage slected time period
  public static saveQosTimePeriod(time: any) {
    localStorage.setItem("SelectedQosTimePeriod", time);
  }
  public static getQosTimePeriod() {
    return localStorage.getItem("SelectedQosTimePeriod");
  }
  public static removeQosTimePeriod() {
    return localStorage.removeItem("SelectedQosTimePeriod");
  }
  

  public time_format(time, zone) {
    if (zone == 'UTC') {
      //24 hrs
      var time_utc = this.datepipe.transform(time, 'yyyy-MM-dd HH:mm:ss', 'UTC');
      return time_utc;
    } else {
      var time_1 = new Date(time).toString();
      //24 hrs
      var time_local = this.datepipe.transform(time_1, 'yyyy-MM-dd HH:mm:ss');
      return time_local;
    }
  }

}
