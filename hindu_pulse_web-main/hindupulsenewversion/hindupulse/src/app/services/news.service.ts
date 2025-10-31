import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient,HttpHeaders,HttpParams  } from '@angular/common/http';
import { URL } from '../constants';
// import { BASE_URL } from '../constants';
import { DateFilter } from '../date-filter.enum';
import { BehaviorSubject } from 'rxjs';
import { MemberProfileComponent } from '../member-profile/member-profile.component';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../login/login.component';

@Injectable({
  providedIn: 'root'
})
export class NewsService {

  URL = ""
  loginValue= false;

 
  visitedNews:any[]=[];
  constructor(private httpClient: HttpClient,private dialog:MatDialog) { 
  }

  isMemberIn = false

  isMemberUser() {
    return this.isMemberIn;
  }
////////////////////////////////////////////////  login endpoint //////////////////

data = null;
Register(data:any): Observable<any> {

  return this.httpClient.post(URL+"register/", data);
}




VerifyOtp(data: any): Observable<any> {
  return this.httpClient.post(URL+'login/', data);
}



ResendOtp(data: any): Observable<any> {
  return this.httpClient.post(URL+'resendotp/', data);
}


  
  //////////////////////////////////////////////home page endpoint ///////////////////////


  GetLatestNews(languageId: string): Observable<any> {
    // const endpoint = `${URL}latest_news/?language=${languageId}`;
    const endpoint = `${URL}latest_news/`;
    return this.httpClient.get(endpoint);
  }
  
  getLatestArticles(): Observable<any> {
    return this.httpClient.get(URL+'latest_articles/');
  }



  ///////////////////////////////////////////// category,sub categorys,languages//////////////////////

  GetallCategories():Observable<any>{
    return this.httpClient.get(URL+"category/")
    
  }

  
  GetallsubCategories():Observable<any>{
    return this.httpClient.get(URL+"sub_category/")
    
  }

  Getalllanguages():Observable<any>{
    return this.httpClient.get(URL+"language/")
    
  }

  /////////////////////////////////////////////Addnews//////////////////////////(newscategeorypostform--component)

  newspost(newsdata: any, token: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.httpClient.post(URL+"add_news/", newsdata, { headers });
  }

  addnews(training: any): Observable<any> {
    const token = localStorage.getItem('token'); 
    if (!token) {
      throw new Error('No access token found');
    }
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    });
    
    return this.httpClient.post(URL + "add_news/", training, { headers });
  }
  


  updateProfile(profileData: FormData, token: string,id: string): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.httpClient.put(URL+'profile/'+id+'/', profileData, { headers });

  }
  
  memberupdate(memberData: any, userId: any): Observable<any> {
    const url = `${URL}profile/`+userId+'/';
    const data = { ...memberData,  };
  
    return this.httpClient.put(url, data);
  }

  editNews(newsId: any,  newsData: any): Observable<any> {
    return this.httpClient.put(URL+"edit_news/" + newsId +"/" , newsData);
  }
  
  
  GetNewsId(id : any):Observable<any>{
    return this.httpClient.get(URL+"news/"+ id + "/");
  }
  

//////////////////////////////////////////////fetch_subcategegeory_news///////////

GetSubCategories(id : any):Observable<any>{
  return this.httpClient.get(URL+"sub_category_by_id/"+ id + "/");
}

//////////////////////////////////newspapaer endpoint//////////////////

Getallnews():Observable<any>{
  return this.httpClient.get(URL+"news/");
  
}



getNewsByDatewithqueryparams(dateFilter: DateFilter, specificDate?: string, _id?: string, subCategoryId?: string, languageId?: string, page: number = 1, pageSize: number = 100000): Observable<any> {
  let endpoint = URL + 'news-category-filter/';
  let params = '';

  switch (dateFilter) {
    case DateFilter.Today:
      params = 'today';
      break;
    case DateFilter.Yesterday:
      params = 'yesterday';
      break;
    case DateFilter.WeekAgo:
      params = '1 week ago';
      break;
    case DateFilter.TwoWeeksAgo:
      params = '2 weeks ago';
      break;
    case DateFilter.ThreeWeeksAgo:
      params = '3 weeks ago';
      break;
    case DateFilter.ThisMonth:
      params = 'this month';
      break;
    case DateFilter.LastMonth:
      params = 'last month';
      break;
    case DateFilter.TwoMonthsAgo:
      params = '2 months ago';
      break;
    case DateFilter.ThreeMonthsAgo:
      params = '3 months ago';
      break;
    case DateFilter.DatePicker:
      if (specificDate) {
        params = specificDate;
      }
      break;
    default:
      break;
  }

  if (_id) {
    endpoint += `?category_id=${_id}`;
  }

  if (subCategoryId) {
    endpoint += `&news_sub_category_id=${subCategoryId}`;
  }

  if (dateFilter !== DateFilter.DatePicker && params) {
    endpoint += `&created_at=${params}`;
  } else if (specificDate) {
    endpoint += `&created_at=${specificDate}`;
  }

  // if (languageId) {
  //   endpoint += `&language=${languageId}`;
  // }

  endpoint += `&page=${page}&page_size=${pageSize}`;

  return this.httpClient.get(endpoint);
}

