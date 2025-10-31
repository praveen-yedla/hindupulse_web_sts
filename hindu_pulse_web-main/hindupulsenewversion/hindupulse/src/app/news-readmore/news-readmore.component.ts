import { Component,Input} from '@angular/core';
import { HostListener} from '@angular/core';
import { Router,ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AddSpaceComponent } from '../add-space/add-space.component';
// import { WorldNewsComponent } from '../world-news/world-news.component';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { PhotoadComponent } from '../photoad/photoad.component';
import { NewsComponent } from '../news/news.component';
import { jsPDF } from 'jspdf';
import { LoginComponent } from '../login/login.component';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MemberProfileComponent } from '../member-profile/member-profile.component';
import html2canvas from 'html2canvas';
import { HttpHeaders } from '@angular/common/http';
import { NewsService } from '../services/news.service';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { SharedService } from '../shared.service';
import { ElementRef, ViewChild } from '@angular/core';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";


@Component({
  selector: 'app-news-readmore',
  standalone: true,
  imports: [CommonModule,AddSpaceComponent,NewsComponent,AddspacerightComponent,PhotoadComponent,FormsModule,
    NgxSpinnerModule
  ],
  templateUrl: './news-readmore.component.html',
  styleUrl: './news-readmore.component.css'
})
export class NewsReadmoreComponent {
  public responsiveHeight: any;
  selectedLanguageId: string | null = null;
  errorMessage: string | null = null;

  @ViewChild('commentInput') commentInput!: ElementRef;

cardData: any;

constructor(
  private router: Router,
  private route: ActivatedRoute,
  public dialog: MatDialog,
  private authService:AuthService,
  private newsService: NewsService,
  private sharedservice:SharedService,
  private spinner: NgxSpinnerService
 
) {}

newComment: string = '';
comments: any[] = [];
userId: string = '';

articleId:any; 



// ngOnInit(): void {
//   this.newsService.getLanguage().subscribe(languageId => {
//     this.selectedLanguageId = languageId;
//     console.log("news readmore", this.selectedLanguageId);
//     this.userId = localStorage.getItem('user_id') || '';
//     const navigation = this.router.getCurrentNavigation();
//     this.cardData = navigation?.extras.state?.['data'];

//     if (!this.cardData) {
//       this.route.paramMap.subscribe(params => {
//         const id = params.get('id');
//         if (id && this.selectedLanguageId) {
//           this.fetchCardData(id, this.selectedLanguageId); 
//         }
//       });
//     } else {
//       console.log('Card Data from Navigation:', this.cardData);
//     }
//   });
//   this.sharedservice.triggerlikeanddislike$.subscribe(() => {
//     this.loadComments();
//   });
//   this.sharedservice.triggerProfileUpdate$.subscribe(() => {
//     this.loadComments();
//   });
//   this.updateResponsiveHeight();
// }



ngOnInit(): void {
  this.userId = localStorage.getItem('user_id') || '';
  const navigation = this.router.getCurrentNavigation();
  this.cardData = navigation?.extras.state?.['data'];

  if (!this.cardData) {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.fetchCardData(id);
      }
    });
  } else {
    console.log('Card Data from Navigation:', this.cardData);
  }

  this.sharedservice.triggerlikeanddislike$.subscribe(() => {
    this.loadComments();
  })

      // Subscribe to profile update events
      this.sharedservice.triggerProfileUpdate$.subscribe(() => {
        this.loadComments();
      });
    this.updateResponsiveHeight();
}


@HostListener('window:resize', ['$event'])
onResize(event: any) {
  this.updateResponsiveHeight();
}
updateResponsiveHeight() {
  const screenHeight = window.innerHeight;
  const desiredHeightRatio = 0.9; 
  this.responsiveHeight = `${screenHeight * desiredHeightRatio}px`;
}

// fetchCardData(id: string): void {
//   this.newsService.getNewsById(id).subscribe(data => {
//     this.cardData = data;
//     console.log('Fetched Card Data:', this.cardData);
//   });
// }

// fetchCardData(id: string, languageId: string): void {
//   this.newsService.getNewsById(id, languageId).subscribe(data => {
//     this.cardData = data.results[0];
//     console.log('Fetched Card Data latestnews:', this.cardData);
//   });
// }

