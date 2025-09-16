import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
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
import { ApplicationSessionDetailsComponent } from './application-session-details/application-session-details.component';
import { HostSessionDetailsComponent } from './host-session-details/host-session-details.component';
import { PatternSessionDetailsComponent } from './pattern-session-details/pattern-session-details.component';
import { UserSessionDetailsComponent } from './user-session-details/user-session-details.component';
import { ProtocolSessionDetailsComponent } from './protocol-session-details/protocol-session-details.component';
import { ConversationSessionDetailsComponent } from './conversation-session-details/conversation-session-details.component';
import { BandwidthSpeedReportComponent } from './bandwidth-speed-report/bandwidth-speed-report.component';

const routes: Routes = [{
  path: '',
  component: DetailsPagesComponent,
  children: [
    {
      path: 'top-host',
      component: TopHostComponent,
    },
    {
      path: 'top-host-details',
      component: TopHostDetailsComponent,
    },
    {
      path: 'top-users',
      component: TopUsersComponent,
    },
    {
      path: 'top-users-details',
      component: TopUsersDetailsComponent,
    },
    {
      path: 'top-applications',
      component: TopApplicationsComponent,
    },
    {
      path: 'top-applications-details',
      component: TopApplicationsDetailsComponent,
    },
    {
      path: 'top-patterns',
      component: TopPatternsComponent,
    },
    {
      path: 'top-patterns-details',
      component: TopPatternsDetailsComponent,
    },
    {
      path: 'top-protocols',
      component: TopProtocolsComponent,
    },
    {
      path: 'top-protocols-details',
      component: TopProtocolsDetailsComponent,
    },
    {
      path: 'top-conversations',
      component: TopConversationsComponent,
    },
    {
      path: 'application-session-details',
      component: ApplicationSessionDetailsComponent,
    },
    {
      path: 'host-session-details',
      component: HostSessionDetailsComponent,
    },
    {
      path: 'pattern-session-details',
      component: PatternSessionDetailsComponent,
    },
    {
      path: 'user-session-details',
      component: UserSessionDetailsComponent,
    },
    {
      path: 'protocol-session-details',
      component: ProtocolSessionDetailsComponent,
    },
    {
      path: 'conversation-session-details',
      component: ConversationSessionDetailsComponent,
    },
    {
      path: 'bandwidth-speed-report',
      component: BandwidthSpeedReportComponent,
    },
  ],
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DetailsPagesRoutingModule {
}
