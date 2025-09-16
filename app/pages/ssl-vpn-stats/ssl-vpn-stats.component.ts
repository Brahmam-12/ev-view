import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { NbThemeService } from '@nebular/theme';
import { LocalDataSource } from 'ng2-smart-table';
import { timePeriods, timePeriods1, timePeriods2, timePeriods3 } from '../analytics/deviceTimePeriods';
import { AnalyticsService } from '../analytics/analytics.service';
import { DatePipe } from '@angular/common';
import { LocalS } from 'app/auth/utils/Locstorage';
import { SslVpnStatsData } from './ssl-vpn-stats';
import { NbToastrService } from '@nebular/theme';
//import { CustomerName } from '../details-pages/customerData';
import { formatDate } from '@angular/common';
import { CustomerName } from '../details-pages/customerData';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import * as echarts from 'echarts';
import * as pdfMake from "pdfmake/build/pdfmake";
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import * as pdfFonts from "pdfmake/build/vfs_fonts";
const htmlToPdfmake = require("html-to-pdfmake");
import { DrilldownPopupComponent } from './drilldown-popup/drilldown-popup.component';
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
@Component({
  selector: 'ssl-vpn-stats',
  templateUrl: './ssl-vpn-stats.component.html',
  styleUrls: ['./ssl-vpn-stats.component.scss'],
  providers: [LocalS]
})
export class SslVpnStatsComponent implements AfterViewInit, OnDestroy {
  colorPalette = ['#37A2DA'];
  chartData: any = { times: [], totalSeconds: [], timeExpired: [], totalBytes: [] };
  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[0].value;
  selectedItem2 = this.timeIntervals[0].value;
  selectedItem3 = this.timeIntervals[0].value;
  timeFormat: any
  customerName: any
  deviceName: any;
  sub: any;
  bandwidthData = [];
  UserHoursData = [];
  theme: any;
  time: any;
  themeSub: any;
  selectedDevice = ""
  ssl_start_time = '';
  originalChartOptions: any
  ssl_end_time = '';
  user_start_time = '';
  user_end_time = '';
  bandwidth_start_time = '';
  bandwidth_end_time = '';
  tableData = [];

  source: LocalDataSource;
  settings = {
    columns: {
      profile_name: {
        title: 'Profile Name',
      },
      real_ip: {
        title: 'Real IP',
      },
      virtual_ip: {
        title: 'Virtual IP',
      },
      bytes_in: {
        title: 'Bytes In',
      },
      bytes_out: {
        title: 'Bytes OUT',
      },
      time_created: {
        title: 'Time Created',
      },
      time_expired: {
        title: 'Time Expired',
      },
      login_time: {
        title: 'Login Time',
      },
      duration: {
        title: 'Total Hours',
      },
    },
    actions: {
      add: false,
      edit: false,
      delete: false,
    },
    pager: {
      perPage: 25,
    },
    noDataMessage: ""
  };

