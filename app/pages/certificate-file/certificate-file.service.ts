import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { JSONutils } from "../../auth/utils/JSONUtils";
import { CertData } from "./certificate-file";
import { NgForm } from "@angular/forms";

@Injectable({ providedIn: 'root' })

export class CertificateApiService {

  private hostname = window.location.host;
  private certFileUploadURL = "https://10.2.5.232/fp/api/v1/certupd/upload_files";
  private keyUploadURL = "https://10.2.5.232/fp/api/v1/certupd/keydata";
  private certUploadURL = "https://10.2.5.232/fp/api/v1/certupd/certdata";
  private applyUrl = "https://10.2.5.232/fp/api/v1/certupd/apply";
  constructor(private httpClient: HttpClient) { }

  uploadCertContent(certificate: CertData) {
    console.log(certificate)
    return this.httpClient.post(this.certUploadURL, {certificate}, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  uploadKeyContent(prikey: CertData) {
    console.log(prikey)
    return this.httpClient.post(this.keyUploadURL, {prikey}, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  applyCertificates() {
    return this.httpClient.post(this.applyUrl,{}, { headers: JSONutils.getHeaders(), observe: 'response' });
  }

  upload(files: FormData) {
    console.log("service upload "+files)
    return this.httpClient.post(this.certFileUploadURL, files, { headers: JSONutils.getHeadersForFile(), observe: 'response' });
  }

}

