
import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { PhotoadComponent } from '../photoad/photoad.component';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { NewsService } from '../services/news.service';
import { AddSpaceComponent } from '../add-space/add-space.component';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { Router } from '@angular/router';
import { NewsComponent } from '../news/news.component';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { OutlookserviceService } from '../services/outlookservice.service';
import { HttpHeaders } from '@angular/common/http';
import { LoginComponent } from '../login/login.component';
import { MemberProfileComponent } from '../member-profile/member-profile.component';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from '../services/auth.service';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";
import { OutlookAdsService } from '../services/outlook-ads.service';


@Component({
  selector: 'app-outlook',
  standalone: true,
  imports: [CommonModule,PhotoadComponent,AddspacerightComponent,AddSpaceComponent,NewsComponent,FormsModule,ReactiveFormsModule,NgxSpinnerModule ],
  templateUrl: './outlook.component.html',
  styleUrl: './outlook.component.css'
})
export class OutlookComponent {
  leaders: any[] = [];
  userId:any;
  commentForm!: FormGroup;
  comments: any[] = [];
  articleId:any;
  newComment:any;

  categoryId : any;
  newscategories:any;
  sub_category_name: any;
  newsdata: any;
  stateData:any;
  category:any;
  constructor(private newsService: NewsService,private sanitizer: DomSanitizer,private route:ActivatedRoute,private router :Router,private fb:FormBuilder,private outlookservice: OutlookserviceService,public dialog: MatDialog,public authservice:AuthService,private activatedRoute: ActivatedRoute,private outlookadservice:OutlookAdsService) { }

  ngOnInit(): void {
    this.userId = localStorage.getItem('user_id') || '';
    this.initCarousel();
    this.getLeaders();
    this.getorganization();
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.categoryId = params.get('id');
        console.log("aaaaaaaaaaaaaaaaaaaaaaaaa",this.categoryId)
        // this.fetchSubcategorie(this.categoryId);
        
    });
    this.bannerimages(this.categoryId);
    this.fetchNews(this.categoryId);
    this.loadComments();
    // this.category = this.outlookadservice.getCategoryById(this.categoryId);

  }

  
  private initCarousel(): void {
    const newsCarouselElement = document.querySelector('#newsCarousel');
  

    if (newsCarouselElement) {
      // @ts-ignore
      new bootstrap.Carousel(newsCarouselElement, {
        interval: 2000,
        ride: 'carousel'
        
      });
    }

  }
  
  // fetchSubcategorie(id : any): void {
  //   this.newsService.GetSubCategories(id).subscribe(
  //     data => {
  //       this.newscategories = data.results;
  //       this.newscategories.sort((a: any, b: any) => a.name.localeCompare(b.name));
  //     }
  //   );
  // }

  getLeaders(): void {
  this.outlookservice.getorganization().subscribe(
    (data) => {
      this.leaders = [
        ...data.result.Leader,
       
      ];
      console.log("Organizations Data: ", this.leaders);
    },
    (error) => {
      console.error('Error fetching organizations:', error);
    }
  );
}


  
  images: any[] = []; 
  videos:any;


  bannerimages(id:any): void {
    this.outlookservice.getmedia(id).subscribe(
      (data) => {
        this.images = data.results;
        this.videos = data.results.map((result:any) => result.media).flat();
        console.log("all videos", this.videos);
        
        // this.videos = data.results[0].media;
        this.convertToEmbedUrl(this.videos);
        console.log("videosssssssssssssssss",this.videos)
        this.sub_category_name = data.results[0].other_category.name
        console.log("sub_category_name",this.sub_category_name)
        console.log("imagesssssssssssssssssssssss",this.images)
      },
      (error) => {
        console.error('Error fetching leaders:', error);
      }
    );
  }


  
  
  sanitizedVideos: SafeResourceUrl[] = [];
  convertToEmbedUrl(videoUrls: string[]): void {
    this.sanitizedVideos = videoUrls.map((url) => {
      let embedUrl = url;

      if (url.includes('youtu.be')) {
        const videoId = url.split('/').pop();
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
      } else if (url.includes('youtube.com/watch')) {
        const videoId = new URLSearchParams(new URL(url).search).get('v');
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
      }

      return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
    });
  }
  
  organizations: Record<string, any[]> = {}; 


getorganization(): void {
  this.outlookservice.getorganization().subscribe(
    (data) => {
      
      const result = data.result;
      delete result.Leader; 
      this.organizations = result; 
      console.log("Filtered Organizations:", this.organizations);
    },
    (error) => {
      console.error('Error fetching organizations:', error);
    }
  );
}


