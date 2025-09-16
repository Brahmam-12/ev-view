import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import{LocalS} from '../../../../auth/utils/Locstorage'
@Component({
  selector: 'threats-popup',
  templateUrl: './threats-popup.component.html',
  styleUrls: ['./threats-popup.component.scss']
})
export class threatsPopupComponent {
    @Input() url!: string;
    isDark: boolean;

    constructor(public activeModal: NgbActiveModal) {}
  

    ngOnInit() {
        this.isDark = LocalS.getCurrentTheme() == 'dark' ? true : false;
      }
    close() {
      this.activeModal.close();
    }
}