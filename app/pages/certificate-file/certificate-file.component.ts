import { Component, AfterViewInit, Input } from "@angular/core";
import { HttpClient } from  '@angular/common/http';
import { Injectable } from  '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { CertificateApiService } from "./certificate-file.service";
import { LocalS } from "../../auth/utils/Locstorage";
import { Role } from "../../auth/models";
import { CertData } from "./certificate-file";
import { NgForm } from '@angular/forms';
import { F } from "@angular/cdk/keycodes";



@Component({
  selector: 'certificate-file',
  templateUrl: './certificate-file.component.html',
  styleUrls: ['./certificate-file.component.scss'],
  providers: [NbToastrService]
})
export class CertificateFileComponent {
  @Input() public certdata: CertData;
  fileNames?:any[];
  inputCert:any;
  inputKey:any;
  test="";
  certificate="";
  files?:File;
  certFiles='false';
  loading = false;
  submitClicked = false;
  isEmptyValue = false;
  constructor(private http: HttpClient, private certService: CertificateApiService,private toastrService: NbToastrService) {}
  
  upload(event, filetype) {
    const files:File = event.target.files[0] ;
    console.log("component upload "+files);    
    const formData:any = new FormData();
    formData.append("files",files);
    if(filetype == 'key'){
      formData.append("filename","keytest.key");
    } else {
      formData.append("filename","testcert.cert");
    }
    formData.append("filetype",filetype);
    const upload$ = this.certService.upload(formData).subscribe(); //this.http.post("/api/thumbnail-upload", formData);    
  }

  uploadkey(prikey){
    console.log(prikey)
    console.log("test1")
    this.test = prikey
    this.certdata= this.inputKey
    this.loading = true;    
    this.submitClicked = true;   

    if (this.inputKey == null || this.inputKey == "") {
      this.isEmptyValue =true;
      return;
    }    
    console.log(this.certdata)
    const keyRes = this.certService.uploadKeyContent(this.certdata)    
    keyRes.subscribe(res => {
      if (res.status == 200 || res.status == 201) {
        this.toastrService.success('', "Private Key uploaded successfully", { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;        
      }
    }, err => {
        this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
    });
    this.submitClicked = false;   
    this.inputKey="";
  }

  uploadCert(cert){
    console.log("test2")
    console.log(cert)
    this.certificate = cert;
    this.certdata = this.inputCert;
    this.submitClicked = true;   
    if (this.certificate == null || this.certificate == "") {
      this.isEmptyValue =true;
      return;
    }    
    const certRes = this.certService.uploadCertContent(this.certdata);
    certRes.subscribe(res => {
      if (res.status == 200 || res.status == 201) {
        this.toastrService.success('', "Certificate uploaded successfully", { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;        
      }
    }, err => {
        this.toastrService.danger(err.error.detail, err.status + " " + err.statusText, { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
    });
    
  }

  applyCert(){
    console.log("test3")
    const applyRes = this.certService.applyCertificates()
    applyRes.subscribe(res => {
      if (res.status == 200 || res.status == 201) {
        this.toastrService.success('', "Certificate uploaded successfully", { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;        
      }
    }, err => {
        this.toastrService.danger(err.error.detail, err.error.message, { icon: 'plus-outline', destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
    });
    
  }

}