// fetchCardData(id: string): void {
//   this.newsService.getNewsById(id).subscribe(data => {
//     this.cardData = data;
//     console.log('Fetched Card Data:', this.cardData);
//   });
// }


fetchCardData(id: string): void {
  this.spinner.show(); 

  this.newsService.getNewsById(id).subscribe(
    (data) => {
      this.cardData = data;
      console.log('Fetched Card Data:', this.cardData);
      this.spinner.hide();
    },
    (error) => {
      console.error('Error fetching card data', error);
      this.spinner.hide(); 

      // Assign error message based on backend response structure
      this.cardData = null;
      this.errorMessage = error.status === 404
        ? 'The requested News is currently pending review. Our admin will check it soon, and the status will be updated to success once approved.'
        : error.error?.message || error.error?.detail || 'An unknown error occurred.';
    }
  );
}


shareNews(cardData: any) {
  let userId = this.authService.getCurrentUser();
  if (userId == undefined || userId == null) {
    this.authService.showLoginModal()
    return;
  }
  console.log('Card Data:', cardData); 

  if (!cardData || !cardData.headline || !cardData.desc) {
    console.error('Card data is missing or incomplete');
    return;
  }

  // const shareUrl = `${window.location.origin}/latestnewsreadmore/${cardData._id}`;
  const shareUrl = `${window.location.origin}/latestnewsreadmore/${cardData._id}`;
  console.log('Share URL:', shareUrl);

  if (navigator.share) {
    navigator.share({
      // title: cardData.headline,
      text: cardData.headline,
      url: shareUrl
    }).catch((error) => console.log('Error sharing:', error));
  } else {
    console.log('Share API not supported');
  }
}

downloadNews(cardData: any) {
  let userId = this.authService.getCurrentUser();
  if (userId == undefined || userId == null) {
    this.authService.showLoginModal()
    return;
  }
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const headlineMargin = 0;
  let position = margin;

  const headline = cardData.headline;
  const fontSize = 15;

  pdf.setFontSize(fontSize);

  const headlineLines = pdf.splitTextToSize(headline, pdfWidth - 2 * margin);
  headlineLines.forEach((line: string) => {
    if (position + fontSize > pdfHeight - margin) {
      pdf.addPage();
      position = margin;
    }
    pdf.text(line, margin, position);
    position += fontSize + headlineMargin;
  });

  const addImageToPDF = (imgData: string, imgHeight: number) => {
    const imageMargin = 10; 

    if (position + imgHeight > pdfHeight - margin) {
      pdf.addPage();
      position = margin;
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.crossOrigin = 'Anonymous';
    img.src = imgData;

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      ctx?.drawImage(img, 0, 0);

      const base64Img = canvas.toDataURL('image/png');

      pdf.addImage(base64Img, 'PNG', margin, position, pdfWidth - 2 * margin, imgHeight);
      position += imgHeight + imageMargin; 

      addTextContent();
    };

    img.onerror = () => {
      console.error('Image loading failed. Continuing without the image.');
      addTextContent();
    };
  };

  const addTextContent = () => {
    const textContent = cardData.desc;
    pdf.setFontSize(12);
    const lineHeight = 7;
    const contentWidth = pdfWidth - 2 * margin;

    const lines = pdf.splitTextToSize(textContent, contentWidth);

    lines.forEach((line: string) => {
      if (position + lineHeight > pdfHeight - margin) {
        pdf.addPage();
        position = margin;
      }
      pdf.text(line, margin, position, { maxWidth: contentWidth, align: 'justify' });
      position += lineHeight;
    });

    if (position + lineHeight > pdfHeight - margin) {
      pdf.addPage();
    }
    pdf.save(`${cardData.headline}.pdf`);
  };

  if (cardData.image_location) {
    const img = new Image();
    img.crossOrigin = 'Anonymous'; 
    img.src = cardData.image_location;

    img.onload = () => {
      const imgWidth = pdfWidth - 2 * margin;
      const imgHeight = (img.height * imgWidth) / img.width; 

      addImageToPDF(img.src, imgHeight);
    };

    img.onerror = () => {
      console.error('Image loading failed. Continuing without the image.');
      addTextContent(); 
    };
  } else {
    addTextContent();
  }
}





