import { Component, Input, OnInit, AfterViewInit } from "@angular/core";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { NbThemeService } from "@nebular/theme";

@Component({
  selector: "app-max-screen-popup",
  templateUrl: "./maxScreenPopUp.component.html",
  styleUrls: ["./maxScreenPopUp.component.scss"],
})
export class MaxScreenPopUpComponent implements OnInit, AfterViewInit {

    @Input() options: any;
    @Input() mergeOptions: any;
    @Input() themeOptions: any;
    @Input() header: string;

    urlOptions: any
    isDark = false;
    loadingOpts = {
      text: 'loading',
      textColor: '#000',
      maskColor: 'rgba(255, 255, 255, 0.8)',
      zlevel: 0
    };
    sub: any;
    themeSub: any;
    themeOptionsSub: any;
    instance: any;
    chartMergeOptions: any;

    constructor(private activeModal: NgbActiveModal, private themeService: NbThemeService) { }
  
    ngOnInit(): void {
      this.mergeChartInit()
    }
  
    ngAfterViewInit(): void {
      this.themeSub = this.themeService.getJsTheme().subscribe(config => {
        const echartColors: any = config.variables.echarts;
  
        if (config.name == "dark") {
          this.loadingOpts.textColor = '#fff';
          this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';
          this.isDark = true;
        } else {
          this.loadingOpts.textColor = '#000';
          this.loadingOpts.maskColor = 'rgba(255, 255, 255, 0.8)';
          this.isDark = false;
        }

        if(typeof this.instance != "undefined") {
          this.instance.setOption(this.themeOptions);
        }else {
          setTimeout(() => { this.instance.setOption(this.themeOptions); }, 10);
        }
      });
    }

    mergeChartInit(){
      if(this.instance) {
        this.instance.setOption(this.options, true);
        this.instance.setOption(this.themeOptions);
      }
      this.chartMergeOptions = this.mergeOptions;
    }

    onChartInit(ec: any) {
      this.instance = ec;
    }

    cancel() {
      this.activeModal.close(false);
    }
}
