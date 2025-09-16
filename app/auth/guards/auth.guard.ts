import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { LocalS } from '../utils/Locstorage';
//import { User } from '../models';

// Class Responsible for handling Authorization based on role configured for the user.
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(private router: Router) { }

  canActivate(routeSnapshot: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    let apiKey = LocalS.getToken();
    if (apiKey == null || apiKey == "") {
      this.router.navigate(['/auth/login']);
      return false;
    } else {
      let role = LocalS.getRole();
      if (routeSnapshot.data.roles && routeSnapshot.data.roles.some(roles => roles == role)) {
        // role authorised so redirect to requested page
        return true;
      } else {
        this.router.navigate(['/pages/monitoring']);
        return false;
      }
    }
  }
}
