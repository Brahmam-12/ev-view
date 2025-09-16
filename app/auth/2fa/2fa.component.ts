import { AfterViewInit, Component, ElementRef, ViewChild } from "@angular/core";
import { AuthenticationService } from "../services";
import { Router } from "@angular/router";
import { LocalS } from "../utils/Locstorage";
import { NgForm, NgModel } from "@angular/forms";
import { NbToastrService } from "@nebular/theme";

@Component({
    selector: 'app-2fa',
    templateUrl: './2fa.component.html',
    styleUrls: ['2fa.component.scss'],
})


export class TwoFAComponent implements AfterViewInit {

    token: any
    data: any
    errorMessage: string = '';
    twoFACode: string = '';
    verifying: boolean = false;
    remainingAttempts: number = 5;
    isLocked: boolean = false;
    lockoutTimeRemaining: number = 0; // in minute

    @ViewChild('codeInput') codeInputElement!: ElementRef;

    constructor(private authService: AuthenticationService, private router: Router, private toastr: NbToastrService){
        this.authService.tempTokenSubject.subscribe(val=>{
            if(val != '' && val != null && val != undefined ){
                this.token = val
            }else{
                this.router.navigate(['/auth/login'])
            }
        })
        this.data = this.authService.tempUserData
    }

    ngAfterViewInit(): void {
        setTimeout(() => {
          this.codeInputElement.nativeElement.focus();
        });
    }

    getInputStatus(form: NgForm, input: NgModel): string {
      if (this.isLocked) {
        return 'warning';
      }
      if ((form.submitted || input.touched) && input.invalid) {
        return 'danger';
      }
      if (input.valid && this.twoFACode.length === 6) {
        return 'success';
      }
      return 'basic';
    }

    onVerify2FA() {
      if (!this.twoFACode || this.twoFACode.length < 6) {
        this.errorMessage = 'Please enter a valid 6-digit code';
        return;
      }
      
      this.verifying = true;
      this.errorMessage = '';
      
      this.authService.verify2faCode(this.twoFACode, this.data.user_id).subscribe({
        next: (res) => {
          LocalS.saveUser(this.data);
          this.authService.tempUserData = null
          this.router.navigate(['/pages/single-page']);
          this.verifying = false
        },
        error: (error) => {
          this.verifying = false;
          
          if (error.status === 401) {
            // Invalid OTP but account not locked
            this.errorMessage = error.error.message || 'Invalid verification code';
            this.remainingAttempts = error.error.remainingAttempts || 0;
          } 
          else if (error.status === 403) {
            // Account locked
            this.isLocked = true;
            this.errorMessage = error.error.message || 'Account locked due to too many failed attempts';
            
            // Calculate remaining lockout time if available
            if (error.error.lockedUntil) {
              const lockoutUntil = new Date(error.error.lockedUntil);
              const now = new Date();
              this.lockoutTimeRemaining = Math.ceil(
                (lockoutUntil.getTime() - now.getTime()) / (1000 * 60)
              );
            }
            

            // Optionally redirect back to login after a delay
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 5000);
          } 
          else {
            // Other errors
            this.errorMessage = error.error.message || 'An unexpected error occurred';
          }
          this.verifying = false;
        }
      });
  }
}