getNewsByDate(
  dateFilter: DateFilter,
  specificDate?: string,
  categoryId?: string,
  subCategoryId?: string,
  languageId?: string,
  page: number = 1,
  pageSize: number = 100000
): Observable<any> {
  let endpoint = URL + 'news-category-filter/';
  
  // Append query parameters dynamically
  let params: string[] = [];
  
  // if (languageId) {
  //   params.push(`language=${languageId}`);
  // }

  if (categoryId) {
    params.push(`category_id=${categoryId}`);
  }

  // if (subCategoryId) {
  //   params.push(`news_sub_category_id=${subCategoryId}`);
  // }

  params.push(`page=${page}`);
  params.push(`page_size=${pageSize}`);

  if (params.length > 0) {
    endpoint += '?' + params.join('&');  // Join all params with '&' and add to URL
  }

  return this.httpClient.get(endpoint);
}



getothersubCategoryData(
  dateFilter: DateFilter,
  specificDate?: string,
  id?: string,
  languageId?: string, // Add languageId as an optional parameter
  page: number = 1,
  pageSize: number = 1000
): Observable<any> {
  let endpoint = URL + 'news-category-filter/?news_sub_category_id=' + id;

  // if (languageId) {
  //   endpoint += `&language=${languageId}`; // Add languageId to the endpoint
  // }

  endpoint += `&page=${page}&page_size=${pageSize}`;

  return this.httpClient.get(endpoint);
}


getothersubCategoryDatawithqueryparams(
  dateFilter: DateFilter, 
  specificDate?: string, 
  id?: string, 
  languageId?: string, // Add languageId as an optional parameter
  page: number = 1, 
  pageSize: number = 1000
): Observable<any> {
  let endpoint = URL + 'news-category-filter/?news_sub_category_id=' + id;

  let params = '';
  switch (dateFilter) {
    case DateFilter.Today:
      params = 'today';
      break;
    case DateFilter.Yesterday:
      params = 'yesterday';
      break;
    case DateFilter.WeekAgo:
      params = '1 week ago';
      break;
    case DateFilter.TwoWeeksAgo:
      params = '2 weeks ago';
      break;
    case DateFilter.ThreeWeeksAgo:
      params = '3 weeks ago';
      break;
    case DateFilter.ThisMonth:
      params = 'this month';
      break;
    case DateFilter.LastMonth:
      params = 'last month';
      break;
    case DateFilter.TwoMonthsAgo:
      params = '2 months ago';
      break;
    case DateFilter.ThreeMonthsAgo:
      params = '3 months ago';
      break;

    case DateFilter.DatePicker:
      if (specificDate) {
        params = specificDate;
      }
      break;
    default:
      break;
  }

  // If languageId is provided, append it to the endpoint
  // if (languageId) {
  //   endpoint += `&language=${languageId}`;
  // }

  // Add the created_at filter based on the dateFilter
  if (dateFilter !== DateFilter.DatePicker && params) {
    endpoint += `&created_at=${params}`;
  } else if (specificDate) {
    endpoint += `&created_at=${specificDate}`;
  }

  // Add pagination parameters
  endpoint += `&page=${page}&page_size=${pageSize}`;

  // Make the HTTP request with the updated endpoint
  return this.httpClient.get(endpoint);
}

Getprofile(id:any):Observable<any>{
  return this.httpClient.get(URL+"profile_get_by_id/"+ id + "/");
}

updateProfiledata(userId: string, profileData: any): Observable<any> {
  return this.httpClient.put<any>(URL+`profile/${userId}/`, profileData);
}