handleImageError(event: Event) {
  const imgElement = event.target as HTMLImageElement;
  imgElement.src = '../../assets/images/modi1.jpeg';
}


    formatDescription(desc: string): string {
      return desc.replace(/\n/g, '<br>'); // Replace \n with <br>
    }


    openLoginDialog(): void {
      const dialogRef = this.dialog.open(LoginComponent, {});
      dialogRef.afterClosed().subscribe(result => {
        if (result === 'success') {
          this.userId = localStorage.getItem('user_id') || '';
          // this.openAnotherFormDialog();
        } 
      });
    }


  
    isLoggedIn(): boolean {
      return !!localStorage.getItem('auth_token');
    }
  
 
    openAnotherFormDialog(): void {
      const dialogRef = this.dialog.open(MemberProfileComponent, {
        data: { userId: this.userId }
      });
    
      dialogRef.afterClosed().subscribe(result => {
        console.log('Dialog closed:', result);
      });
    }
    
  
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
    
      if (!this.articleId) {
        console.error('Article ID is missing.');
        return;
      }
    
      if (!this.newComment.trim()) {
        console.error('Comment cannot be empty.');
        return;
      }
    
      const comment = {
        news: this.articleId,
        body: this.newComment.trim(),
        user:localStorage.getItem('user'),
      };
    
      console.log('Posting comment:', comment);
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`,
      });
    
      this.newsService.postnewsComment(comment).subscribe(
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
    

  
  loadComments(): void {
    if (this.articleId) {
      this.newsService.getnewsComments(this.articleId).subscribe((comments: any) => {
        this.comments = comments.results;
      }, error => {
        console.error('Error fetching comments:', error);
      });
    } else {
      console.error("Article ID is not available for loading comments.");
    }
  }
 
   
    pdfUrl: SafeResourceUrl | null = null;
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
          news: this.articleId,
          body: replyBody,
          user:localStorage.getItem('user'),
          parent: commentId
        };
        this.sharedservice.fetchProfileUpdate();
    
        if (!token) {
          console.error('No authentication token found. Please log in.');
          this.openLoginDialog(); 
          return;
        }
    
        this.newsService.postnewsComment(reply).subscribe(
          (newReply: any) => {
            const commentIndex = this.comments.findIndex(comment => comment._id === commentId);
            
            if (commentIndex !== -1) {
              if (!this.comments[commentIndex].replies) {
                this.comments[commentIndex].replies = [];
              }
              this.comments[commentIndex].replies.push(newReply);
              this.comments[commentIndex].showReplyForm = false; 
            }
            this.sharedservice.fetchProfileUpdate();
            
          },
          error => {
            console.error('Error posting reply:', error);
          }
        );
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
    

    activeArticleId: string | null = null;
    toggleComments(articleId: string): void {
      this.activeArticleId = this.activeArticleId === articleId ? null : articleId;
      
      if (this.activeArticleId) {
        this.articleId = articleId; 
        this.loadComments();
      }
      setTimeout(() => {
        this.scrollToCommentBox();
      }, 100); 
    }

    
    scrollToCommentBox() {
      if (this.commentInput) {
        this.commentInput.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        this.commentInput.nativeElement.focus(); 
      }
    }
    
    isDescExpanded: boolean = false;
    
    toggleDesc() {
      this.isDescExpanded = !this.isDescExpanded;
    }
    
    likeComment(commentId: string): void {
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
    
      this.newsService.likenewsComment(commentId).subscribe((response: any) => {
        const comment = this.comments.find(c => c._id === commentId);
        if (comment) {
          comment.likes = response.likes; 
          this.sharedservice.fetchloadComments();
        }
      }, error => {
        console.error('Error liking comment:', error);
      });
    }
    
    dislikeComment(commentId: string): void {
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
    
      this.newsService.dislikenewsComment(commentId).subscribe((response: any) => {
        const comment = this.comments.find(c => c._id === commentId);
        if (comment) {
          comment.dislikes = response.dislikes; 
          this.sharedservice.fetchloadComments();
        }
      }, error => {
        console.error('Error disliking comment:', error);
      });
    }
    
getFirstLetter(name: string): string {
  return name.charAt(0).toUpperCase();
}



preventCopy(event: ClipboardEvent): void {
  event.preventDefault(); // Prevent the default copy behavior
  console.log("Copy action is disabled");
}





}