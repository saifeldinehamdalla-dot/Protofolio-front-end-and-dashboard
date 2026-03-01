import { HttpInterceptorFn } from '@angular/common/http';
import { API_URL } from '../../config';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  // Add API URL if not already present
  const apiReq = req.url.startsWith('http')
    ? req
    : req.clone({ url: `${API_URL}${req.url}` });

  return next(apiReq);
};