  isDark = false;
  loading5 = false;

  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };

  // Assuming your data is in the following format:

  // Prepare data for the chart



  constructor(private analyticsService: AnalyticsService, private modalService: NgbModal, private local: LocalS, private themeService: NbThemeService, public datepipe: DatePipe, private toastrService: NbToastrService) {
    this.source = new LocalDataSource();
  }

  // Set the chart options
  chart: any;
  chart1: any;

  ngAfterViewInit() {
    const chartDom = document.getElementById('UserOverallUsageStats');
    if (chartDom) {
      this.chart = echarts.init(chartDom);  // Initialize chart instance
    } else {
      console.error('Chart container not found');
    }
    const chartDom1 = document.getElementById('UserTimeUsageStats');
    if (chartDom1) {
      this.chart1 = echarts.init(chartDom1);  // Initialize chart instance
    } else {
      console.error('Chart container not found');
    }
    this.getTimePeriod()
    this.timeFormat = LocalS.getCurrentTime();
    this.time = this.analyticsService.currentTime.subscribe((value: string) => {
      if (value != null) {
        this.reloadCurrentPage()
      }
    })
    this.sub = this.analyticsService.currentDevice.subscribe((value: string) => {
      if (value != null) {
        this.selectedDevice = value;
        this.getTable(this.selectedItem);
         this.getBandwidthData(this.selectedItem2)
         this.getUserHours(this.selectedItem3)
        this.getCustomerName();
      }
    });

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.loadingOpts.textColor = '#fff';
        this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';
        this.isDark = true;
        if(this.selectedDevice){
          this.getBandwidthData(this.selectedItem2)
          this.getUserHours(this.selectedItem3)
        }
      } else {
        this.loadingOpts.textColor = '#000';
        this.loadingOpts.maskColor = 'rgba(255, 255, 255, 0.8)';
        this.isDark = false;
        if(this.selectedDevice){
          this.getBandwidthData(this.selectedItem2)
          this.getUserHours(this.selectedItem3)
        }
      }
    });


  }



  reloadCurrentPage() {
    window.location.reload()
  }

  getTimePeriod() {
    this.analyticsService.getTimePeriod().subscribe((data) => {
      if (data) {
        if (data === 'last_month') {
          this.timeIntervals = timePeriods1;
          this.selectedItem = this.timeIntervals[0].value;
        } else if (data == 'last_3months') {
          this.timeIntervals = timePeriods2;
          this.selectedItem = this.timeIntervals[0].value;
        } else if (data == 'last_6months') {
          this.timeIntervals = timePeriods3;
          this.selectedItem = this.timeIntervals[0].value;
        } else {
          this.timeIntervals = timePeriods;
          this.selectedItem = this.timeIntervals[0].value;
        }
      }
    })
  }

  convertBytes(num: number): string {
    if (num < 1024) {
      return num + " B";
    } else if (num >= 1024 && num < 1024 * 1024) {
      return (num / 1024).toFixed(2) + " KB";
    } else if (num >= 1024 * 1024 && num < 1024 * 1024 * 1024) {
      return (num / (1024 * 1024)).toFixed(2) + " MB";
    } else {
      return (num / (1024 * 1024 * 1024)).toFixed(2) + " GB";
    }
  }


  getTheme() {
    this.theme = LocalS.getCurrentTheme();
    return this.theme;
  }

  updateSelectedTime(interval) {
    this.selectedItem = interval;
    if (this.selectedItem != "custom") {
      this.getTable(this.selectedItem);
    } else {

    }
  }

  customizeTable() {
    if (this.ssl_start_time && this.ssl_end_time) {
      this.getTable(this.selectedItem);
    }
    else {
      this.toastrService.warning("SSL VPN Data 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  customizeBandwidth() {
    if (this.bandwidth_start_time && this.bandwidth_end_time) {
      this.getBandwidthData(this.selectedItem2);
    }
    else {
      this.toastrService.warning("SSL VPN Data 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  customizeHours() {
    if (this.user_start_time && this.user_end_time) {
      this.getUserHours(this.selectedItem3);
    }
    else {
      this.toastrService.warning("SSL VPN Data 'From and To' DateTime Must be filled", 'Error', { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
    }
  }

  start_Time_UTC_Conversion(custom_start_date_time) {
    var start_date_time = new Date(custom_start_date_time);
    var start_time_string = start_date_time.getUTCFullYear() + "-" + (start_date_time.getUTCMonth() + 1) + "-" + start_date_time.getUTCDate() + " " + start_date_time.getUTCHours() + ":" + start_date_time.getUTCMinutes();
    return start_time_string;
  }

  end_Time_UTC_Conversion(custom_end_date_time) {
    var end_date_time = new Date(custom_end_date_time);
    var end_time_string = end_date_time.getUTCFullYear() + "-" + (end_date_time.getUTCMonth() + 1) + "-" + end_date_time.getUTCDate() + " " + end_date_time.getUTCHours() + ":" + end_date_time.getUTCMinutes();
    return end_time_string;
  }


  getTable(interval) {
    if (this.selectedItem != "custom" || (this.selectedItem == "custom" && this.ssl_start_time && this.ssl_end_time)) {
      this.tableData = [];
      let start_time = this.ssl_start_time;
      let end_time = this.ssl_end_time;

      if (this.selectedItem == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.ssl_start_time);
        end_time = this.end_Time_UTC_Conversion(this.ssl_end_time);
      }

      this.loading5 = true;
      this.analyticsService.getSslVpnData(this.selectedItem, start_time, end_time).subscribe((data: SslVpnStatsData[]) => {
        data.forEach(result => {
          let date = this.local.time_format(result.utc_time, this.timeFormat);
          let login_time = this.local.time_format(result.login_time, this.timeFormat);
          let time_created = this.local.time_format(result.time_created, this.timeFormat);
          let time_expired = this.local.time_format(result.time_expired, this.timeFormat);

          // Calculate the difference in seconds between time_created and time_expired
          let timeDiffInSeconds = this.calculateTimeDifferenceInSeconds(time_created, time_expired);

          // Convert the time difference in seconds to HH:mm:ss format
          let timeDiffFormatted = this.convertSecondsToHMS(timeDiffInSeconds);

          let bytes_in = this.convertBytes(Number(result.bytes_in));
          let bytes_out = this.convertBytes(Number(result.bytes_out));

          this.tableData.push({
            time_created: time_created,
            time_expired: time_expired,
            login_time: login_time,
            real_ip: result.real_ip,
            virtual_ip: result.virtual_ip,
            profile_name: result.profile_name,
            bytes_in: bytes_in,
            bytes_out: bytes_out,
            time: date,
            duration: timeDiffFormatted, // Include the formatted duration
          });
        });
        this.source.load(this.tableData);
        this.loading5 = false;
      });
    }
  }

  calculateTimeDifferenceInSeconds(time_created: string, time_expired: string): number {
    // Parse time_created and time_expired into Date objects (assuming they're in 'YYYY-MM-DD HH:mm:ss' format)
    const createdDate = new Date(time_created);
    const expiredDate = new Date(time_expired);

    // Calculate the difference in milliseconds
    const diffInMs = expiredDate.getTime() - createdDate.getTime();

    // Convert the difference to seconds and return
    return Math.floor(diffInMs / 1000);
  }

  // Helper function to convert seconds to HH:mm:ss format
  convertSecondsToHMS(seconds: number): string {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}h ${mins}m ${secs}s`;
  }


  getBandwidthData(interval: any) {

    if (this.selectedItem2 != 'custom' || this.selectedItem2 == 'custom' && this.bandwidth_start_time && this.bandwidth_end_time) {
      let start_time = this.ssl_start_time;
      let end_time = this.ssl_end_time;
      let modalRef = null
      if (this.selectedItem == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.bandwidth_start_time);
        end_time = this.end_Time_UTC_Conversion(this.bandwidth_end_time);
      }

      this.analyticsService.getSslVpnBandwidth(interval, start_time, end_time).subscribe((data: SslVpnStatsData[]) => {
        console.log(data);
        // Convert and map data
        const bandwidthData = data.map(result => ({
          name: result.profile_name,
          value: (parseFloat(result.total_bytes) / 1000000).toFixed(2)   // Convert bytes to the desired unit
        }));

        const webfilterOption = {
          tooltip: {
            trigger: 'item',
            formatter: '{b}: {c} ({d}%)',
            textStyle: {
              color: this.isDark ? '#fff' : '#000', // Tooltip text color based on theme
            }
          },
          legend: {
            orient: 'vertical',  // Position legend vertically (you can change this to 'horizontal')
            left: 'right',       // Position the legend on the right
            data: bandwidthData.map(item => item.name),  // The legend will show the names of the profiles
            textStyle: {
              color: this.isDark ? '#fff' : '#000' // Legend text color based on theme
            }
          },
          series: [
            {
              type: 'pie',
              radius: ['40%', '70%'],  // Inner and outer radius for the doughnut chart effect
              center: ['50%', '50%'],  // Position of the pie chart in the center
              data: bandwidthData,  // Use the transformed data here
              label: {
                show: true,
                position: 'outside',  // Position labels outside
                formatter: '{b}: {c} MB', // Show name and value with the unit (e.g., MB)
                textStyle: {
                  color: this.isDark ? '#fff' : '#000' // Label text color based on theme
                }
              },
              labelLine: {
                show: true,
                length: 15,  // Length of label lines
                length2: 20
              },
              itemStyle: {
                borderRadius: 10,  // Rounded corners for slices
                borderColor: '#fff',
                borderWidth: 2,
                //color: this.isDark ? '#dcdcdc' : '#333' // Pie slice color based on theme
              },
              paddingAngle: 3,  // Adjust the gap between slices
            },
          ],
        };


        // Ensure chart is initialized before calling setOption
        if (this.chart) {
          this.chart.setOption(webfilterOption);
        } else {
          console.error('Chart is not initialized');
        }
        this.chart.on('click', (params) => {
          if (modalRef) {
            return;  // Do not open a new modal if one is already open
          }
          const modalData = {
            type: 'pie',
            profile_name: params.name,
            bandwidth: params.value
          };


          this.analyticsService.getDrillDownBandwidthData(modalData.profile_name, this.selectedItem2, this.bandwidth_start_time, this.bandwidth_end_time).subscribe(responseData => {
            const modalRef = this.modalService.open(DrilldownPopupComponent, { size: 'xl' });
            modalRef.componentInstance.bandwidthData = responseData;
            modalRef.componentInstance.type = modalData.type;
            modalRef.componentInstance.interval = this.selectedItem2;
            modalRef.componentInstance.customer = this.customerName;
            modalRef.componentInstance.bandwidth_start_time = this.bandwidth_start_time;
            modalRef.componentInstance.bandwidth_end_time = this.bandwidth_end_time;
            modalRef.componentInstance.device = this.selectedDevice;
            modalRef.componentInstance.profile_name = modalData.profile_name;

          });
          modalRef.result.then(() => {
            modalRef = null; // Reset modal reference when it's closed
          });
        });
      });
    }
  }

  getUserHours(interval: any) {
    if (this.selectedItem3 != 'custom' || (this.selectedItem3 == 'custom' && this.user_start_time && this.user_end_time)) {
      let start_time = this.user_start_time;
      let end_time = this.user_end_time;
      let modalRef = null;

      if (this.selectedItem == 'custom') {
        start_time = this.start_Time_UTC_Conversion(this.user_start_time);
        end_time = this.end_Time_UTC_Conversion(this.user_end_time);
      }

      this.analyticsService.getUsertimeUsaage(interval, start_time, end_time).subscribe((data: SslVpnStatsData[]) => {
        // Check if there's no data
        if (!data || data.length === 0) {
          const webfilterOption = {
            tooltip: {
              position: 'top',
              formatter: 'No data available',
              textStyle: {
                color: this.isDark ? '#fff' : '#000',
              }
            },
            grid: {
              show: false,  // Hide grid
              containLabel: false,  // Ensure labels aren't affected by grid
            },
            xAxis: {
              type: 'category',
              data: ['No data available'],
              axisLabel: {
                rotate: 45,
                color: this.isDark ? '#fff' : '#000',
              },
              axisLine: {
                show: true,  // Keep axis line visible
                lineStyle: {
                  color: this.isDark ? '#fff' : '#000',  // Axis line color
                }
              },
              axisTick: {
                show: false, // Hide axis ticks
              }
            },
            yAxis: {
              type: 'value',
              name: 'Usage Time',
              nameLocation: 'middle',  // Position the name in the middle of the axis
              nameGap: 72,  // Set the gap between the name and the axis (you can adjust this to fit)
              nameRotate: 90,
              axisLabel: {
                color: this.isDark ? '#fff' : '#000',
              },
              axisLine: {
                show: true,  // Keep axis line visible
                lineStyle: {
                  color: this.isDark ? '#fff' : '#000',  // Axis line color
                }
              },
              axisTick: {
                show: false, // Hide axis ticks
              },
              splitLine: {
                show: false // Hide horizontal grid lines
              }
            },
            series: [
              {
                type: 'bar',
                data: [0], // No data to display
                itemStyle: {
                  color: '#BDC3C7' // Gray color for empty chart
                },
                label: {
                  show: true,
                  position: 'top',
                  formatter: 'No data available',
                  textStyle: {
                    color: this.isDark ? '#fff' : '#000',
                    fontWeight: 'bold'
                  }
                }
              }
            ]
          };

          if (this.chart1) {
            this.chart1.setOption(webfilterOption);
          }

          return; // Exit the method since no data is available
        }

        // Your previous code for data processing
        const colorPalette = [
          '#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#16a085', '#e67e22'
        ];

        this.UserHoursData = data.map((result, index) => {
          const hours = Number(result.total_hours) || 0;    // Add fallback to 0
          const minutes = Number(result.total_minutes) || 0; // Add fallback to 0
          const seconds = Number(result.total_seconds) || 0; // Add fallback to 0

          const totalSeconds = (hours * 3600) + (minutes * 60) + seconds;
          const color = colorPalette[index % colorPalette.length];
          return [result.profile_name, totalSeconds, color];
        });

        this.UserHoursData.sort((a, b) => b[1] - a[1]);

        // Get the maximum value for y-axis
        const maxSeconds = Math.max(...this.UserHoursData.map(item => item[1]));

        const webfilterOption = {
          tooltip: {
            position: 'top',
            formatter: (params) => {
              const totalSeconds = Number(params.value[1]) || 0; // Ensure number and fallback to 0
              const hours = Math.floor(params.value / 3600);
              const minutes = Math.floor((params.value % 3600) / 60);
              const seconds = totalSeconds % 60;
              return `Profile: ${params.name}<br>Usage: ${hours}h ${minutes}m ${seconds}s`;
            },
            textStyle: {
              color: this.isDark ? '#fff' : '#000',
            }
          },
          grid: {
            show: false,  // Hide grid
            containLabel: true,
          },
          xAxis: {
            type: 'category',
            data: this.UserHoursData.map(item => item[0]),
            name: 'Users',
            axisLabel: {
              rotate: 45,
              color: this.isDark ? '#fff' : '#000',
            },
            axisLine: {
              show: true,  // Keep axis line visible
              lineStyle: {
                color: this.isDark ? '#fff' : '#000',  // Axis line color
              }
            },
            axisTick: {
              show: false, // Hide axis ticks
            }
          },
          yAxis: {
            type: 'value',
            name: 'Usage Time',
            nameLocation: 'middle',  // Position the name in the middle of the axis
            nameGap: 72,  // Set the gap between the name and the axis (you can adjust this to fit)
            nameRotate: 90,
            max: maxSeconds, // Set maximum value to match highest bar
            axisLabel: {
              color: this.isDark ? '#fff' : '#000',
              formatter: (value) => {
                const hours = Math.floor(value / 3600);
                const minutes = Math.floor((value % 3600) / 60);
                const seconds = value % 60;
                return `${hours}h ${minutes}m ${seconds}s`;
              }
            },
            axisLine: {
              show: true,  // Keep axis line visible
              lineStyle: {
                color: this.isDark ? '#fff' : '#000',  // Axis line color
              }
            },
            axisTick: {
              show: false, // Hide axis ticks
            },
            splitLine: {
              show: false // Hide horizontal grid lines
            }
          },
          series: [
            {
              type: 'bar',
              data: this.UserHoursData.map(item => ({
                value: item[1],
                itemStyle: {
                  color: item[2]
                }
              })),
              label: {
                show: true,
                position: 'top',
                formatter: (params) => {
                  const totalSeconds = Number(params.value) || 0; // Ensure number and fallback to 0
                  const hours = Math.floor(totalSeconds / 3600);
                  const minutes = Math.floor((totalSeconds % 3600) / 60);
                  const seconds = totalSeconds % 60;
                  return `${hours}h ${minutes}m ${seconds}s`;
                },
                textStyle: {
                  color: this.isDark ? '#fff' : '#000',
                  fontWeight: 'bold'
                }
              }
            }
          ],
          // Add dataZoom configuration
          dataZoom: [
            {
              type: 'slider',  // Use the slider type (this is the zoom bar below the chart)
              show: true,  // Enable slider (zoom bar)
              xAxisIndex: [0],  // Apply it to the x-axis
              start: 0,  // Initial zoom start (0 means no zoom, the whole chart is visible)
              end: 30,  // Initial zoom end (100 means zoomed out to full range)
              handleSize: '100%',  // Make the handle size span the full width
              height: 13,  // Adjust the height of the slider
              bottom: '0%'  // Place the slider at the bottom of the chart
            },
            {
              type: 'inside',  // Allows zooming using mouse wheel/scroll (for better UX)
              xAxisIndex: [0],  // Apply it to the x-axis
              filterMode: 'filter',  // Filter the data when zooming
            }
          ]
        };

        this.originalChartOptions = JSON.parse(JSON.stringify(webfilterOption));

        if (this.chart1) {
          this.chart1.setOption(webfilterOption);

          this.chart1.on('click', (params) => {
            if (modalRef) {
              return;
            }
            const totalSeconds = Number(params.value) || 0;
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            const modalData = {
              type: 'bar',
              profile_name: params.name,
              total_usage_time: totalSeconds,
              hours,
              minutes,
              seconds,
              interval
            };

            this.analyticsService.getDrillDownUserUsageData(modalData.profile_name, this.selectedItem3, this.user_start_time, this.user_end_time).subscribe(responseData => {
              const modalRef = this.modalService.open(DrilldownPopupComponent, { size: 'xl' });
              modalRef.componentInstance.userUsageData = responseData;
              modalRef.componentInstance.type = modalData.type;
              modalRef.componentInstance.interval = this.selectedItem3;
              modalRef.componentInstance.customer = this.customerName;
              modalRef.componentInstance.user_start_time = this.user_start_time;
              modalRef.componentInstance.user_end_time = this.user_end_time;
              modalRef.componentInstance.device = this.selectedDevice;
              modalRef.componentInstance.profile_name = modalData.profile_name;
            });
            modalRef.result.then(() => {
              modalRef = null;
            });
          });
        } else {
          console.error('Chart is not initialized');
        }


        this.originalChartOptions = JSON.parse(JSON.stringify(webfilterOption));

        if (this.chart1) {
          this.chart1.setOption(webfilterOption);

          this.chart1.on('click', (params) => {
            if (modalRef) {
              return;
            }
            const totalSeconds = Number(params.value) || 0;
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            const modalData = {
              type: 'bar',
              profile_name: params.name,
              total_usage_time: totalSeconds,
              hours,
              minutes,
              seconds,
              interval
            };

            this.analyticsService.getDrillDownUserUsageData(modalData.profile_name, this.selectedItem3, this.user_start_time, this.user_end_time).subscribe(responseData => {
              const modalRef = this.modalService.open(DrilldownPopupComponent, { size: 'xl' });
              modalRef.componentInstance.userUsageData = responseData;
              modalRef.componentInstance.type = modalData.type;
              modalRef.componentInstance.interval = this.selectedItem3;
              modalRef.componentInstance.customer = this.customerName;
              modalRef.componentInstance.user_start_time = this.user_start_time;
              modalRef.componentInstance.user_end_time = this.user_end_time;
              modalRef.componentInstance.device = this.selectedDevice;
              modalRef.componentInstance.profile_name = modalData.profile_name;
            });
            modalRef.result.then(() => {
              modalRef = null;
            });
          });
        } else {
          console.error('Chart is not initialized');
        }
      });
    }
  }

  getPastelColor(index: number): string {
    const pastelColors = [
      '#32C5E9', '#67E0E3', '#71df9e', '#9FE6B8', '#FFDB5C', '#fd7b5f', '#ff9f7f', '#fb7293', '#E062AE', '#E690D1', '#e7bcf3', '#9d96f5', '#8378EA', '#96BFFF'
    ];
    return pastelColors[index % pastelColors.length]; // Cycle through pastel colors
  }

  // Helper function to calculate "Time Expired" based on login time and duration
  calculateTimeExpired(timeCreated: string, totalSeconds: number): string {
    const createdDate = new Date(timeCreated);
    createdDate.setSeconds(createdDate.getSeconds() + totalSeconds);
    return createdDate.toLocaleTimeString(); // Adjust format if needed
  }

  getCustomerName() {
    this.analyticsService.getCustomerName().subscribe((data: CustomerName) => {
      if (data) {
        this.customerName = data.name
      } else {
        this.customerName = "No Data";
      }
    });
  }

  //Export
  //export functions
  sslHeaders = ['profile_name', 'real_ip', 'virtual_ip', 'bytes_in', 'bytes_out', 'time_created', 'time_expired', 'login_time'];


  cvsDownload(ID: any) {
    if (ID == "SSl-VPN") {
      this.downloadFile(this.tableData, 'SSl-VPN');
    }
  }

  downloadFile(data: any, filename: any) {
    let csvData
    if (filename == 'SSl-VPN') {
      csvData = this.ConvertToCSV(data, this.sslHeaders);
    }

    let blob = new Blob(['\ufeff' + csvData], { type: 'text/csv;charset=utf-8;' });
    let dwldLink = document.createElement("a");
    let url = URL.createObjectURL(blob);
    let isSafariBrowser = navigator.userAgent.indexOf('Safari') != -1 && navigator.userAgent.indexOf('Chrome') == -1;
    if (isSafariBrowser) {  //if Safari open in new window to save file with random filename.
      dwldLink.setAttribute("target", "_blank");
    }
    dwldLink.setAttribute("href", url);
    dwldLink.setAttribute("download", filename + ".csv");
    dwldLink.style.visibility = "hidden";
    document.body.appendChild(dwldLink);
    dwldLink.click();
    document.body.removeChild(dwldLink);
  }

  ConvertToCSV(objArray: any, headerList: any) {
    let array = typeof objArray != 'object' ? JSON.parse(objArray) : objArray;
    let str = '';
    let row = 'S.No,';
    for (let index in headerList) {
      row += headerList[index] + ',';
    }
    row = row.slice(0, -1);
    str += row + '\r\n';
    for (let i = 0; i < array.length; i++) {
      let line = (i + 1) + '';
      for (let index in headerList) {
        let head = headerList[index];
        line += ',' + array[i][head];
      }
      str += line + '\r\n';
    }
    return str;
  }

  printTable(ID, interval, report, start_time, end_time): void {
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    //let name = this.deviceName
    var today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    //let customerName=this.customerName
    let printContents, popupWin;
    popupWin = window.open('', 'PrintWindow', 'width=750,height=650,top=50,left=50,toolbars=no,scrollbars=yes,status=no,resizable=yes');
    printContents = '';
    if (ID == "SSl-VPN") {
      var col = ['Profile Name', 'Real IP', 'Virtual IP', 'Bytes IN', 'Bytes OUT', 'Time Created', 'Time Expired', 'Login Time'];
      printContents += `<table>
    <tr >
    ${col.map(val => {
        return `<th>${val}</th>`
      })}
    </tr>
    `
      this.tableData.forEach((element, index) => {
        printContents += `<tr>
           <td>${element.profile_name}</td>
                  <td>${element.real_ip}</td>
                  <td>${element.virtual_ip}</td>
                  <td>${element.bytes_in}</td>
                  <td>${element.bytes_out}</td>
                  <td>${element.time_created}</td>
                  <td>${element.time_expired}</td>
                  <td>${element.login_time}</td>
            </tr>`
      })
    }

    popupWin.document.open();
    if (interval != 'custom') {
      popupWin.document.write(
        `<html>
        <head>
             <h1><title>${name + "__" + report + "__" + today}</title></h1>
             <img src="assets/images/fatpipelogo.png">
             <p>Report Name: ${report}</p>
             <p> Customer Name: ${customer}</p>
             <p> Site Name: ${name}</p>
             <p>Period: Last ${interval}</p>
             <p>Report Generated Date: ${date}</p>
             <style>
             table, th, td {
              border: 1px solid black;
              border-collapse: collapse;
              text-align:center;
            };
             </style>
           </head>
        <body onload="window.print();window.close()">${printContents}</body></html>`
      );
    } else {
      let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
      let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
      popupWin.document.write(
        `<html>
              <head>
                   <h1><title>${name + "__" + report + "__" + today}</title></h1>
                   <img src="assets/images/fatpipelogo.png">
                   <p>Report Name: ${report}</p>
                   <p> Customer Name: ${customer}</p>
                   <p> Site Name: ${name}</p>
                   <p>Period: ${startTime} - ${endTime}</p>
                   <p>Report Generated Date: ${date}</p>
                   <style>
                   table, th, td {
                    border: 1px solid black;
                    border-collapse: collapse;
                    text-align:center;
                  };
                   </style>
                 </head>
              <body onload="window.print();window.close()">${printContents}</body></html>`
      );
    }
    popupWin.document.close();
  }

  pdfTable(ID, interval, report, start_time, end_time): void {
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    var today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    // let customerName=LocalS.getCustomerName()
    let printContents
    if (interval != 'custom') {
      printContents = `
            <img src=data:image/png;base64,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>
             <p>Report Name: ${report}</p>
             <p> Customer Name: ${customer}</p>
             <p> Site Name: ${name}</p>
             <p>Period: ${interval}</p>
             <p>Report Generated Date: ${date}</p>`;
    } else {
      let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
      let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
      printContents = `
            <img src=data:image/png;base64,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>
             <p>Report Name: ${report}</p>
             <p> Customer Name: ${customer}</p>
             <p> Site Name: ${name}</p>
             <p>Period: ${startTime} - ${endTime}</p>
             <p>Report Generated Date: ${date}</p>`;

    }
    if (ID == "SSl-VPN") {
      var col = ['Profile Name', 'Real IP', 'Virtual IP', 'Bytes IN', 'Bytes OUT', 'Time Created', 'Time Expired', 'Login Time'];

      printContents += `<table >
                <tr>
                ${col.map(val => {
        return `<th>${val}</th>`
      })}
                </tr>
                `
      this.tableData.forEach((element) => {
        printContents += `<tr>
                  <td>${element.profile_name}</td>
                  <td>${element.real_ip}</td>
                  <td>${element.virtual_ip}</td>
                  <td>${element.bytes_in}</td>
                  <td>${element.bytes_out}</td>
                  <td>${element.time_created}</td>
                  <td>${element.time_expired}</td>
                  <td>${element.login_time}</td>
                </tr>
                `
      })
      var html = htmlToPdfmake(printContents);
      const documentDefinition = { content: html, pageSize: "A2", pageOrientation: "landscape", };
      pdfMake.createPdf(documentDefinition).download(ID + ".pdf");
    }
  }

  async printChart(ID, interval, report, start_time, end_time) {
    let name = LocalS.getInstanceName()
    let customer = this.customerName
    // let customerName=LocalS.getCustomerName()
    var today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    let printContents, popupWin;
    let id = '#' + ID
    const fontColor = this.theme === 'dark' ? '#000000' : '#ffffff';
    const canvasBackgroundColor = this.theme === 'dark' ? '#222b45' : '#ffffff';
    await html2canvas(document.querySelector(`${id}`), {
      backgroundColor: canvasBackgroundColor // Set the canvas background color
    }).then(canvas => {
      printContents = canvas.toDataURL("image/jpeg", 0.5)
      popupWin = window.open('', '_blank', 'top=0,left=0,height=100%,width=auto');
      popupWin.document.open();
      if (interval != 'custom') {
        popupWin.document.write(`
        <html>
          <head>
            <h1><title>${name + "__" + ID + "__" + today}</title></h1>
            <img src="assets/images/fatpipelogo.png">
            <p>Report Name: ${report}<p>
            <p> Customer Name: ${customer}</p>
            <p> Site Name: ${name}<p>
            <p>Period: Last ${interval}<p>
            <p>Report Generated Date: ${date}<p>
            <style>
            h1{visibility:hidden};
           p { margin: 0 auto; color: ${fontColor}; }
            </style>
          </head>
      <body onload="window.print();window.close()"><div><img src=${printContents}></div></body>
        </html>`
        );
      } else {
        let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
        let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
        popupWin.document.write(`
       <html>
         <head>
           <h1><title>${name + "__" + ID + "__" + today}</title></h1>
           <img src="assets/images/fatpipelogo.png">
           <p>Report Name: ${report}<p>
           <p> Customer Name: ${customer}</p>
           <p> Site Name: ${name}<p>
           <p>Period: ${startTime} - ${endTime}<p>
           <p>Report Generated Date: ${date}<p>
           <style>
           h1{visibility:hidden};
           p{margin:0 auto}
           </style>
         </head>
     <body onload="window.print();window.close()"><div><img src=${printContents}></div></body>
       </html>`
        );
      }
      popupWin.document.close();
    });
  }

  async pdfChart(ID, interval, report, start_time, end_time) {
    let name = this.deviceName
    let customer = this.customerName
    let today = new Date();
    let date = formatDate(today, 'dd-MM-yyyy,h:mm a', 'en');
    let id = '#' + ID
    await html2canvas(document.querySelector(`${id}`)).then(canvas => {
      const contentDataURL = canvas.toDataURL('image/png')
      let pdf = new jsPDF('p', 'mm', 'a4');
      var width = pdf.internal.pageSize.getWidth();
      var height = canvas.height * width / canvas.width;
      var customername = ("Customer Name: " + customer)
      var devicename = ("Site Name: " + name)
      var currentDate = ("Report Generated Date: " + date.toString())
      if (interval != 'custom') {
        var period = ("Period: " + 'Last ' + interval)
      } else {
        let startTime = formatDate(start_time, 'dd-MM-yyyy,h:mm a', 'en');
        let endTime = formatDate(end_time, 'dd-MM-yyyy,h:mm a', 'en');
        var period = ("Period: " + startTime + "-" + endTime)
      }
      var id = ("Report Name: " + report)
      var img = new Image()
      img.src = 'assets/images/fatpipelogo.png'
      pdf.addImage(img, 'png', 5, 5, 30, 20)
      pdf.text(id, 5, 30);
      pdf.text(customername, 5, 40);
      pdf.text(devicename, 5, 50);
      pdf.text(period, 5, 60);
      pdf.text(currentDate, 5, 70);
      // pdf.text("Date : " + today)
      pdf.addImage(contentDataURL, 'png', 0, 80, width, height);
      pdf.save(name + "__" + ID + '__' + today + '.pdf')
    });
  }

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
