import { Component, OnInit, OnDestroy } from '@angular/core';
import { MapService } from '../map.service';
import { NbThemeService } from '@nebular/theme';
import { interval } from 'rxjs';
import { Router } from '@angular/router';
import { Devices } from './devices';
import { IfaceStatus } from '../../analytics/interface-status/ifaceStatus';
import { DevicesStats } from '../../live-monitoring/devicesStats';

@Component({
  selector: 'gmaps',
  templateUrl: './gmaps.component.html',
  styleUrls: ['./gmaps.component.scss'],
})

export class GmapsComponent implements OnInit, OnDestroy {
  redMarker = "assets/images/red-icon.png";
  greenMarker = "assets/images/green-icon.png";

  markers = [];
  currentDevicesUp = [];
  devicesUp = [];
  interfaces = [];
  connections = [];

  loading = false;
  isDark = false;
  isDashboardMap = false;
  themeSub: any;
  refresh: any;

  dashboardZoom = 2;
  mapZoom = 3;
  lat = 30;
  lng = 0;

  lightStyle = [
    {
      "featureType": "landscape",
      "elementType": "all",
      "stylers": [
        {
          "hue": "#FFBB00"
        },
        {
          "saturation": 43.400000000000006
        },
        {
          "lightness": 37.599999999999994
        },
        {
          "gamma": 1
        }
      ]
    },
    {
      "featureType": "poi",
      "elementType": "all",
      "stylers": [
        {
          "hue": "#00FF6A"
        },
        {
          "saturation": -1.0989010989011234
        },
        {
          "lightness": 11.200000000000017
        },
        {
          "gamma": 1
        }
      ]
    },
    {
      "featureType": "road.highway",
      "elementType": "all",
      "stylers": [
        {
          "hue": "#FFC200"
        },
        {
          "saturation": -61.8
        },
        {
          "lightness": 45.599999999999994
        },
        {
          "gamma": 1
        }
      ]
    },
    {
      "featureType": "road.arterial",
      "elementType": "all",
      "stylers": [
        {
          "hue": "#FF0300"
        },
        {
          "saturation": -100
        },
        {
          "lightness": 51.19999999999999
        },
        {
          "gamma": 1
        }
      ]
    },
    {
      "featureType": "road.local",
      "elementType": "all",
      "stylers": [
        {
          "hue": "#FF0300"
        },
        {
          "saturation": -100
        },
        {
          "lightness": 52
        },
        {
          "gamma": 1
        }
      ]
    },
    {
      "featureType": "water",
      "elementType": "all",
      "stylers": [
        {
          "hue": "#0078FF"
        },
        {
          "saturation": -13.200000000000003
        },
        {
          "lightness": 2.4000000000000057
        },
        {
          "gamma": 1
        }
      ]
    }
  ];

  darkStyle = [
    {
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#242f3e"
        }
      ]
    },
    {
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#746855"
        }
      ]
    },
    {
      "elementType": "labels.text.stroke",
      "stylers": [
        {
          "color": "#242f3e"
        }
      ]
    },
    {
      "featureType": "administrative.locality",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#d59563"
        }
      ]
    },
    {
      "featureType": "poi",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#d59563"
        }
      ]
    },
    {
      "featureType": "poi.park",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#263c3f"
        }
      ]
    },
    {
      "featureType": "poi.park",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#6b9a76"
        }
      ]
    },
    {
      "featureType": "road",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#38414e"
        }
      ]
    },
    {
      "featureType": "road",
      "elementType": "geometry.stroke",
      "stylers": [
        {
          "color": "#212a37"
        }
      ]
    },
    {
      "featureType": "road",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#9ca5b3"
        }
      ]
    },
    {
      "featureType": "road.highway",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#746855"
        }
      ]
    },
    {
      "featureType": "road.highway",
      "elementType": "geometry.stroke",
      "stylers": [
        {
          "color": "#1f2835"
        }
      ]
    },
    {
      "featureType": "road.highway",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#f3d19c"
        }
      ]
    },
    {
      "featureType": "transit",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#2f3948"
        }
      ]
    },
    {
      "featureType": "transit.station",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#d59563"
        }
      ]
    },
    {
      "featureType": "water",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#17263c"
        }
      ]
    },
    {
      "featureType": "water",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#515c6d"
        }
      ]
    },
    {
      "featureType": "water",
      "elementType": "labels.text.stroke",
      "stylers": [
        {
          "color": "#151A30"
        }
      ]
    }
  ];

  constructor(private mapService: MapService, private themeService: NbThemeService, public router: Router) { }

  ngOnInit() {
    /*this.connections.push({ fromLat: 40.758701, fromLong: -111.876183, toLat: 40.730610, toLong: -73.935242, status: "#40dc7e" });
    this.connections.push({ fromLat: 29.749907, fromLong: -95.358421, toLat: 40.758701, toLong: -111.876183, status: "#ff4c6a" });*/

    this.themeSub = this.themeService.getJsTheme().subscribe(config => {
      if (config.name == "dark") {
        this.isDark = true;
      } else {
        this.isDark = false;
      }
    });

    this.refresh = interval(45000).subscribe(x => {
      this.refreshData();
    });

    this.markers = [];
    this.mapService.getDevices().subscribe((data: Devices[]) => {
      data.forEach(result => {
        if ((result.latitude != null && result.longitude != null) && (result.latitude != "" && result.longitude != "")) {
          this.markers.push({
            "lat": Number(result.latitude),
            "long": Number(result.longitude),
            "id": result.device_id,
            "name": result.device_name,
            "zone_name": result.zone_name,
          });
        }
      });
    });

    this.refreshData();
  }

  getInterfaceStats(device_id) {
    this.interfaces = [];
    this.mapService.getInterfaceStatus("5 minutes", device_id).subscribe((data: IfaceStatus[]) => {
      if (data.length != 0) {
        data.forEach(result => {
          let interface_label_name=(Number(result.wan_interface) - 1) >20?"VWAN" + (Number(result.wan_interface) - 21):"WAN" + (Number(result.wan_interface) - 1);                              
          let wanInterface = interface_label_name;
          let isRouterUp = false;
          let isInternetUp = false;
          let isISPUp = false;
          if (result.router_up)
            isRouterUp = true;
          if (result.internet_up)
            isInternetUp = true;
          if (result.isp_up)
            isISPUp = true;
          this.interfaces.push({ wan: wanInterface, router: isRouterUp, internet: isInternetUp, isp: isISPUp });
        });
      } else {
        this.interfaces = [{ wan: "No Data", router: false, internet: false, isp: false }];
      }
      this.loading = false;
    });
  }

  refreshData() {
    this.devicesUp = [];
    this.loading = true;
    this.mapService.getDevicesUp().subscribe((data: DevicesStats[]) => {
      data.forEach(result => {
        this.devicesUp.push(result.device_id);
      });
      this.currentDevicesUp = this.devicesUp;
      this.loading = false;
    });
  }

  ngOnDestroy() {
    if (this.refresh != undefined)
      this.refresh.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
