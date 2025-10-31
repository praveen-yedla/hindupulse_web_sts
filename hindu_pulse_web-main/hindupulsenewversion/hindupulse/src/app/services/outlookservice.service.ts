// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class OutlookserviceService {

//   constructor() { }
// }

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient,HttpHeaders,HttpParams  } from '@angular/common/http';
import { URL } from '../constants';
// import { BASE_URL } from '../constants';
import { DateFilter } from '../date-filter.enum';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class OutlookserviceService {
  constructor(private httpClient: HttpClient) { 
  }



  // postoutlookcomments(comment: any,token: string): Observable<any> {
  //   const headers = new HttpHeaders({
  //     'Content-Type': 'application/json',
  //      'Authorization': `Bearer ${token}`
     
  //   });
   
  //   return this.httpClient.post(URL+'outlook_comment/', comment, { headers });
  // }
  

  postoutlookcomments(training: any): Observable<any> {
    const token = localStorage.getItem('token'); 
    if (!token) {
      throw new Error('No access token found');
    }
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    });
    
    return this.httpClient.post(URL + "outlook_comment/", training, { headers });
  }


  outlooklikeComment(commentId: string): Observable<any> {
    return this.httpClient.post<any>(URL+`outlook_comments_like/${commentId}`+'/', {});
   
  }
  
  outlookdislikeComment(commentId: string): Observable<any> {
    return this.httpClient.post<any>(URL+`outlook_comments_dislike/${commentId}`+'/',{});
  }
  

  getnewsoutlookComments(id: any): Observable<any> {
    return this.httpClient.get(`${URL}outlook_GetCommentById_InputView/?news=${id}`);
  }


  getmedia(id: any): Observable<any> {
    return this.httpClient.get(`${URL}Media_GetItemByfield_InputView/?other_category=${id}`);
  }

  getorganization():Observable<any>{
    return this.httpClient.get(URL+"latest_organizations/");
  }

  getNewsBySub_cat( _id:any,): Observable<any> {
    return this.httpClient.get(URL+"news-category-filter/?category_id="+_id)
    
  }
}
