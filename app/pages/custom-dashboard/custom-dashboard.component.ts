import { Component, AfterViewInit } from '@angular/core';
import { LocalDataSource } from "ng2-smart-table";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService, NbThemeService } from '@nebular/theme';
import { Role } from "../../auth/models";
import { LocalS } from "../../auth/utils/Locstorage";
import { EditCustomDashboardComponent } from './edit-custom-dashboard/edit-custom-dashboard.component';
import { DashboardData } from './custom-dashboard';
import { CustomDashboardService } from './custom-dashboard.service';


@Component({
  selector: 'custom-dashboard',
  templateUrl: './custom-dashboard.component.html',
  styleUrls: ['./custom-dashboard.component.scss']
})
export class CustomDashboardComponent implements AfterViewInit {

  dashboardConfig = [];
  dashboardData:DashboardData
  source: LocalDataSource;
  loading = false;
  isAdmin = false;
  currentUserName = "";
  isDark = false;
  themeSub: any;

  settings = {
    columns: {
      pages: {
        title: 'Page Name',
        valuePrepareFunction: function (cell) {
          if (cell == 'analytics')
            return 'Analytics';
          if (cell == 'monitoring')
            return 'Monitoring';
           }
      },
      status:{
        title: ' Default/Custom',
          valuePrepareFunction: function (cell) {
          if (cell == false)
            return 'Custom';
          if (cell == true)
            return 'Default';
           }
      },
      custom_value: {
        title: 'Components',
      },

    },
    actions: {
      add:false,
      delete:false,
      position: 'right',
    },
    add: {

      addButtonContent: '<i class="nb-plus"></i>',
    },
    edit: {
      editButtonContent: '<i class="nb-edit"></i>',
    },
    delete: {

      deleteButtonContent: '<i class="nb-trash"></i>',
    },
    pager: {
      perPage: 15,
    },
    mode: 'external',
  };

  constructor(private modalService: NgbModal,  private toastrService: NbToastrService, private dashboardService: CustomDashboardService,private themeService: NbThemeService) {
    this.source = new LocalDataSource();
  }

  ngAfterViewInit() {
    this.isAdmin = this.getRole();
    this.currentUserName = this.getCurrentUser();
    this.getCustomDashboard();

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  getCustomDashboard() {
    this.dashboardConfig = [];
    this.loading = true;
    if (this.isAdmin) {
      this.dashboardService.getDashboardConfig().subscribe((result:any) => {
        this.datatest = result
        result.forEach(config => {
          let data={"pages":config.settings.pages,"custom_value":config.settings.custom_value,"status":config.status,"id":config.id}
          this.dashboardConfig.push(data);
        });
        this.source.load(this.dashboardConfig);
        this.loading = false;
      });
    } else {
      this.dashboardConfig=[{host:"No Data",type:"--"}]
      this.source.load(this.dashboardConfig);
        this.loading = false;
    }

  }


  getRole(): boolean {
    let loginUserRole = LocalS.getRole();
    if (loginUserRole == Role.Admin) {
      return true;
    } else {
      return false;
    }
  }

  getCurrentUser(): string {
    let loginUser: string = LocalS.getUsername();
    return loginUser;
  }
  datatest = [];

  editDashboardSettings(eventData) {
    if (this.isAdmin ) {
      this.dashboardData = eventData;
      const activeModal = this.modalService.open(EditCustomDashboardComponent, { size: 'md', backdrop: 'static' });
      if (this.isAdmin) {
        activeModal.componentInstance.canEditRole = true;
      } else {
        activeModal.componentInstance.canEditRole = false;
      }
      activeModal.componentInstance.data = this.dashboardData;
      activeModal.result.then(res => {
        if (res != false) {
          this.getCustomDashboard();
        }
      });
    } else {
      this.toastrService.warning("You don't have permission to Edit Users", 'Permission Denied', { icon: 'edit-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

}
