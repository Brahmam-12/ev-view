import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { AppPatternStats } from './appPatternStats';
import { NbThemeService } from '@nebular/theme';
import { AnalyticsService } from '../analytics.service';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../deviceTimePeriods';

@Component({
  selector: 'application-usage-pattern',
  templateUrl: './application-usage-pattern.component.html',
  styleUrls: ['./application-usage-pattern.component.scss']
})
export class ApplicationUsagePatternComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#37A2DA', '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF'];
  timeIntervals = timePeriods
  selectedItem = this.timeIntervals[1].value;
  echartsInstance: any;

  sub: any;
  themeSub: any;
  patterns = [];
  appPatternData = [];
  highlightedSections = {};
  mergeOption: any;
  themeOption: any;
  loading = false;
  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  baseOptions = {
    color: this.colorPalette,
    tooltip: {
      trigger: 'item',
      formatter: function (params) {
        var result = params[0].axisValueLabel + '</br>';
        params.forEach(function (item) {
          result += item.marker + item.seriesName + ": " + item.value + "MB</br>";
        });
        return result;
      },
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: 1,
      top: 1,
      bottom: 1,
      data: this.patterns,
      selected: this.highlightedSections
    },
    grid: {
      left: '3%',
      right: '3%',
      top: '25',
      bottom: '50',
      containLabel: true,
    },
    toolbox: {
      left: "right",
      top: "bottom",
      itemSize: 12,
      feature: {
        saveAsImage: {
          name: "Top Application Usage by Pattern",
          title: "Save as Image",
          pixelRatio: 2,
        },
      },
    },
    series: [{
      name: 'Applications',
      type: 'pie',
      radius: '60%',
      center: ['40%', '50%'],
      startAngle: 180,
      clockwise: false,
      data: this.appPatternData,
      tooltip: {
        formatter: '{b}: {c}MB ({d}%)'
      },
      labelLine: {
        show: true,
        length: 10,
        length2: 10,
      },
      itemStyle: {
        emphasis: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        },
      },
    }],
  };

  options = this.baseOptions;

  constructor(private analyticsService: AnalyticsService, private themeService: NbThemeService) { }

  ngAfterViewInit() {
    this.getTimePeriod()
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null)
        this.getData(this.selectedItem);
    });

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      const echartColors: any = config.variables.echarts;

      if (config.name == "dark") {
        this.loadingOpts.textColor = '#fff';
        this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';
      } else {
        this.loadingOpts.textColor = '#000';
        this.loadingOpts.maskColor = 'rgba(255, 255, 255, 0.8)';
      }

      this.themeOption = {
        backgroundColor: echartColors.bg,
        legend: {
          textStyle: {
            color: echartColors.textColor,
          },
        },
        series: [{
          itemStyle: {
            emphasis: {
              shadowColor: echartColors.itemHoverShadowColor,
            },
          },
          label: {
            normal: {
              textStyle: {
                color: echartColors.textColor,
              },
            },
          },
          labelLine: {
            normal: {
              lineStyle: {
                color: echartColors.axisLineColor,
              },
            },
          },
        }],
      };

      if (typeof this.echartsInstance != 'undefined') {
        this.echartsInstance.setOption(this.themeOption);
      } else {
        setTimeout(() => { this.echartsInstance.setOption(this.themeOption); }, 1000);
      }
    });
  }

  onChartInit(e: any) {
    this.echartsInstance = e;
  }


  getTimePeriod(){
    this.analyticsService.getTimePeriod().subscribe((data) =>{
      if(data){
       if(data === 'last_month'){
      this.timeIntervals = timePeriods1;
       this.selectedItem = this.timeIntervals[0].value;
       }else if(data =='last_3months'){
        this.timeIntervals = timePeriods2;
        this.selectedItem = this.timeIntervals[0].value;
       }else if(data == 'last_6months'){
        this.timeIntervals = timePeriods3;
        this.selectedItem = this.timeIntervals[0].value;
       }else{
        this.timeIntervals = timePeriods;
        this.selectedItem = this.timeIntervals[0].value;
       }
      }
    })
   }


  getData(interval) {
    this.patterns = [];
    this.appPatternData = [];
    this.highlightedSections = {};
    if (this.echartsInstance) {
      this.echartsInstance.setOption(this.baseOptions, true);
      this.echartsInstance.setOption(this.themeOption);
    }
    this.loading = true;
    this.analyticsService.getAppPatternStats(interval,"","").subscribe((data: AppPatternStats[]) => {
      if (data.length > 0) {
        data.forEach(result => {
          this.patterns.push(result.pattern_name);
          this.appPatternData.push({ name: result.pattern_name, value: (parseFloat(result.total) / 1000000).toFixed(2) });
          this.highlightedSections[result.pattern_name] = true;
        });
        this.mergeOption = { legend: { data: this.patterns, selected: this.highlightedSections }, series: [{ data: this.appPatternData }] };
      } else {
        this.patterns.push("No Data");
        this.appPatternData.push({ name: "No Data", value: 0 });
        this.highlightedSections["No Data"] = true;
        this.mergeOption = { legend: { data: this.patterns, selected: this.highlightedSections }, series: [{ data: this.appPatternData }] };
      }
      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }

}