private selectedFilterSubject = new BehaviorSubject<DateFilter>(DateFilter.Today);
  private selectedDateSubject = new BehaviorSubject<string>('');

  selectedFilter$ = this.selectedFilterSubject.asObservable();
  selectedDate$ = this.selectedDateSubject.asObservable();

  setSelectedFilter(filter: DateFilter) {
    this.selectedFilterSubject.next(filter);
  }

  getSelectedFilter(): DateFilter {
    return this.selectedFilterSubject.value;
  }

  setSelectedDate(date: string) {
    this.selectedDateSubject.next(date);
  }

  
  getSelectedDate(): string {
    return this.selectedDateSubject.value;
  }

  resetFilters() {
    this.selectedFilterSubject.next(DateFilter.Today);
    this.selectedDateSubject.next(''); 
  }
  


  


  postComment(comment: any,token: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
   
    return this.httpClient.post(URL+'comment/', comment, { headers });
  }



  getComments(id:any): Observable<any> {
    return this.httpClient.get(URL+'GetCommentById_InputView/?articles='+id)
  }



  Addarticle(training: any): Observable<any> {
    const token = localStorage.getItem('token'); 
    if (!token) {
      throw new Error('No access token found');
    }
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    });
    
    return this.httpClient.post(URL + "add_article/", training, { headers });
  }

  Addarticleauthor(training: any): Observable<any> {
    const token = localStorage.getItem('token'); 
    if (!token) {
      throw new Error('No access token found');
    }
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    });
    
    return this.httpClient.post(URL + "add_article_profile/", training, { headers });
  }


  postnewsComment(training: any): Observable<any> {
    const token = localStorage.getItem('token'); 
    if (!token) {
      throw new Error('No access token found');
    }
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    });
    
    return this.httpClient.post(URL + "news_comment/", training, { headers });
  }


 

  editArticle(id: any, newsData: any): Observable<any> {
    return this.httpClient.put(URL+"edit_article/" + id+'/'  , newsData);
  }
  
  
  GetArticleId(id : any):Observable<any>{
    return this.httpClient.get(URL+"article/"+ id +'/' );
  }


  articlecategeories():Observable<any>{
    return this.httpClient.get(URL+"article_category/")
    
  }



  getArticles(year?: string | null, categoryId?: string, authorId?: string, page: number = 1, pageSize: number = 100000): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('page_size', pageSize.toString());
  
    if (year) {
      params = params.set('date', year);
    }
    if (categoryId) {
      params = params.set('category_id', categoryId);
    }
    if (authorId) {
      params = params.set('article_user', authorId);
    }
  
    return this.httpClient.get(URL+`articles-filter/`, { params });
  }
  



  getAllAuthors():Observable<any>{
    return this.httpClient.get(URL+"get_author_name/")
  }

  getAllAuthorsByAddAuthor():Observable<any>{
    return this.httpClient.get(URL+"get_all_author_name/")
  }

  authorprofilegetbyid(id:any){
    return this.httpClient.get(URL+'article_profile/'+id + "/")
  }



  likeComment(commentId: string): Observable<any> {
    return this.httpClient.post<any>(URL+`comments_like/${commentId}`+'/', {});
  }
  
  dislikeComment(commentId: string): Observable<any> {
    return this.httpClient.post<any>(URL+`comments_dislike/${commentId}`+'/',{});
  }




//   getNewsById(id: string, languageId: string): Observable<any> {
//     const endpoint = `${URL}news-category-filter/?_id=${id}&language=${languageId}`;
//     return this.httpClient.get(endpoint);
// }

getNewsById(id: string): Observable<any> {
  return this.httpClient.get<any>(URL+`news/${id}`+'/');
}


  getnewsComments(id:any): Observable<any> {
    return this.httpClient.get(URL+'GetNewsCommentById_InputView/?news='+id)
  }
  
  likenewsComment(commentId: string): Observable<any> {
    return this.httpClient.post<any>(URL+`news_comments_like/${commentId}`+'/', {});
  }
  
  dislikenewsComment(commentId: string): Observable<any> {
    return this.httpClient.post<any>(URL+`news_comments_dislike/${commentId}`+'/',{});
  }
 



  // searchNews(query: string): Observable<any> {
 

  //   return this.httpClient.get(URL+`search_news/?search=${query}`);
  // }


  searchNews(query: string, languageId: string): Observable<any> {
    return this.httpClient.get<any>(`${URL}search_news/?search=${query}&language=${languageId}`);
  }

  getArticleById(id: string): Observable<any> {
    return this.httpClient.get<any>(URL+`article/${id}`+'/');
  }

  showMemberModal(): void {
    this.openmemberDialog();
  }



  openmemberDialog(): void {
    console.log('sssssssssss');
    const dialogRef = this.dialog.open(MemberProfileComponent, {
      data: { displayName: 'signup' },
      autoFocus: false,
      backdropClass: 'dialog-backdrop',
    });
  
    dialogRef.afterClosed().subscribe(() => {
    });
  }


  showLoginModal(): void {
    this.openSignupDialog();
  }

  openSignupDialog(): void {
    const dialogRef = this.dialog.open(LoginComponent, {
      data: { displayName: 'signup' },
      autoFocus: false,
      backdropClass: 'dialog-backdrop',
    });

    dialogRef.afterClosed().subscribe(() => {

    });
  }


  private defaultLanguageId = '88aff31a-23c4-11ef-85c8-00e04ca50182';  
  private selectedLanguage = new BehaviorSubject<string | null>(this.defaultLanguageId); 
  

  setLanguage(languageId: string) {
    this.selectedLanguage.next(languageId);  
  }
  
  getLanguage() {
    return this.selectedLanguage.asObservable();  
  }

  
  getLatestNewsByState(languageId: string): Observable<any> {
    // return this.httpClient.get<any>(`${URL}latest-news-by-state/?language=${languageId}`);
    return this.httpClient.get<any>(`${URL}latest-news-by-state/`);
  }
  





}