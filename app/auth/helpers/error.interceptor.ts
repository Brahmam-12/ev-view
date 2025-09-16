import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { HeaderComponent } from '../../@theme/components';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(private header: HeaderComponent) { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(catchError((error: HttpErrorResponse) => {
      let errorMessage = '';
      if (error.error instanceof ErrorEvent) {
        // client-side error
        errorMessage = `Error: ${error.error.message}`;
      } else {
        // server-side error
        errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
        if (error != null && error.status != null && error.status == 401) {
          if (!request.url.includes('/fp/api/v1/tfaverify')) {
            this.header.logout();
          }
        }
      }

      return throwError(error);
    }));
  }
}
