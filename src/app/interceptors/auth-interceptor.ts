import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  let signin_token = localStorage.getItem('token');
  if (signin_token) {
    req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${signin_token}`
        }
    });
    console.log(signin_token);
  }
  return next(req);
};
