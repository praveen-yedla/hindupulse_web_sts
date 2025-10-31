import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { URL } from '../constants';


@Injectable({
  providedIn: 'root'
})
export class StateService {

  constructor(private httpClient: HttpClient) { }



  GetStateNews(query: string, languageId: string): Observable<any> {
    return this.httpClient.get<any>(`${URL}search_news_by_location/?location=${query}&language=${languageId}`);
  }


  



}
