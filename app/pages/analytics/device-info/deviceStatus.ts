export class DeviceStatus {
  exists: boolean;
  device_id?: string;
  ha?: boolean;
  primary_device_id?: string;
  standby_device_id?: string;
  standby_status?: string;
  status?: string;
  time?: string;
  device_enabled? :boolean;
  disabled_reason?:string;
}
