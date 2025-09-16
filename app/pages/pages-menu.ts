// import { NbMenuItem } from '@nebular/theme';

// export const MENU_ITEMS: NbMenuItem[] = [
//   {
//     title: 'Monitoring',
//     icon: 'activity-outline',
//     link: '/pages/monitoring',
//     home: false,
//   },
//   {
//     title: 'Analytics',
//     icon: 'pie-chart-outline',
//     link: '/pages/analytics',
//   },
//    {
//       title: 'Charts',
//       icon: 'bar-chart-2-outline',
//       link: '/pages/reports',
//     },
//   {
//     title: 'Map',
//     icon: 'globe-outline',
//     link: '/pages/map',
//   },
//   {
//     title: 'Alerts',
//     icon: 'alert-triangle-outline',
//     link: '/pages/global-alerts',
//   },
//   {
//     title: 'Scan Reports',
//     icon: 'file-text-outline',
//     link: '/pages/scan-reports',
//   },
//   {
//     title: 'DDOS',
//     icon: 'shield-outline',
//     expanded: false,
//     children: [
//       {
//         title: 'Hits',
//         link: '/pages/ddos/ddos-ip-hits',
//       },
//       {
//         title: 'Map',
//         link: '/pages/ddos/map',
//       },
//     ]
//   },

//   /* As of now we have hidden the IDS Page.
//   {
//     title: 'IDS',
//     icon: 'pantone-outline',
//     link: '/pages/ids',
//   },*/

//   {
//     title: 'IPS',
//     icon: 'pantone-outline',
//     link: '/pages/ips',
//   },
//   {
//     title: 'IDS',
//     icon: 'shield-outline',
//     link: '/pages/ids',
//   },
//   {
//     title: 'SSL-VPN',
//     icon: 'file-text-outline',
//     link: '/pages/ssl-vpn-stats',
//   },
//   {
//     title: 'Login Stats',
//     icon: 'log-in-outline',
//     link: '/pages/login-stats',
//   },  
//   {
//     title: 'Customer Threats',
//     icon: 'shield-outline',
//     link: '/pages/threat-overview-dashboard',
//   },
//   {
//     title: 'User Usage',
//     icon: 'bar-chart-outline',
//     link: '/pages/user-web-usage',
//   },  
  
//   {
//     title: 'User Configuration',
//     icon: 'close-circle-outline',
//     link: '/pages/user-block-config',
//   },
//   {
//     title: 'Blocked Users',
//     icon: 'close-circle-outline',
//     link: '/pages/blocked-data',
//   },
//   {
//     title: 'User Config',
//     icon: 'settings-2-outline',
//     link: '/pages/user-config',
//   },
//   {
//     title: 'Statistics',
//     icon: 'bar-chart-outline',
//     expanded: false,
//     children: [
//       {
//         title: 'Application',
//         link: '/pages/statistics/application',
//       },
//       {
//         title: 'BGP',
//         link: '/pages/statistics/bgp',
//       },
//       {
//         title: 'Interface',
//         link: '/pages/statistics/interface',
//       },
//       {
//         title: 'IPSec Tunnel',
//         link: '/pages/statistics/ipsec-tunnel',
//       },
//       {
//         title: 'MPSec Overlay',
//         link: '/pages/statistics/tunnel',
//       },
//       {
//         title: 'MPSec QoS',
//         link: '/pages/statistics/mpsec-qos',
//       },
//       {
//         title: 'Ospf',
//         link: '/pages/statistics/ospf',
//       },
//       {
//         title: 'QoS',
//         link: '/pages/statistics/qos',
//       },
//       {
//         title: 'System',
//         link: '/pages/statistics/system',
//       },
//       {
//         title: 'Threat-Stats',
//         link: '/pages/statistics/threat-stats',
//       },
//       {
//         title: 'DNS Filtering',
//         link: '/pages/statistics/dns-filter',
//       },
//       {
//         title: 'WAN Data Rate',
//         link: '/pages/statistics/wan-data-rate',
//       },
//       // {
//       //  title: 'WAN Optimization',
//       //  link: '/pages/statistics/wan-opt',
//       // },
//     ]
//   },
//   {
//     title: 'Web Filter',
//     icon: 'funnel-outline',
//     expanded: false,
//     children: [
//       {
//         title: 'Dashboard',
//         link: '/pages/web-filter/dashboard',
//       },
//       {
//         title: 'Categories',
//         link: '/pages/web-filter/categories',
//       },
//       {
//         title: 'Users',
//         link: '/pages/web-filter/users',
//       },
//     ]
//   },
//     {
//     title: 'Security Alerts ',
//     icon: 'info-outline',    
//     expanded: false,
//     children: [
//       {
//         title: 'Security Monitoring',
//         link: '/pages/ev3-dashboard',
//       },

