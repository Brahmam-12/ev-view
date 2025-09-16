export class TimeSpentStats {
  src_ip: string;
  url: string;
  time_created: string;
  time_expired: string;
  timespent: {
    months?: number;
    days?: number;
    hours?: number;
    minutes?: number;
    seconds?: number;
  }
  total_data: string;
  category: string;
}
