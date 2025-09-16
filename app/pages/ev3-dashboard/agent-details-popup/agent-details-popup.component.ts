import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NbThemeService, NbToastrService, NbToastRef } from '@nebular/theme';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';


import { LicenseInfoService } from '../ev3-dashboard.service';

@Component({
  selector: 'add-customer',
  templateUrl: './agent-details-popup.component.html',
  styleUrls: ['./agent-details-popup.component.scss']
})
export class AgentDetailsPopupComponent implements OnInit, OnDestroy {

  loading = false;
  themeSub: any;
  isDark: boolean;
  submitClicked = false;
  @Input() public agentData: any;
  checkedItems: { label: string, value: string }[] = []

  constructor(private activeModal: NgbActiveModal, private toastrService: NbToastrService, private licenseService: LicenseInfoService, private themeService: NbThemeService) { }

  ngOnInit() {
    console.log(this.agentData, 'dataa')
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });
  }

  toggleChecked(label: string, value: string) {
    const index = this.checkedItems.findIndex(item => item.label === label);
    if (index > -1) {
      this.checkedItems.splice(index, 1);
    } else {
      this.checkedItems.push({ label, value });
    }
  }


  submit() {
    if (this.checkedItems.length > 0) {
      const emailSubject = 'Agent alert status';
      let emailsSent = 0;
      let totalEmails = 0;
      let smsSent = 0;
      let totalSMS = 0;
      let sendingContent ="Sending"

      if(this.checkedItems.some(data=>data.label === "Admin Email" || data.label === "Agent Email")){
        sendingContent += ' Email';
      }
      if (this.checkedItems.some(data => data.label === 'Admin Phone' || data.label === 'Agent Phone')) {
        sendingContent += sendingContent.includes('Email') ? ' and SMS...' : ' SMS...';
      }
      const toastRef: NbToastRef = this.toastrService.show(sendingContent,  'Sending Status', {
        duration: 0,
        status: 'info',
        destroyByClick: false
      });

      for (const data of this.checkedItems) {
        if (data.label === 'Admin Email' || data.label === 'Agent Email') {
          totalEmails++;
          const recipientEmail = data.value;
          const emailBody = this.composeEmailBody();

          this.licenseService.sendAgentEmail(recipientEmail, emailSubject, emailBody, this.agentData.siem_agent_customer_id,this.agentData.siem_agent_device_id, 'Incident response sent from security monitoring dashboard', 'siem-alerts').subscribe((result: any) => {
            if (result.message === 'Email sent successfully') {
              emailsSent++;
              if (emailsSent === totalEmails) {
                toastRef.close();
                this.toastrService.success("Email Sent Successfully", 'Report Sent', { icon: 'checkmark-outline', destroyByClick: true, duration: 5000, limit: 3 });
                this.activeModal.close(false);
              }
            }
          },
            (error: any) => {
              console.error("Error sending email:", error);
              toastRef.close();
              this.toastrService.danger("Failed to Send Reports", 'Email Error', { icon: 'close-outline', destroyByClick: true, duration: 5000, limit: 3 });
            }
          );
        }
        if (data.label === 'Admin Phone' || data.label === 'Agent Phone') {
          totalSMS++;
          const recipientPhone = data.value;

          const smsBody = `Agent Alert Level Status!
Agent: ${this.agentData.siem_agent_name}
IP: ${this.agentData.siem_agent_ip}
Fatpipe ID: ${this.agentData.siem_agent_device_id}
Severity: ${this.agentData.alert_level}
Description: ${this.agentData.alert_description}`

          this.licenseService.sendAgentSMS(recipientPhone, smsBody, this.agentData.siem_agent_customer_id, this.agentData.siem_agent_device_id, 'Incident response sent from security monitoring dashboard', 'siem-alerts').subscribe(
            (result: any) => {
              if (result.message === 'SMS sent successfully') {
                smsSent++;
                if (smsSent === totalSMS) {
                  toastRef.close();
                  this.toastrService.success("SMS Sent Successfully", 'Report Sent', { icon: 'checkmark-outline', destroyByClick: true, duration: 5000, limit: 3 });
                  this.activeModal.close(false);
                }
              }
            },
            (error: any) => {
              // Handle error if the subscription fails
              console.error("Error sending SMS:", error);
              toastRef.close();
              this.toastrService.danger("Failed to Send SMS", 'SMS Error', { icon: 'close-outline', destroyByClick: true, duration: 5000, limit: 3 });
            }
          );
        }
      }
    }
    else{
      this.toastrService.info("Please select at least one contact information (email or phone) before sending.", 'No Contact Selected', { icon: 'info-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  composeEmailBody() {
    let emailBody = '';
    emailBody += `<p><span style="font-size: 22px; font-weight: bold;">Agent Alert Level Status!</span><br><strong>Agent: </strong>${this.agentData.siem_agent_name}<br><strong>IP: </strong>${this.agentData.siem_agent_ip}<br> 
                      <strong>Fatpipe ID: </strong>${this.agentData.siem_agent_device_id}<br><strong>Description: </strong>${this.agentData.alert_description}<br><strong>Severity: </strong>${this.agentData.alert_level}
                  </p>`;
    return emailBody;
  }
  cancel() {
    this.activeModal.close(false);
  }

  ngOnDestroy() {
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