//       {
//         title: 'Dashboard',
//         link: '/pages/siem-stats-pages/Dashboard',
//       }, 
//       {
//         title: 'Compliance',
//         link: '/pages/siem-stats-pages/Compliance',
//       }, 
//       {
//         title: 'Agent Info',
//         link: '/pages/agent-details',
//       },
//       {
//         title: 'Security Analysis',
//         link: '/pages/security-analysis',
//       }
//     ]
//   },
//   {
//     title: 'Configuration',
//     icon: 'settings-2-outline',
//     expanded: false,
//     children: [
// 	{
//         title: 'SMS',
//         link: '/pages/sms-config',
//       },
//       {
//         title: 'Email',
//         link: '/pages/email',
//       },
//       {
//         title: 'Alerts',
//         link: '/pages/alerts',
//       },
//       {
//        title: 'Devices',
//        link: '/pages/devices',
//       },
//       {
//         title: 'Compliance Config',
//         link: '/pages/Compliance-Config',
//       },
//       // {
//       //   title: 'SiemAlerts',
//       //   link: '/pages/siem-alert-config',
//       // },
//       {
//         title: 'Group-SiemAlerts',
//         link: '/pages/siem-agent-alerts-config',
//       },
//       {
//         title: 'Agent-SiemAlerts',
//         link: '/pages/agent-based-alert-config',
//       },
//       {
//         title: 'Reports',
//         link: '/pages/reports-config',
//       },
//       {
//        title: 'Users',
//        link: '/pages/users',
//       },
//       {
//         title: 'Custom Dashboard',
//         link: '/pages/custom-dashboard',
//        },
//        {
//         title: 'Certificate',
//         link: '/pages/certificate-file',
//        },
//     ],
//   },
//   {
//     title: 'Help',
//     icon: 'question-mark-circle-outline',
//     expanded: false,
//     children: [
//       //{
//       //  title: 'Documentation',
//       //  link: '/pages/help/docs',
//       //},
//       {
//         title: 'About',
//         link: '/pages/help/about',
//       },
//     ],
//   },
// ];


