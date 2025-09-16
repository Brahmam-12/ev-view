import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { first } from 'rxjs/operators';

import { AuthenticationService } from '../services';
import { NbAuthService, NbLoginComponent } from '@nebular/auth';
import { NbToastrService } from '@nebular/theme';
import { HttpClient  } from '@angular/common/http';  
import { LocalS } from '../utils/Locstorage';

/**
 * class responsible for handling ui for user authentication.
 */
@Component({
  selector: 'nbcust-login',
  templateUrl: './login.component.html',
  styleUrls: ['login.component.scss'],
  providers: [NbLoginComponent, NbToastrService]
})
export class LoginComponent implements OnInit {
  loading = false;
  submitted = false;
  login_enable=true;
  returnUrl: string;
  error = '';

  protected service: NbAuthService;
  protected options: {};
  redirectDelay: number = 500;
  showMessages: any;
  strategy: string;
  errors: string[];
  messages: string[];
  user: any;
  rememberMe: boolean;  
  constructor(private http:HttpClient,private route: ActivatedRoute, private router: Router, private authenticationService: AuthenticationService, private nblogin: NbLoginComponent, private toastrService: NbToastrService) {
    this.redirectDelay = nblogin.redirectDelay;
    this.showMessages = nblogin.showMessages;
    this.strategy = nblogin.strategy;
    this.errors = nblogin.errors;
    this.messages = nblogin.messages;
    this.user = nblogin.user;
    this.rememberMe = nblogin.rememberMe;
  }

  getConfigValue(key: string): any {
    return this.nblogin.getConfigValue(key);
  }


  ngOnInit() {
    // reset login status
    //this.authenticationService.logout();    
    // get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  // convenience getter for easy access to form fields
  onSubmit() {
    if(this.user.name.trim() && this.user.password.trim() ){
    this.login_enable=false;
    this.submitted = true;
    this.loading = true;
    this.authenticationService.login(this.user.name.trim(), this.user.password.trim()).pipe(first()).subscribe(data => {   
      this.user.password="";
      this.login_enable=true;   
      if (data.requires2FA) {
        this.router.navigate(['/auth/2fa']);
      } else {
        LocalS.saveUser(data)
        // Proceed to normal login if 2FA not required
        this.router.navigate(['/pages/single-page']);
      }
      // this.router.navigate(['/pages/single-page']);
    }, err => {       
        this.user.password="";
        this.toastrService.danger(err.error.message, "Login " + err.statusText, { icon: 'person', destroyByClick: true, duration: 5000, limit: 3 });
        this.loading = false;
        this.login_enable=true;
        this.router.navigate([this.returnUrl]);
    });
   }
  }
}
