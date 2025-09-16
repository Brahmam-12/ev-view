import { Component, Inject, ViewChild, OnInit, OnDestroy } from '@angular/core';
import { NbPopoverDirective, NbMediaBreakpointsService, NbMenuService, NbSidebarService, NbThemeService, NbToastrService } from '@nebular/theme';
import { Router } from '@angular/router';
import { map, takeUntil } from 'rxjs/operators';
import { Subject, interval, Observable } from 'rxjs';
import { LocalS } from '../../../auth/utils/Locstorage';
import { AnalyticsService } from '../../../pages/analytics/analytics.service';
import { UserData } from '../../../pages/users/userData';
import { DeviceInfo } from '../../../pages/devices/deviceInfo';
import { DOCUMENT, formatDate } from '@angular/common';
import { HeaderService } from './header.service';
// import { AllAlertsComponent } from '../../../pages/dashboard/all-alerts/all-alerts.component';
import { LiveMonitoringService } from 'app/pages/live-monitoring/live-monitoring.service';
import { UserWebDetailsService } from 'app/pages/user-web-usage/user-web-details/user-web-details.service';

@Component({
  selector: 'ngx-header',
  styleUrls: ['./header.component.scss'],
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit, OnDestroy {
  @ViewChild(NbPopoverDirective) popover: NbPopoverDirective;
  // componentList = AllAlertsComponent;

  private destroy$: Subject<void> = new Subject<void>();
  devices: Observable<DeviceInfo[]>;
  times = [{ value: 'local', name: 'Local Time' }, { value: 'UTC', name: 'UTC Time' }];
  version: string;
  selectedDevice = null;
  iconPath: string = 'assets/images/help_white.png';
  selectedDeviceName = null
  value = '';
  currentTime =this.times[0].value;
  currentTheme = 'dark';
  themes = [{ value: 'default', name: 'Light' }, { value: 'dark', name: 'Dark' }];
  typeOfAlert = [{ value: 'email', name: 'Email' }, { value: 'sms', name: 'SMS' }, {value: 'both', name: 'Both'}];
  selectedAlert = null;
  user: any;
  userPictureOnly = true;
  userMenu = [{ title: 'Log Out' }];

  loading = false;
  currentAllDevices = [];
  currentAllUsers = [];
  currentUser = null;
  currentUserName = null;
  isBlocked = false;
  blockedState: any;

  tableAlerts = [];
  isShow = true;
  elem: any;



  constructor(private liveMonitorService: LiveMonitoringService, private sidebarService: NbSidebarService, private headerService:HeaderService, private menuService: NbMenuService, private themeService: NbThemeService,
    @Inject(DOCUMENT) private document: any, private breakpointService: NbMediaBreakpointsService, public router: Router,private userdetailsservice: UserWebDetailsService,
    private analyticsService: AnalyticsService,private toastrService: NbToastrService) { }

  ngOnInit() {
    this.elem = document.documentElement;
    //this.devices = this.analyticsService.getAllDevices();

    this.analyticsService.getAllDevices().subscribe((data: DeviceInfo[]) => {
      this.loading = true;
      data.forEach(result => {
        this.currentAllDevices = [...this.currentAllDevices, { device_name: result.device_name, device_id: result.device_id }];
      });

      if (LocalS.getInstanceID() == "undefined" || LocalS.getInstanceID() == null || LocalS.getInstanceID() == "") {
        this.selectedDevice = this.currentAllDevices[0].device_id;
        this.selectedDeviceName = this.currentAllDevices[0].device_name;
        this.analyticsService.currentDevice.next(this.selectedDevice);
        this.analyticsService.currentDeviceName.next(this.selectedDeviceName);
        LocalS.saveInstanceID(this.selectedDevice);
        LocalS.saveInstanceName(this.selectedDeviceName);
      } else {
        this.selectedDevice = LocalS.getInstanceID();
        this.analyticsService.currentDevice.next(this.selectedDevice);
        this.analyticsService.currentDeviceName.next(this.selectedDeviceName);
      }

      this.loading = false;
    });

    this.analyticsService.currentDevice.subscribe((data) => {
      if(data != null && data != undefined){
        this.selectedDevice = data;
        this.liveMonitorService.getUsersByDevice(data).subscribe((data: any) => {
          this.currentAllUsers = data.map(result => ({
            user_name: result.username,
            user_ip: result.src_ip,
            label_name: result.username + ' (' + result.src_ip + ')'
          }));
          
          if (this.currentAllUsers.length > 0) {
            this.currentUser = this.currentAllUsers[0].user_ip;
            this.currentUserName = this.currentAllUsers[0].user_name;
          } else {
            this.currentUser = null;
            this.currentUserName = null;
          }
          
          this.analyticsService.currentUser.next({ userIp: this.currentUser, userName: this.currentUserName });
        });
      }

    });

    this.analyticsService.currentUser.subscribe(({ userIp, userName }) => {
      if(userIp != null && userIp != undefined){
        this.currentUser = userIp;
        this.currentUserName = userName;
        this.getBlockedState();
      }
    });

    if (LocalS.getCurrentTheme() == null || LocalS.getCurrentTheme() == "") {
      this.currentTheme = this.themeService.currentTheme;
      LocalS.saveCurrentTheme(this.currentTheme);
    } else {
      this.currentTheme = LocalS.getCurrentTheme();
      this.themeService.changeTheme(this.currentTheme);
    }

    if (LocalS.getCurrentTime() == null || LocalS.getCurrentTime() == "") {
      //this.currentTime = this.themeService.currentTime;
      LocalS.saveCurrentTime(this.currentTime);
    } else {
      this.currentTime = LocalS.getCurrentTime();
    // LocalS.changeTime(this.currentTheme);
    }

   
    // Set the current user from local storage
    let currentUser = LocalS.getUsername();
    if (currentUser != null) {
      let input: UserData = new UserData();
    
      let namePart = currentUser.split('@')[0];  
    
      input.username = namePart.charAt(0).toUpperCase() + namePart.slice(1).toLowerCase();
    
      this.user = input;
    }

    const { xl } = this.breakpointService.getBreakpointsMap();
    this.themeService.onMediaQueryChange().pipe(map(([, currentBreakpoint]) => currentBreakpoint.width < xl),
      takeUntil(this.destroy$)).subscribe((isLessThanXl: boolean) => this.userPictureOnly = isLessThanXl);

    this.themeService.onThemeChange().pipe(map(({ name }) => name), takeUntil(this.destroy$)).subscribe(
      themeName => this.currentTheme = themeName);

    this.menuService.onItemClick().subscribe((event) => {
      this.value = event.item.title;
      this.onItemSelection(event.item.title);
    });
    this.getData()
  }

  getBlockedState(){
    this.userdetailsservice.getBlockedState(this.selectedDevice, this.currentUser).subscribe((data) => {
      console.log(data);
      if(data.length> 0){
        this.blockedState = data[0].user_state;
      }else{
        this.blockedState = false;
      } 
    });
  }

  setBlockState() {
    if(this.currentUser != null && this.currentUser != undefined){
      if (!this.blockedState) {
        // Call the service to set the block/unblock state
        this.userdetailsservice.setBlockedState(this.selectedDevice, this.currentUser, this.blockedState, this.currentUserName).subscribe(
          (data) => {
            this.blockedState = !this.blockedState;
            const message = 'IP Blocked Successfully!';
            const status = 'success'; // Success for block, info for unblock
  
            this.toastrService.show(message, 'IP Blocked!', {
              status: status,
              icon: this.blockedState ? 'person-delete-outline' : 'person-add-outline',
              // position: 'top-right',
              duration: 3000,
            });
          },
          (err) => {
            console.log(err);
            this.toastrService.danger('Failed to change block state!', 'Error', {
              //position: 'top-right',
              duration: 3000,
            });
          }
        );
      } else {
        this.analyticsService.unblockUser(this.currentUser).subscribe(
          (data) => {
            this.blockedState = !this.blockedState;
  
            const message = 'IP Unblocked Successfully!';
            const status = 'info'; // Success for block, info for unblock
  
            this.toastrService.show(message, 'IP Unblocked!', {
              status: status,
              icon: this.blockedState ? 'person-delete-outline' : 'person-add-outline',
              // position: 'top-right',
              duration: 3000,
            });
          },
          (err) => {
            console.log(err);
            this.toastrService.danger('Failed to change block state!', 'Error', {
              //position: 'top-right',
              duration: 3000,
            });
          }
        );
      }
    }else{
      this.toastrService.show('Please select a user before proceeding.', 'Warning', {
        status: 'warning',  // Status should be a string
        duration: 3000,
      });
    }
  }

  sendFunction(){
    if(this.selectedAlert != null && this.selectedAlert != undefined){
      this.analyticsService.alertType.next(this.selectedAlert);
    }else{
      this.toastrService.show('Please select an alert type before proceeding.', 'Warning', {
        status: 'warning',  // Status should be a string
        duration: 3000,
      });
    }
  }

  getData(): void {
    this.headerService.version().subscribe((data: any) => {
     // console.log(data, 'data');
      this.version = data.version;
     // console.log(typeof this.version, 'version');
    });
  }
  openFullscreen() {
    this.isShow = false;
    this.toggleSidebar();
    if (this.elem.requestFullscreen) {
      this.elem.requestFullscreen();
    } else if (this.elem.mozRequestFullScreen) {
      /* Firefox */
      this.elem.mozRequestFullScreen();
    } else if (this.elem.webkitRequestFullscreen) {
      /* Chrome, Safari and Opera */
      this.elem.webkitRequestFullscreen();
    } else if (this.elem.msRequestFullscreen) {
      /* IE/Edge */
      this.elem.msRequestFullscreen();
    }
  }

  /* Close fullscreen */
  closeFullscreen() {
    this.isShow = true;
    this.toggleSidebar();
    if (this.document.exitFullscreen) {
      this.document.exitFullscreen();
    } else if (this.document.mozCancelFullScreen) {
      /* Firefox */
      this.document.mozCancelFullScreen();
    } else if (this.document.webkitExitFullscreen) {
      /* Chrome, Safari and Opera */
      this.document.webkitExitFullscreen();
    } else if (this.document.msExitFullscreen) {
      /* IE/Edge */
      this.document.msExitFullscreen();
    }
  }

   //pdf
   pageMap: { [key: string]: number } = {
    '/pages/single-page': 6,
    '/pages/monitoring': 7,
    '/pages/analytics': 11,
    '/pages/report':19,
    '/pages/map':24,
    '/pages/global-alerts':25,
    '/pages/login-stats':27,
    '/pages/statistics/interface':28,
    '/pages/statistics/ipsec-tunnel':35,
    '/pages/statistics/tunnel':36,
    '/pages/statistics/mpsec-qos':38,
    '/pages/statistics/ospf':40,
    '/pages/statistics/qos':42,
    '/pages/statistics/system':47,
    '/pages/statistics/wan-data-rate':48,
    '/pages/webfilter/dashboard':49,
    '/pages/webfilter/categories':53,
    '/pages/webfilter/users':56,
    '/pages/ddos/ddos-ip-hits':59,
    '/pages/ddos/map':60,
    '/pages/statistics/application':61,
    '/pages/statistics/bgp':74,
    '/pages/statistics/threat-stats':75,
    '/pages/ssl-vpn-stats':76,
    '/pages/sms-config':80,
    '/pages/email':81,
    '/pages/alerts':81,
    '/pages/devices':81,
    '/pages/reports-config':81,
    '/pages/users':83,
    '/pages/custom-dashboard':84,
    '/pages/certificate-file':85,
    '/pages/ev3-dashboard':86,
    '/pages/siem-stats-pages/Dashboard':89,
    '/pages/agent-details':93,
    '/pages/siem-stats-pages/Compliance':94,
    '/pages/user-web-usage':97,
    '/pages/fileintegrity':99,
    '/pages/Compliance-Config':101,
    '/pages/siem-agent-alerts-config':102,
    '/pages/agent-based-alert-config':102,
   // '/pages/users':102,
    '/pages/ips':105,
    '/pages/ids':106,
    '/pages/scan-reports':111,
    '/pages/statistics/dns-filter':112,
    '/pages/blocked-data':114,
    '/pages/user-config':118,
    '/pages/help/about': 120,
  };

 bookmarkMap: { [key: string]: string } = {
  '/pages/single-page': 'Home',
  '/pages/monitoring': 'Monitoring',
  '/pages/user-web-usage': 'User%20%E2%80%93%20Web%20Usage',
  '/pages/ev3-dashboard': 'Security%20Monitoring',
  '/pages/siem-stats-pages/Dashboard': 'Security%20Dashboard',
  '/pages/fileintegrity': 'Event%20Monitoring',
  '/pages/alerts': 'Alerts',
  '/pages/analytics': 'Network%20Analytics',
  '/pages/threat-overview-dashboard': 'Cyber%20Threats',
  '/pages/threat-stats': 'Threat%20Stats',
  '/pages/blocked-data': 'Blocked%20Users',
  '/pages/siem-threat-overview-dashboard': 'SIEM%20Alerts',
  '/pages/alert-reports': 'Alert%20Notification',
  '/pages/instance-report': 'Instance%20Report',
  '/pages/license-info': 'License%20Info',
  '/pages/authlog': 'Authlog',
  '/pages/security-analysis': 'Security%20Analysis',
  '/pages/login-stats': 'Login%20Status',
  '/pages/siem-stats-pages/Compliance': 'Compliance',
  '/pages/ssl-vpn-stats': 'SSL%20VPN%20Stats',
  '/pages/dns-filter': 'DNS%20Filtering',
  '/pages/ids': 'IDS',
  '/pages/alert-history': 'Alert%20History',
  '/pages/reports': 'Charts',
  '/pages/noc-page': 'NOC',
  '/pages/device-status-dashboard': 'Device%20Info',
  '/pages/device-status': 'Device%20Status',
  '/pages/line-failover': 'Line%20Failover',
  '/pages/Compliance-Config': 'SIEM%20Configuration',
  '/pages/Compliance-Alert': 'Compliance%20Alerts',
  '/pages/response-time-config': 'Response%20Time',
  '/pages/risk-assessment-report': 'Risk-Based%20Alerting',
  '/pages/siem-user-config': 'SIEM%20User',
  '/pages/user-block-config': 'User%20Block',
  '/pages/user-config': 'User%20Details',
  '/pages/siem-agent-alerts-config': 'Group%20SIEM%20Alerts',
  '/pages/agent-based-alert-config': 'Agent%20SIEM%20Alerts',
  '/pages/customers': 'Customers',
  '/pages/users': 'Admin%20Users',
  '/pages/agent-details': 'User%20Info',
  '/pages/info-email': 'Info%20Email',
  '/pages/accounting-email': 'Accounting%20Email',
  '/pages/notebook': 'Notebook',
  '/pages/help/about': 'About',
};


async openPdfManual(): Promise<void> {
  const path: string = this.router.url;
  let page: number = 1;
let bookmark
  for (const route in this.pageMap) {
    if (path.includes(route)) {
      page = this.pageMap[route] || 1;
      bookmark = this.bookmarkMap[route] || 'Home';
      break;
    }
  }

  const pdfFile: string = '/assets/EV3_Manual.pdf';

  try {
    const response: Response = await fetch(pdfFile);
    if (!response.ok) {
      throw new Error(`Failed to fetch PDF: ${response.status} ${response.statusText}`);
    }

    const blob: Blob = await response.blob();
    const blobUrl: string = URL.createObjectURL(blob);
    console.log(this.isFirefox, 'isFirefox');
    const pdfUrl: string = this.isFirefox
    ? `${blobUrl}#page=${page}`
    : `${blobUrl}#nameddest=${bookmark}`;
   // const pdfUrl: string = `${blobUrl}#nameddest=${bookmark}`;

    console.log('Opening PDF (ignoring extensions):', pdfUrl);

    const newWindow: Window | null = window.open(pdfUrl, '_blank', 'noopener');
    if (!newWindow) {
      console.error('Failed to open new tab. Popup blocked?');
     // alert('Please allow popups to view the PDF.');
    }

    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
  } catch (error) {
    console.error('Error opening PDF:', error);
    //alert('Failed to load PDF. Check console for details.');
  }
}

isFirefox(): boolean {
  const userAgent = navigator.userAgent.toLowerCase();
  const isUserAgentFirefox = userAgent.includes('firefox');
  const hasInstallTrigger = typeof (window as any).InstallTrigger !== 'undefined';

  console.log('User Agent:', userAgent);
  console.log('isUserAgentFirefox:', isUserAgentFirefox);
  console.log('hasInstallTrigger:', hasInstallTrigger);

  return isUserAgentFirefox && hasInstallTrigger;
}



  updateDisplayedData(data) {
    this.analyticsService.currentDevice.next(data);
    LocalS.saveInstanceID(data);
    for (var i=0; i<this.currentAllDevices.length ; i++) {
      if( data == this.currentAllDevices[i].device_id) { 
       this.selectedDeviceName = this.currentAllDevices [i].device_name 
     } 
   }
       LocalS.saveInstanceName(this.selectedDeviceName);
       this.analyticsService.currentDeviceName.next(this.selectedDeviceName);
  }

  updateDisplayedDataUser(data) {
    if(data != 'null' && data != 'undefined' && data != null && data != undefined){
      this.currentUser = data;
      const foundUser = this.currentAllUsers.find(x => x.user_ip === data);
      this.analyticsService.currentUser.next({ userIp: data, userName: foundUser ? foundUser.user_name : null });
    }else{
      this.currentUser = null;
      this.analyticsService.currentUser.next({ userIp: null, userName: null });
    }
  
  }

  updateTimeData(data) {
    this.currentTime=data;
    this.analyticsService.currentTime.next(data);
    LocalS.saveInstanceID(data);
    // for (var i=0; i<this.currentAllDevices.length ; i++) {
    //   if( data == this.currentAllDevices[i].device_id) {
    //    this.selectedDeviceName = this.currentAllDevices [i].device_name
    //  }
   }
      //  LocalS.saveInstanceName(this.selectedDeviceName);
      //  this.analyticsService.currentDeviceName.next(this.selectedDeviceName);



  changeTheme(themeName: string) {
    LocalS.saveCurrentTheme(themeName);
    this.themeService.changeTheme(themeName);
  }

  changeTime(time: string) {
    this.analyticsService.currentTime.next(time);
    LocalS.saveCurrentTime(time);
    //this.themeService.changeTheme(themeName);
  }

  onItemSelection(title) {
    if (title == "Log Out") {
      this.logout();
    // } else if (title == "Profile") {
    //   this.router.navigate(["/pages/users"]);
    }
  }

  toggleSidebar(): boolean {
    this.sidebarService.toggle(true, 'menu-sidebar');
    return false;
  }

  navigateHome() {
    this.menuService.navigateHome();
    return false;
  }

  logout() {
    LocalS.removeInstanceID();
    LocalS.removeUser();
    this.router.navigate(["/auth/login"]);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
