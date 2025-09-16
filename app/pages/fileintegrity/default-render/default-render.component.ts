import { Component, Input, OnInit } from '@angular/core';
import { Cell, DefaultEditor, Editor } from 'ng2-smart-table';


@Component({
  selector: 'app-truncate',
  template: `
    <span class="truncated-text" [title]="value" *ngIf="value != null">
      {{ value | slice:0:maxLength }}<span *ngIf="value.length > maxLength">...</span>
    </span>`,
  styleUrls: ['./default-render.component.scss']
})
export class DescriptionRenderComponent  {
  @Input() value: string;
  maxLength = 20; // Set your desired maximum character length
  shortText: string;

  ngOnInit() {
    if(this.value != null){
      this.shortText = this.value.substring(0, this.maxLength); // Show first 20 characters
    }
  }
}