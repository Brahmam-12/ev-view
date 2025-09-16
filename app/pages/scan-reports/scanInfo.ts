interface BufferType {
    type: string;
    data: number[];
  }
  
  export class ScanData {
     email_timestamp: string;
      mail_id: string;
      sender: string;
      subject: string;
      attachment_type: string;
      attachment_name: string;
       receiver: string;
      threat_level: string;
      threat_text: string;
      device_id: string;
      device_name?: string;
      customer_id: string;
      time: string;
  }
  
  // \       mail_id text,
  // email_timestamp timestamp,
  // sender text,
  // receiver text,
  // subject text,
  // attachment_type text,
  // attachment_name text,
  // threat_level int,
  // threat_text text