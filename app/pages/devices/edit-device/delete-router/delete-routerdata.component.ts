import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NbToastrService, NbThemeService } from '@nebular/theme';
import { router_info } from '../../router_Info';
import { DevicesService } from '../../devices.service';


@Component({
    selector: 'delete-routers',
    templateUrl: './delete-routerdata.component.html',
    styleUrls: ['./delete-routerdata.component.scss'],
})
export class DeleteRouterdataComponent implements OnInit, OnDestroy {
    @Input() public EditrouterInfo: router_info;
    okCodes = [200, 201, 202];
    isDark = false;
    themeSub: any;
    submitClicked = false;
    loading = false;
    confirmDelete = "";
    device_id:any

    constructor(private themeService: NbThemeService, private customerService: DevicesService, private toastrService: NbToastrService, private activeModal: NgbActiveModal,) { }

    ngOnInit() {
        this.themeSub = this.themeService.getJsTheme().subscribe(config => {
            if (config.name == "dark") {
                this.isDark = true;
            } else {
                this.isDark = false;
            }
        });
        this.device_id =this.EditrouterInfo.device_id  

    }

    submit() {
        this.submitClicked = true;
        if (this.confirmDelete == "CONFIRM") {
            this.loading = true;
            this.customerService.deleteRouter(this.EditrouterInfo.router_ip, this.device_id).subscribe(resp => {
                if (resp.status == 200 || resp.status == 201) {
                    this.toastrService.success("", "Router successfully deleted!", { icon: "trash-2-outline", destroyByClick: true, duration: 5000, limit: 3 });
                    this.loading = false;
                    this.activeModal.close(this.EditrouterInfo);
                }
            }, err => {
                console.log(err.error.message)
                this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: "trash-2-outline", destroyByClick: true, duration: 5000, limit: 3 });
                this.loading = false;
                this.activeModal.close(false);
            });

        } else {
            this.toastrService.warning('You must type "CONFIRM" into the input box to confirm deletion!', "Confirm Text Not Matching", { icon: "person-delete-outline", destroyByClick: true, duration: 5000, limit: 3 });
        }

    }



    cancel() {
        this.activeModal.close(false);
    }

    ngOnDestroy() {
        if (this.themeSub != undefined)
            this.themeSub.unsubscribe();
    }
}