import { NbMenuItem } from '@nebular/theme';
//basic menu
export const MENU_ITEMS1: NbMenuItem[] = [
  {
    title: 'Home',
    icon: 'home-outline',
    link: '/pages/single-page',
  },
  {
    title: 'Fatpipe',
    icon: 'activity-outline',
    expanded: true,
    children: [
      {
        title: 'Monitoring',
        icon: 'activity-outline',
        children: [
          {
            title: 'Monitoring',
            icon: 'activity-outline',
            link: '/pages/monitoring',
            home: false,
          },
          {
            title: 'Network Analytics',
            icon: 'pie-chart-outline',
            link: '/pages/analytics',
          },
          {
            title: 'Charts',
            icon: 'bar-chart-2-outline',
            link: '/pages/reports',
          },
          {
            title: 'Map',
            icon: 'globe-outline',
            link: '/pages/map',
          },
          {
            title: 'Alerts',
            icon: 'alert-triangle-outline',
            link: '/pages/global-alerts',
          },
          {
            title: 'Login Stats',
            icon: 'log-in-outline',
            link: '/pages/login-stats',
          },
          {
            title: 'Statistics',
            icon: 'bar-chart-outline',
            expanded: false,
            children: [
              {
                title: 'Interface',
                link: '/pages/statistics/interface',
              },
              {
                title: 'IPSec Tunnel',
                link: '/pages/statistics/ipsec-tunnel',
              },
              {
                title: 'MPSec Overlay',
                link: '/pages/statistics/tunnel',
               
              },
              {
                title: 'MPSec QoS',
                link: '/pages/statistics/mpsec-qos',
              
              },
              {
                title: 'Ospf',
                link: '/pages/statistics/ospf',
               
              },
              {
                title: 'QoS',
                link: '/pages/statistics/qos',
               
              },
              {
                title: 'System',
                link: '/pages/statistics/system',
              
              },
              {
                title: 'WAN Data Rate',
                link: '/pages/statistics/wan-data-rate',
               
              },
            ],
          },
          {
            title: 'Web Filter',
            icon: 'funnel-outline',
            expanded: false,
            children: [
              {
                title: 'Dashboard',
               // link: '/pages/web-filter/dashboard',
               
              },
              {
                title: 'Categories',
               // link: '/pages/web-filter/categories',
               
              },
              {
                title: 'Users',
               // link: '/pages/web-filter/users',
                
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'DDOS',
    icon: 'shield-outline',
    expanded: false,
    children: [
      {
        title: 'Hits',
        //link: '/pages/ddos/ddos-ip-hits',
        icon: 'hard-drive-outline',
      },
      {
        title: 'Map',
       // link: '/pages/ddos/map',
        icon: 'map-outline',
      },
    ],
  },
  {
    title: 'Reports',
    icon: 'file-text-outline',
    children: [
      {
        title: 'Application',
      //  link: '/pages/statistics/application',
        icon: 'pie-chart-outline',
      },
      {
        title: 'BGP',
      link: '/pages/statistics/bgp',
        icon: 'sync-outline',
      },
        { title: 'DLP Statistics', link: '/pages/dlp-report', icon: 'shield-outline' },
    ],
  },
  {
    title: 'Configuration',
    icon: 'settings-outline',
    children: [
      {
        title: 'SMS',
        link: '/pages/sms-config',
        icon: 'message-square-outline',
      },
      {
        title: 'Email',
        link: '/pages/email',
        icon: 'email-outline',
      },
      {
        title: 'Alerts',
        link: '/pages/alerts',
        icon: 'bell-outline',
      },
      {
        title: 'Devices',
        link: '/pages/devices',
        icon: 'smartphone-outline',
      },
      {
        title: 'Reports',
        link: '/pages/reports-config',
        icon: 'file-text-outline',
      },
      {
        title: 'Users',
        link: '/pages/users',
        icon: 'people-outline',
      },
      {
        title: 'Custom Dashboard',
        link: '/pages/custom-dashboard',
        icon: 'layout-outline',
      },
      {
        title: 'Certificate',
        link: '/pages/certificate-file',
        icon: 'file-outline',
      },
    ],
  },
  {
    title: 'SIEM',
    icon: 'settings-outline',
    expanded: false,
    children: [
      {
        title: 'Monitoring',
        icon: 'activity-outline',
        children: [
          {
            title: 'Security Monitoring',
             icon: 'shield-outline'
           // link: '/pages/ev3-dashboard',
          },
          {
            title: 'Security Dashboard', icon: 'pie-chart-outline'
           // link: '/pages/siem-stats-pages/Dashboard',
          },
          {
            title: 'Agent Info',icon: 'info-outline' 
          //  link: '/pages/agent-details',
          },
          {
            title: 'User Web Usage', icon: 'globe-outline' 
          //  link: '/pages/user-web-usage',
          },
        ],
      },
      {
        title: 'Reports',
        icon: 'activity-outline',
        children: [
          {
            title: 'Compliance', icon: 'alert-triangle-outline'
          //  link: '/pages/siem-stats-pages/Compliance',
          },
          {
            title: 'Event Monitoring', icon: 'file-text-outline'
           // link: '/pages/fileintegrity',
          },
          {
            title:'Security Analysis',
           // link: '/pages/security-analysis', 
            icon: 'search-outline' 

          }
        ],
      },
      {
        title: 'Configuration',
        icon: 'settings-2-outline',
        children: [
          {
            title: 'Compliance Config',
          //  link: '/pages/Compliance-Config',
          },
          {
            title: 'Group-SIEM-Alerts',
           // link: '/pages/siem-agent-alerts-config',
          },
          {
            title: 'Agent-SIEM-Alerts',
           // link: '/pages/agent-based-alert-config',
          },
          {
            title: 'Users',
           // link: '/pages/users',
          },
          {
            title: 'User Configuration',
            //link: '/pages/user-block-config',
          },
        ],
      },
    ],
  },
  {
    title: 'Cybersecurity',
    icon: 'alert-triangle-outline',
    expanded: false,
    children: [
      {
        title: 'Reports',
        icon: 'activity-outline',
        children: [
          {
            title: 'IPS',
            icon: 'pantone-outline',
          //  link: '/pages/ips',
          },
          {
            title: 'IDS',
            icon: 'shield-outline',
           // link: '/pages/ids',
          },
          {
            title: 'Scan Reports',
            icon: 'file-text-outline',
          //  link: '/pages/scan-reports',
          },
          {
            title: 'DNS Filtering',
            link: '/pages/statistics/dns-filter',
           // icon: 'funnel-outline',
          },
          {
            title: 'Blocked Users',
            icon: 'person-remove-outline',
           // link: '/pages/blocked-data',
          },
          {
            title: 'Threat-Stats',
          //  link: '/pages/statistics/threat-stats',
            icon: 'alert-circle-outline',
          },
          {
            title: 'SSL-VPN',
            icon: 'lock-outline',
           // link: '/pages/ssl-vpn-stats',
          },
        ],
      },
      {
        title: 'Configuration',
        icon: 'settings-2-outline',
        children: [
          {
            title: 'User Config',
            icon: 'settings-2-outline',
           // link: '/pages/user-config',
          },
        ],
      },
    ],
  },
  {
    title: 'Support',
    icon: 'question-mark-circle-outline',
    expanded: false,
    children: [
      { title: 'Help', link: '/pages/help', icon: 'question-mark-outline' },
      { title: 'About', link: '/pages/help/about', icon: 'info-outline' },
    ],
  },
];

//Network Monitoring menu
export const MENU_ITEMS2: NbMenuItem[] = [
  {
    title: 'Home',
    icon: 'home-outline',
    link: '/pages/single-page',
  },
  {
    title: 'Fatpipe',
    icon: 'activity-outline',
    expanded: true,
    children: [
      {
        title: 'Monitoring',
        icon: 'activity-outline',
        children: [
          {
            title: 'Monitoring',
            icon: 'activity-outline',
            link: '/pages/monitoring',
            home: false,
          },
          {
            title: 'Network Analytics',
            icon: 'pie-chart-outline',
            link: '/pages/analytics',
          },
          {
            title: 'Charts',
            icon: 'bar-chart-2-outline',
            link: '/pages/reports',
          },
          {
            title: 'Map',
            icon: 'globe-outline',
            link: '/pages/map',
          },
          {
            title: 'Alerts',
            icon: 'alert-triangle-outline',
            link: '/pages/global-alerts',
          },
          {
            title: 'Login Stats',
            icon: 'log-in-outline',
            link: '/pages/login-stats',
          },
          {
            title: 'Statistics',
            icon: 'bar-chart-outline',
            expanded: false,
            children: [
              {
                title: 'Interface',
                link: '/pages/statistics/interface',
              },
              {
                title: 'IPSec Tunnel',
                link: '/pages/statistics/ipsec-tunnel',
              },
              {
                title: 'MPSec Overlay',
                link: '/pages/statistics/tunnel',
               
              },
              {
                title: 'MPSec QoS',
                link: '/pages/statistics/mpsec-qos',
              
              },
              {
                title: 'Ospf',
                link: '/pages/statistics/ospf',
               
              },
              {
                title: 'QoS',
                link: '/pages/statistics/qos',
               
              },
              {
                title: 'System',
                link: '/pages/statistics/system',
              
              },
              {
                title: 'WAN Data Rate',
                link: '/pages/statistics/wan-data-rate',
               
              },
            ],
          },
          {
            title: 'Web Filter',
            icon: 'funnel-outline',
            expanded: false,
            children: [
              {
                title: 'Dashboard',
                link: '/pages/web-filter/dashboard',
               
              },
              {
                title: 'Categories',
                link: '/pages/web-filter/categories',
               
              },
              {
                title: 'Users',
                link: '/pages/web-filter/users',
                
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'DDOS',
    icon: 'shield-outline',
    expanded: false,
    children: [
      {
        title: 'Hits',
        link: '/pages/ddos/ddos-ip-hits',
        icon: 'hard-drive-outline',
      },
      {
        title: 'Map',
        link: '/pages/ddos/map',
        icon: 'map-outline',
      },
    ],
  },
  {
    title: 'Reports',
    icon: 'file-text-outline',
    children: [
      {
        title: 'Application',
        link: '/pages/statistics/application',
        icon: 'pie-chart-outline',
      },
      {
        title: 'BGP',
        link: '/pages/statistics/bgp',
        icon: 'sync-outline',
      },
        { title: 'DLP Statistics', link: '/pages/dlp-report', icon: 'shield-outline' },
    ],
  },
  {
    title: 'Configuration',
    icon: 'settings-outline',
    children: [
      {
        title: 'SMS',
        link: '/pages/sms-config',
        icon: 'message-square-outline',
      },
      {
        title: 'Email',
        link: '/pages/email',
        icon: 'email-outline',
      },
      {
        title: 'Alerts',
        link: '/pages/alerts',
        icon: 'bell-outline',
      },
      {
        title: 'Devices',
        link: '/pages/devices',
        icon: 'smartphone-outline',
      },
      {
        title: 'Reports',
        link: '/pages/reports-config',
        icon: 'file-text-outline',
      },
      {
        title: 'Users',
        link: '/pages/users',
        icon: 'people-outline',
      },
      {
        title: 'Custom Dashboard',
        link: '/pages/custom-dashboard',
        icon: 'layout-outline',
      },
      {
        title: 'Certificate',
        link: '/pages/certificate-file',
        icon: 'file-outline',
      },
    ],
  },
  {
    title: 'Cybersecurity',
    icon: 'alert-triangle-outline',
    expanded: false,
    children: [
      {
        title: 'Reports',
        icon: 'activity-outline',
        children: [
          {
            title: 'IPS',
            icon: 'pantone-outline',
          //  link: '/pages/ips',
          },
          {
            title: 'IDS',
            icon: 'shield-outline',
          //  link: '/pages/ids',
          },
          {
            title: 'Scan Reports',
            icon: 'file-text-outline',
          //  link: '/pages/scan-reports',
          },
          {
            title: 'DNS Filtering',
           // link: '/pages/statistics/dns-filter',
            icon: 'funnel-outline',
          },
          {
            title: 'Blocked Users',
            icon: 'person-remove-outline',
          //  link: '/pages/blocked-data',
          },
          {
            title: 'Threat-Stats',
           // link: '/pages/statistics/threat-stats',
            icon: 'alert-circle-outline',
          },
          {
            title: 'SSL-VPN',
            icon: 'lock-outline',
          //  link: '/pages/ssl-vpn-stats',
          },
        ],
      },
      {
        title: 'Configuration',
        icon: 'settings-2-outline',
        children: [
          {
            title: 'User Config',
            icon: 'settings-2-outline',
           // link: '/pages/user-config',
          },
        ], 
      },
    ],
  },
  {
    title: 'SIEM',
    icon: 'settings-outline',
    expanded: false,
    children: [
      {
        title: 'Monitoring',
        icon: 'activity-outline',
        children: [
          {
            title: 'Security Monitoring', icon: 'shield-outline' 
            //link: '/pages/ev3-dashboard',
          },
          {
            title: 'Security Dashboard', icon: 'pie-chart-outline'
            //link: '/pages/siem-stats-pages/Dashboard',
          },
          {
            title: 'Agent Info',icon: 'info-outline'
           // link: '/pages/agent-details',
          },
          {
            title: 'User Web Usage', icon: 'globe-outline'
           // link: '/pages/user-web-usage',
          },
        ],
      },
      {
        title: 'Reports',
        icon: 'activity-outline',
        children: [
          {
            title: 'Compliance',icon: 'checkmark-square-outline' 
          //  link: '/pages/siem-stats-pages/Compliance',
          },
         
          {
            title: 'Event Monitoring',icon: 'file-text-outline'
           // link: '/pages/fileintegrity',
          },
          { title: 'Security Analysis',  icon: 'search-outline' },
        ],
      },
      {
        title: 'Configuration',
        icon: 'settings-2-outline',
        children: [
          {
            title: 'SIEM Config', icon: 'alert-triangle-outline' 
           // link: '/pages/Compliance-Config',
          },
          {
            title: 'Group-SIEM-Alerts', icon: 'people-outline'
          //  link: '/pages/siem-agent-alerts-config',
          },
          {
            title: 'Agent-SIEM-Alerts', icon: 'person-outline' 
         //   link: '/pages/agent-based-alert-config',
          },
        ],
      },
    ],
  },
  {
    title: 'Support',
    icon: 'question-mark-circle-outline',
    expanded: false,
    children: [
      { title: 'Help', link: '/pages/help', icon: 'question-mark-outline' },
      { title: 'About', link: '/pages/help/about', icon: 'info-outline' },
    ],
  },
];

//cybersecurity-Menu
export const MENU_ITEMS3: NbMenuItem[] = [
  {
    title: 'Home',
    icon: 'home-outline',
    link: '/pages/single-page',
  },
  {
    title: 'Fatpipe',
    icon: 'activity-outline',
    expanded: true,
    children: [
      {
        title: 'Monitoring',
        icon: 'activity-outline',
        children: [
          {
            title: 'Monitoring',
            icon: 'activity-outline',
            link: '/pages/monitoring',
            home: false,
          },
          {
            title: 'Network Analytics',
            icon: 'pie-chart-outline',
            link: '/pages/analytics',
          },
          {
            title: 'Charts',
            icon: 'bar-chart-2-outline',
            link: '/pages/reports',
          },
          {
            title: 'Map',
            icon: 'globe-outline',
            link: '/pages/map',
          },
          {
            title: 'Alerts',
            icon: 'alert-triangle-outline',
            link: '/pages/global-alerts',
          },
          {
            title: 'Login Stats',
            icon: 'log-in-outline',
            link: '/pages/login-stats',
          },
          {
            title: 'Statistics',
            icon: 'bar-chart-outline',
            expanded: false,
            children: [
              {
                title: 'Interface',
                link: '/pages/statistics/interface',
              },
              {
                title: 'IPSec Tunnel',
                link: '/pages/statistics/ipsec-tunnel',
              },
              {
                title: 'MPSec Overlay',
                link: '/pages/statistics/tunnel',
               
              },
              {
                title: 'MPSec QoS',
                link: '/pages/statistics/mpsec-qos',
              
              },
              {
                title: 'Ospf',
                link: '/pages/statistics/ospf',
               
              },
              {
                title: 'QoS',
                link: '/pages/statistics/qos',
               
              },
              {
                title: 'System',
                link: '/pages/statistics/system',
              
              },
              {
                title: 'WAN Data Rate',
                link: '/pages/statistics/wan-data-rate',
               
              },
            ],
          },
          {
            title: 'Web Filter',
            icon: 'funnel-outline',
            expanded: false,
            children: [
              {
                title: 'Dashboard',
                link: '/pages/web-filter/dashboard',
               
              },
              {
                title: 'Categories',
                link: '/pages/web-filter/categories',
               
              },
              {
                title: 'Users',
                link: '/pages/web-filter/users',
                
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'DDOS',
    icon: 'shield-outline',
    expanded: false,
    children: [
      {
        title: 'Hits',
        link: '/pages/ddos/ddos-ip-hits',
        icon: 'hard-drive-outline',
      },
      {
        title: 'Map',
        link: '/pages/ddos/map',
        icon: 'map-outline',
      },
    ],
  },
  {
    title: 'Reports',
    icon: 'file-text-outline',
    children: [
      {
        title: 'Application',
        link: '/pages/statistics/application',
        icon: 'pie-chart-outline',
      },
      {
        title: 'BGP',
        link: '/pages/statistics/bgp',
        icon: 'sync-outline',
      },
        { title: 'DLP Statistics', link: '/pages/dlp-report', icon: 'shield-outline' },
      {
        title: 'Threat-Stats',
        link: '/pages/statistics/threat-stats',
        icon: 'alert-circle-outline',
      },
      {
        title: 'SSL-VPN',
        icon: 'lock-outline',
        link: '/pages/ssl-vpn-stats',
      },
    ],
  },
  {
    title: 'Configuration',
    icon: 'settings-outline',
    children: [
      {
        title: 'SMS',
        link: '/pages/sms-config',
        icon: 'message-square-outline',
      },
      {
        title: 'Email',
        link: '/pages/email',
        icon: 'email-outline',
      },
      {
        title: 'Alerts',
        link: '/pages/alerts',
        icon: 'bell-outline',
      },
      {
        title: 'Devices',
        link: '/pages/devices',
        icon: 'smartphone-outline',
      },
      {
        title: 'Reports',
        link: '/pages/reports-config',
        icon: 'file-text-outline',
      },
      {
        title: 'Users',
        link: '/pages/users',
        icon: 'people-outline',
      },
      {
        title: 'Custom Dashboard',
        link: '/pages/custom-dashboard',
        icon: 'layout-outline',
      },
      {
        title: 'Certificate',
        link: '/pages/certificate-file',
        icon: 'file-outline',
      },
    ],
  },
  {
    title: 'Cybersecurity',
    icon: 'alert-triangle-outline',
    expanded: false,
    children: [
      {
        title: 'Reports',
        icon: 'activity-outline',
        children: [
          {
            title: 'IPS',
            icon: 'pantone-outline',
            link: '/pages/ips',
          },
          {
            title: 'IDS',
            icon: 'shield-outline',
            link: '/pages/ids',
          },
          {
            title: 'Scan Reports',
            icon: 'file-text-outline',
            link: '/pages/scan-reports',
          },
          {
            title: 'DNS Filtering',
            link: '/pages/statistics/dns-filter',
            icon: 'funnel-outline',
          },
          {
            title: 'Blocked Users',
            icon: 'person-remove-outline',
            link: '/pages/blocked-data',
          },
          {
            title: 'Threat-Stats',
            icon: 'alert-circle-outline',
            link: '/pages/statistics/threat-stats',
          },
        ],
      },
      {
        title: 'Configuration',
        icon: 'settings-2-outline',
        children: [
          {
            title: 'User Config',
            icon: 'settings-2-outline',
            link: '/pages/user-config',
          },
        ],
      },
    ],
  },
  {
    title: 'SIEM',
    icon: 'settings-outline',
    expanded: false,
    children: [
      {
        title: 'Monitoring',
        icon: 'activity-outline',
        children: [
          {
            title: 'Security Monitoring',icon: 'shield-outline'
           // link: '/pages/ev3-dashboard',
          },
          {
            title: 'Security Dashboard',icon: 'pie-chart-outline'
           // link: '/pages/siem-stats-pages/Dashboard',
          },
          {
            title: 'User Web Usage',icon: 'globe-outline' 
           // link: '/pages/user-web-usage',
          },
          {
            title: 'Agent Info',icon: 'info-outline'
          //  link: '/pages/agent-details',
          },
        ],
      },
      {
        title: 'Reports',
        icon: 'activity-outline',
        children: [
          {
            title: 'Compliance',icon: 'checkmark-square-outline' 
           // link: '/pages/siem-stats-pages/Compliance',
          },
          {
            title: 'Event Monitoring',icon: 'file-text-outline'
          //  link: '/pages/fileintegrity',
          },
          { title: 'Security Analysis', icon: 'search-outline' },
        ],
      },
      {
        title: 'Configuration',
        icon: 'settings-2-outline',
        children: [
          {
            title: 'SIEM Config', icon: 'shield-outline' 
          //  link: '/pages/Compliance-Config',
          },
          {
            title: 'Group-SIEM-Alerts',icon: 'people-outline' 
          //  link: '/pages/siem-agent-alerts-config',
          },
          {
            title: 'Agent-SIEM-Alerts',icon: 'person-outline'
           // link: '/pages/agent-based-alert-config',
          },
        ],
      },
    ],
  },

  {
    title: 'Support',
    icon: 'question-mark-circle-outline',
    expanded: false,
    children: [
      { title: 'Help', link: '/pages/help', icon: 'question-mark-outline' },
      { title: 'About', link: '/pages/help/about', icon: 'info-outline' },
    ],
  },
];



//All features menu
export const MENU_ITEMS4: NbMenuItem[] = [
  {
    title: 'Home',
    icon: 'home-outline',
    link: '/pages/single-page',
  },
  {
    title: 'Fatpipe',
    icon: 'activity-outline',
    expanded: true,
    children: [
      {
        title: 'Monitoring',
        icon: 'activity-outline',
        children: [
          {
            title: 'Monitoring',
            icon: 'activity-outline',
            link: '/pages/monitoring',
            home: false,
          },
          {
            title: 'Network Analytics',
            icon: 'pie-chart-outline',
            link: '/pages/analytics',
          },
          {
            title: 'Charts',
            icon: 'bar-chart-2-outline',
            link: '/pages/reports',
          },
          {
            title: 'Map',
            icon: 'globe-outline',
            link: '/pages/map',
          },
          {
            title: 'Alerts',
            icon: 'alert-triangle-outline',
            link: '/pages/global-alerts',
          },
          {
            title: 'Login Stats',
            icon: 'log-in-outline',
            link: '/pages/login-stats',
          },
          {
            title: 'Statistics',
            icon: 'bar-chart-outline',
            expanded: false,
            children: [
              {
                title: 'Interface',
                link: '/pages/statistics/interface',
              },
              {
                title: 'IPSec Tunnel',
                link: '/pages/statistics/ipsec-tunnel',
              },
              {
                title: 'MPSec Overlay',
                link: '/pages/statistics/tunnel',
               
              },
              {
                title: 'MPSec QoS',
                link: '/pages/statistics/mpsec-qos',
              
              },
              {
                title: 'Ospf',
                link: '/pages/statistics/ospf',
               
              },
              {
                title: 'QoS',
                link: '/pages/statistics/qos',
               
              },
              {
                title: 'System',
                link: '/pages/statistics/system',
              
              },
              {
                title: 'WAN Data Rate',
                link: '/pages/statistics/wan-data-rate',
               
              },
            ],
          },
          {
            title: 'Web Filter',
            icon: 'funnel-outline',
            expanded: false,
            children: [
              {
                title: 'Dashboard',
                link: '/pages/web-filter/dashboard',
               
              },
              {
                title: 'Categories',
                link: '/pages/web-filter/categories',
               
              },
              {
                title: 'Users',
                link: '/pages/web-filter/users',
                
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'DDOS',
    icon: 'shield-outline',
    expanded: false,
    children: [
      {
        title: 'Hits',
        link: '/pages/ddos/ddos-ip-hits',
        icon: 'hard-drive-outline',
      },
      {
        title: 'Map',
        link: '/pages/ddos/map',
        icon: 'map-outline',
      },
    ],
  },
  {
    title: 'Reports',
    icon: 'file-text-outline',
    children: [
      {
        title: 'Application',
        link: '/pages/statistics/application',
        icon: 'pie-chart-outline',
      },
      {
        title: 'BGP',
        link: '/pages/statistics/bgp',
        icon: 'sync-outline',
      },
        { title: 'DLP Statistics', link: '/pages/dlp-report', icon: 'shield-outline' },
      {
        title: 'Threat-Stats',
        link: '/pages/statistics/threat-stats',
        icon: 'alert-circle-outline',
      },
      {
        title: 'SSL-VPN',
        icon: 'lock-outline',
        link: '/pages/ssl-vpn-stats',
      },
    ],
  },
  {
    title: 'Configuration',
    icon: 'settings-outline',
    children: [
      {
        title: 'SMS',
        link: '/pages/sms-config',
        icon: 'message-square-outline',
      },
      {
        title: 'Email',
        link: '/pages/email',
        icon: 'email-outline',
      },
      {
        title: 'Alerts',
        link: '/pages/alerts',
        icon: 'bell-outline',
      },
      {
        title: 'Devices',
        link: '/pages/devices',
        icon: 'smartphone-outline',
      },
      {
        title: 'Reports',
        link: '/pages/reports-config',
        icon: 'file-text-outline',
      },
      {
        title: 'Users',
        link: '/pages/users',
        icon: 'people-outline',
      },
      {
        title: 'Custom Dashboard',
        link: '/pages/custom-dashboard',
        icon: 'layout-outline',
      },
      {
        title: 'Certificate',
        link: '/pages/certificate-file',
        icon: 'file-outline',
      },
    ],
  },
  {
    title: 'Cybersecurity',
    icon: 'alert-triangle-outline',
    expanded: false,
    children: [
      {
        title: 'Reports',
        icon: 'activity-outline',
        children: [
          {
            title: 'IPS',
            icon: 'pantone-outline',
            link: '/pages/ips',
          },
          {
            title: 'IDS',
            icon: 'shield-outline',
            link: '/pages/ids',
          },
          {
            title: 'Scan Reports',
            icon: 'file-text-outline',
            link: '/pages/scan-reports',
          },
          {
            title: 'DNS Filtering',
            link: '/pages/statistics/dns-filter',
            icon: 'funnel-outline',
          },
          {
            title: 'Blocked Users',
            icon: 'person-remove-outline',
            link: '/pages/blocked-data',
          },
          {
            title: 'Threat-Stats',
            icon: 'alert-circle-outline',
            link: '/pages/statistics/threat-stats',
          },
        ],
      },
      {
        title: 'Configuration',
        icon: 'settings-2-outline',
        children: [
          {
            title: 'User Config',
            icon: 'settings-2-outline',
            link: '/pages/user-config',
          },
        ],
      },
    ],
  },
  {
    title: 'SIEM',
    icon: 'settings-outline',
    expanded: false,
    children: [
      {
        title: 'Monitoring',
        icon: 'activity-outline',
        children: [
          {
            title: 'Security Monitoring',
            link: '/pages/ev3-dashboard', icon: 'shield-outline' 
          },
          {
            title: 'Security Dashboard',
            link: '/pages/siem-stats-pages/Dashboard', icon: 'pie-chart-outline'
          },
          {
            title: 'User Web Usage',
            link: '/pages/user-web-usage',icon: 'globe-outline'
          },
          {
            title: 'Agent Info',
            link: '/pages/agent-details',icon: 'info-outline'
          },
        ],
      },
      {
        title: 'Reports',
        icon: 'activity-outline',
        children: [
          {
            title: 'Compliance', icon: 'checkmark-square-outline',
            link: '/pages/siem-stats-pages/Compliance',
          },
          { title: 'Security Analysis', link: '/pages/security-analysis', icon: 'search-outline' },
          {
            title: 'Event Monitoring', icon: 'file-text-outline',
            link: '/pages/fileintegrity',
          },
        ],
      },
      {
        title: 'Configuration',
        icon: 'settings-2-outline',
        children: [
          {
            title: 'SIEM Config',
            link: '/pages/Compliance-Config',icon: 'shield-outline' 
          },
          {
            title: 'Group-SIEM-Alerts',
            link: '/pages/siem-agent-alerts-config', icon: 'people-outline' 
          },
          {
            title: 'Agent-SIEM-Alerts',
            link: '/pages/agent-based-alert-config', icon: 'person-outline' 
          },
        ],
      },
    ],
  },

  {
    title: 'Support',
    icon: 'question-mark-circle-outline',
    expanded: false,
    children: [
      { title: 'Help', link: '/pages/help', icon: 'question-mark-outline' },
      { title: 'About', link: '/pages/help/about', icon: 'info-outline' },
    ],
  },
];