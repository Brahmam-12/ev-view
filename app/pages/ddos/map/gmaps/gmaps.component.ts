import { Component, OnInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../../../analytics/analytics.service';
import { NbThemeService } from '@nebular/theme';
import { Router,ActivatedRoute} from '@angular/router';
import { DDOSMapStats } from '../ddosMapStats';
import { timePeriods,timePeriods1,timePeriods2,timePeriods3 } from '../../../analytics/deviceTimePeriods';

@Component({
  selector: 'gmaps',
  templateUrl: './gmaps.component.html',
  styleUrls: ['./gmaps.component.scss'],
})

export class GmapsComponent implements OnInit, OnDestroy {
  
  colorPalette = ['#37A2DA'];

  redMarker = "assets/images/red-icon.png";
  greenMarker = "assets/images/green-icon.png";
  markers = [];
    
  loading = false;
  isDark = false; 
  themeSub: any;
  
  dashboardZoom = 2;
  mapZoom = 3;
  lat = 30;
  lng = 0;

  loadingOpts = {
    text: 'loading',
    color: this.colorPalette[0],
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, 0.8)',
    zlevel: 0
  };
    
  sub: any;
  timeIntervals = timePeriods;
  selectedItem = this.timeIntervals[0].value;  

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

  constructor(private  route:ActivatedRoute,private mapService: AnalyticsService, private themeService: NbThemeService, public router: Router) {     
  }

  ngOnInit() {    
    this.getTimePeriod()
    this.sub = this.mapService.currentDevice.subscribe((value: string) => {
      if (value != null) {       
        this.callAllFunction();
      }
    });
    
    this.themeSub = this.themeService.getJsTheme().subscribe(config => {     
      if (config.name == "dark") {
        this.loadingOpts.textColor = '#fff';
        this.loadingOpts.maskColor = 'rgba(0, 0, 0, 0.5)';
        this.isDark = true;
      } else {
        this.loadingOpts.textColor = '#000';
        this.loadingOpts.maskColor = 'rgba(255, 255, 255, 0.8)';
        this.isDark = false;
      }
    });   
  }

  callAllFunction() {
    this.DDOSMapDeviceInfoData();       
   }

  onAnchorClick (country_name) {       
    this.route.fragment.subscribe ( f => {
      const element = document.querySelector ( "#" + f )
      if ( element ) element.scrollIntoView ( true )
    });
  }

  updateDisplayedData(data) {
    this.mapService.currentDevice.next(data);
  }
 
  DDOSMapDeviceInfoData() {
    this.markers = [];    
    this.loading = true;
    this.mapService.getDDOSMapDeviceInfo(this.selectedItem).subscribe((data:DDOSMapStats[]) => {
      data.forEach(result => {
        if ((result.country_name.toLowerCase() != 'unknown') && (result.latitude != null && result.longitude != null) && (result.latitude != "" && result.longitude != "")) {
          this.markers.push({            
            "device_id": result.device_id,
            "country_name": result.country_name,
            "hit_count": result.hit_count,
            "lat": Number(result.latitude),
            "long": Number(result.longitude),
          });
        }        
      });     
      this.loading = false;
    });
  }
  
  DDOSMapData() {
    this.markers = [];
    this.loading = true;
    this.mapService.getDDOSMapStatus().subscribe((data:DDOSMapStats[]) => {
      data.forEach(result => {
        if ((result.latitude != null && result.longitude != null) && (result.latitude != "" && result.longitude != "")) {
          this.markers.push({            
            "device_id": result.device_id,
            "hit_count": result.hit_count,
            "country_name": result.country_name,
            "lat": Number(result.latitude),
            "long": Number(result.longitude),
          });
        }        
      });     
      this.loading = false;
    });
  }

  getTimePeriod(){
    this.mapService.getTimePeriod().subscribe((data) =>{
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

  ngOnDestroy() {
    if (this.sub != undefined)
      this.sub.unsubscribe();
    if (this.themeSub != undefined)
      this.themeSub.unsubscribe();
  }
}