fetchNews(categoryId:any) {
  console.log('outlookdata')
  this.outlookservice.getNewsBySub_cat(categoryId).subscribe(data => {
    this.newsdata = data.results
    console.log("newsdata",this.newsdata)
    
    
    console.log(this.newsdata[0].category_id.name,"this.newsdata.category.name")
   
  }, error => {
    console.error('Error fetching news', error);
   
  });
}


  currentUrl = window.location.href;
  shareNews() {
    if (navigator.share) {
      navigator.share({
        title: 'Check this out!',
        text: 'BangladeshStopHate',
        url: this.currentUrl,
      })
      .then(() => console.log('Successful share'))
      .catch((error) => console.log('Error sharing:', error));
    } else {
      alert('Share not supported on this browser. Copy the link manually.');
    }
  }
  

  getSafeUrl(url: string): SafeResourceUrl {
    const videoId = this.extractVideoId(url);
    const embedUrl = `https://www.youtube.com/embed/${videoId}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }

  extractVideoId(url: string): string {
    // Extract video ID from the URL
    const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/]+\/[^\/]+\/|(?:v|e(?:mbed)?)\/?|(?:watch\?v=))|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : '';
  }


  organization_navigate() {
    this.router.navigate(['/organizations']);  
  }
 

  leaders_navigate(){
    this.router.navigate(['/leaders']); 
  }


  selectedCategoryId: string | null = null;

  // navigateToCategoryDetail(categoryId: string): void {
  //   this.selectedCategoryId = categoryId;
  //   console.log("selectedcategory",this.selectedCategoryId)
  //   if (this.selectedCategoryId === this.categoryId) {
  //     this.fetchSubcategories();
  //     console.log("fetch subcategories", this.fetchSubcategories)
  //   }
  // }

  // fetchSubcategories(): void {
  //   this.newsService.GetallsubCategories().subscribe(
  //     data => {
  //       this.newscategories = data.results;
  //       console.log(this.newscategories,'jhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhjhd')
  //     }
  //   );
  // }
  
  
  
  // postComment(): void {
  //   console.log("vvvvvvvvvvvvv")
  //   const userId = localStorage.getItem('user_id')
  //   if (!userId) {
  //     this.openLoginDialog();
  //     return;
  //   }
  
  //   if (!this.userId) {
  //     this.openAnotherFormDialog(); 
  //     return; 
  //   }
  
  //   if (this.newComment.trim() && this.categoryId) {
  //     const comment = {
  //       news: this.categoryId,
  //       body: this.newComment,
  //       user: this.userId
  //     };
  
  //     const token = this.authservice.getToken();
  
  //     if (!token) {
  //       console.error('No authentication token found.');
  //       this.openLoginDialog(); 
  //       return;
  //     }
  
  //     console.log('Posting Comment:', comment); 
  
  //     this.outlookservice.postoutlookcomments(comment, token).subscribe(
  //       (newComment: any) => {
  //         console.log('New comment posted:', newComment); 
  //         this.comments.push(newComment); 
  //         this.newComment = ''; 
  //         this.loadComments(); 
  //       },
  //       (error) => {
  //         console.error('Error posting comment:', error);
          
         
  //         if (error.status === 401) {
  //           console.error('Unauthorized: Authentication token is missing or invalid.');
  //           this.openLoginDialog(); 
  //         } else if (error.status === 403) {
           
  //           console.error('User is not a member.');
  //           this.openAnotherFormDialog(); 
  //         }
  //       }
  //     );
  //   } else {
  //     console.error('Article ID or comment is missing.');
  //   }
  // }


  postComment(): void {
    const userId = localStorage.getItem('user');
    const token = localStorage.getItem('token');
  
    if (!userId || !token) {
      console.error('User is not logged in or token is missing.');
      this.openLoginDialog(); 
      return;
    }
  
    if (!userId || !token) {
      console.error('Profile is incomplete.');
      this.openAnotherFormDialog(); 
      return;
    }
  
    if (!this.categoryId) {
      console.error('Article ID is missing.');
      return;
    }
  
    if (!this.newComment.trim()) {
      console.error('Comment cannot be empty.');
      return;
    }
  
    const comment = {
      news: this.categoryId,
      body: this.newComment.trim(),
      user:localStorage.getItem('user'),
      // user: this.userId
    };
  
    console.log('Posting comment:', comment);
  
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  
    this.outlookservice.postoutlookcomments(comment).subscribe(
      (response: any) => {
        console.log('Comment posted successfully:', response);
        this.comments.push(response);
        this.newComment = ''; 
        this.loadComments(); 
      },
      (error) => {
        console.error('Error posting comment:', error);
  
        if (error.status === 401) {
          console.error('Unauthorized: Token is invalid or expired.');
          this.openLoginDialog(); 
        } else if (error.status === 403) {
          console.error('User is not a member.');
          this.openAnotherFormDialog(); 
        } else {
          console.error('Unexpected error occurred.');
        }
      }
    );
  }
  

  
  openLoginDialog(): void {
    const dialogRef = this.dialog.open(LoginComponent, {});
    dialogRef.afterClosed().subscribe(result => {
      if (result === 'success') {
        this.userId = localStorage.getItem('user_id') || '';
      } 
    });
  }

  openAnotherFormDialog(): void {
    const dialogRef = this.dialog.open(MemberProfileComponent, {
      data: { userId: this.userId }
    });
  
    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog closed:', result);
    });
  }
  
  loadComments(): void {
    console.log("loadcomments")
    if (this.categoryId) {
      this.outlookservice.getnewsoutlookComments(this.categoryId).subscribe((comments: any) => {
        this.comments = comments.results;
      }, error => {
        console.error('Error fetching comments:', error);
      });
    } else {
      console.error("Article ID is not available for loading comments.");
    }
  }
 
  toggleReply(commentId: string): void {
    const comment = this.comments.find(comment => comment._id === commentId);
    if (comment) {
      comment.showReplyForm = !comment.showReplyForm;
      if (comment.showReplyForm) {
        comment.replyBody = ''; 
      }
    }
  }

  // postReply(commentId: string, replyBody: string): void {
  //   const userId = localStorage.getItem('user');
  //   const token = localStorage.getItem('token');
  
  //   if (!userId || !token) {
  //     console.error('User is not logged in or token is missing.');
  //     this.openLoginDialog(); 
  //     return;
  //   }
  
  //   if (!userId || !token) {
  //     console.error('Profile is incomplete.');
  //     this.openAnotherFormDialog(); 
  //     return;
  //   }
  
  //   if (replyBody.trim()) {
  //     const reply = {
  //       news: this.categoryId,
  //       body: replyBody,
  //       user: this.userId,
  //       parent: commentId
  //     };
    
  
  //     if (!token) {
  //       console.error('No authentication token found. Please log in.');
  //       this.openLoginDialog(); 
  //       return;
  //     }
  
  //     this.outlookservice.postoutlookcomments(reply,token).subscribe(
  //       (newReply: any) => {
  //         const commentIndex = this.comments.findIndex(comment => comment._id === commentId);
          
  //         if (commentIndex !== -1) {
  //           if (!this.comments[commentIndex].replies) {
  //             this.comments[commentIndex].replies = [];
  //           }
  //           this.comments[commentIndex].replies.push(newReply);
  //           this.comments[commentIndex].showReplyForm = false; 
  //         }
  //         // this.sharedservice.fetchProfileUpdate();
          
  //       },
  //       error => {
  //         console.error('Error posting reply:', error);
  //       }
  //     );
  //   }
  // }


  isLoggedIn(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  


  postReply(commentId: string, replyBody: string): void {
    const userId = localStorage.getItem('user');
    const token = localStorage.getItem('token');
  
    if (!userId || !token) {
      console.error('User is not logged in or token is missing.');
      this.openLoginDialog(); 
      return;
    }
  
    if (!userId || !token) {
      console.error('Profile is incomplete.');
      this.openAnotherFormDialog(); 
      return;
    }
  
    if (replyBody.trim()) {
      const reply = {
        news: this.categoryId,
        body: replyBody,
        user:localStorage.getItem('user'),
        // user: this.userId,
        parent: commentId
      };
      // this.sharedservice.fetchProfileUpdate();
  
      if (!token) {
        console.error('No authentication token found. Please log in.');
        this.openLoginDialog(); 
        return;
      }
  
      this.outlookservice.postoutlookcomments(reply).subscribe(
        (newReply: any) => {
          const commentIndex = this.comments.findIndex(comment => comment._id === commentId);
          
          if (commentIndex !== -1) {
            if (!this.comments[commentIndex].replies) {
              this.comments[commentIndex].replies = [];
            }
            this.comments[commentIndex].replies.push(newReply);
            this.comments[commentIndex].showReplyForm = false; 
          }
          // this.sharedservice.fetchProfileUpdate();
          
        },
        error => {
          console.error('Error posting reply:', error);
        }
      );
    }
  }
  
  likeComment(commentId: string): void {
    if (!this.isLoggedIn()) {
      this.openLoginDialog();
      return;
    }
  
    this.outlookservice.outlooklikeComment(commentId).subscribe((response: any) => {
      const comment = this.comments.find(c => c._id === commentId);
      if (comment) {
        comment.likes = response.likes; 
        // this.sharedservice.fetchloadComments();
      }
    }, error => {
      console.error('Error liking comment:', error);
    });
  }
  
  dislikeComment(commentId: string): void {
    if (!this.isLoggedIn()) {
      this.openLoginDialog();
      return;
    }
  
    this.outlookservice.outlookdislikeComment(commentId).subscribe((response: any) => {
      const comment = this.comments.find(c => c._id === commentId);
      if (comment) {
        comment.dislikes = response.dislikes; 
        // this.sharedservice.fetchloadComments();
      }
    }, error => {
      console.error('Error disliking comment:', error);
    });
  }
  

  readMore(news: any): void {
    news.showContent = !news.showContent;
    const visitedNews = this.newsService.visitedNews.find(item => item._id === news._id);
    if (visitedNews) {
      visitedNews.visited = true;
    } else {
      this.newsService.visitedNews.push({ _id: news._id, visited: true });
    }
    this.router.navigate(['/latestnewsreadmore', news._id], { state: { data: news } });
  }

  handleImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = '../../assets/images/modi1.jpeg';
  }

  
isSmallDevice(): boolean {
  return window.innerWidth < 768; // Example breakpoint for small devices
}

showComments: boolean = false;
toggleComments(): void {
  this.showComments = !this.showComments;
}
  
trackByIndex(index: number, item: any): number {
  return index;
}
  
}



