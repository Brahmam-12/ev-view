import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeModule } from '../../@theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxEchartsModule } from 'ngx-echarts';
import { NgSelectModule } from '@ng-select/ng-select';
import { Ng2SmartTableModule } from 'ng2-smart-table';
import { FormsModule } from '@angular/forms';
import {RouterModule} from'@angular/router';
import { NbCardModule, NbSpinnerModule, NbProgressBarModule, NbAlertModule, NbSelectModule, NbButtonModule, NbDatepickerModule,NbTimepickerModule, NbInputModule, NbIconModule, NbTooltipModule } from '@nebular/theme';
import { DetailsPagesRoutingModule } from './details-pages-routing.module';
import { TopHostComponent } from './top-host/top-host.component';
import { DetailsPagesComponent } from './details-pages.component';
import { TopHostDetailsComponent } from './top-host-details/top-host-details.component';
import { TopUsersComponent } from './top-users/top-users.component';
import { TopUsersDetailsComponent } from './top-users-details/top-users-details.component';
import { TopApplicationsComponent } from './top-applications/top-applications.component';
import { TopApplicationsDetailsComponent } from './top-applications-details/top-applications-details.component';
import { TopPatternsComponent } from './top-patterns/top-patterns.component';
import { TopPatternsDetailsComponent } from './top-patterns-details/top-patterns-details.component';
import { TopProtocolsComponent } from './top-protocols/top-protocols.component';
import { TopProtocolsDetailsComponent } from './top-protocols-details/top-protocols-details.component';
import { TopConversationsComponent } from './top-conversations/top-conversations.component';
import { LinkViewComponent } from './link/link-view.component';
import { ApplicationSessionDetailsComponent } from './application-session-details/application-session-details.component';
import { HostSessionDetailsComponent } from './host-session-details/host-session-details.component';
import { PatternSessionDetailsComponent } from './pattern-session-details/pattern-session-details.component';
import { UserSessionDetailsComponent } from './user-session-details/user-session-details.component';
import { ProtocolSessionDetailsComponent } from './protocol-session-details/protocol-session-details.component';
import { ConversationSessionDetailsComponent } from './conversation-session-details/conversation-session-details.component';
import { BandwidthSpeedReportComponent } from './bandwidth-speed-report/bandwidth-speed-report.component';

const COMPONENTS = [
  TopHostComponent,
  DetailsPagesComponent
];

const MODULES = [
  CommonModule,
  ThemeModule,
  NgbModule,
  NgSelectModule,
  NgxEchartsModule.forRoot({
    echarts: () => import('echarts')
  }),
  Ng2SmartTableModule,
  NbCardModule,
  NbSpinnerModule,
  NbProgressBarModule,
  NbAlertModule,
  NbSelectModule,
  NbButtonModule,
  NbDatepickerModule,
  NbTimepickerModule.forRoot(),
  RouterModule,
  NbInputModule,
  NbIconModule,
  NbTooltipModule,
  DetailsPagesRoutingModule,
  FormsModule,
  
];


@NgModule({
  imports: [...MODULES],
  declarations: [...COMPONENTS, TopHostDetailsComponent, TopUsersComponent, TopUsersDetailsComponent, TopApplicationsComponent, TopApplicationsDetailsComponent, TopPatternsComponent, TopPatternsDetailsComponent, TopProtocolsComponent, TopProtocolsDetailsComponent, TopConversationsComponent, LinkViewComponent, ApplicationSessionDetailsComponent, HostSessionDetailsComponent, PatternSessionDetailsComponent, UserSessionDetailsComponent, ProtocolSessionDetailsComponent, ConversationSessionDetailsComponent, BandwidthSpeedReportComponent]
})
export class DetailsPagesModule { }
