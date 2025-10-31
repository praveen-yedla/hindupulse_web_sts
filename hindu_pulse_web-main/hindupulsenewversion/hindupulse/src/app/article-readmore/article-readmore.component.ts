

import { Component,Input  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsService } from '../services/news.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';
import { Comment } from '../comment.model';
import { LoginComponent } from '../login/login.component';
import { MatDialog } from '@angular/material/dialog';
import { MemberProfileComponent } from '../member-profile/member-profile.component';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
// import { PdfViewerModule } from 'ng2-pdf-viewer'; // Import PdfViewerModule
import { PhotoadComponent } from '../photoad/photoad.component';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
import { jsPDF } from 'jspdf';
import { SharedService } from '../shared.service';
import { HostListener} from '@angular/core';
import { AuthService } from '../services/auth.service';
import { ElementRef, ViewChild } from '@angular/core';
import { NgxSpinnerModule,NgxSpinnerService } from "ngx-spinner";



@Component({
  selector: 'app-article-readmore',
  standalone: true,
  imports: [CommonModule,FormsModule,PhotoadComponent,AddspacerightComponent,NgxSpinnerModule],
  templateUrl: './article-readmore.component.html',
  styleUrl: './article-readmore.component.css'
})
export class ArticleReadmoreComponent {


  errorMessage: string | null = null;


  @ViewChild('commentInput') commentInput!: ElementRef;
  constructor(private router: Router,private newsService: NewsService,private route: ActivatedRoute,private location: Location,public dialog: MatDialog,private sanitizer: DomSanitizer,private sharedservice:SharedService,private authService:AuthService,
    private spinner: NgxSpinnerService

  ) {
    // const navigation = this.router.getCurrentNavigation();
    // this.cardData = navigation?.extras.state?.['data'];
  }

 
  @Input() cardData: any;
  userId: string = '';

  
  // ngOnInit(): void {
  //   this.userId = localStorage.getItem('user_id') || '';
  //   this.route.params.subscribe(params => {
  //   });
  //   // this.userId = localStorage.getItem('user_id') || ''; 
  // }
  public responsiveHeight: any;
 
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
  
        // // Subscribe to profile update events
        // this.sharedservice.triggerProfileUpdate$.subscribe(() => {
        //   this.loadComments();
        // });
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
  //   this.newsService.getArticleById(id).subscribe(data => {
  //     this.cardData = data;
  //     console.log('Fetched Card Data:', this.cardData);
  //   });
  // }

  fetchCardData(id: string): void {
    this.spinner.show(); 
  
    this.newsService.getArticleById(id).subscribe(
      (data) => {
        this.cardData = data;
        console.log('Fetched Card Data:', this.cardData);
        this.spinner.hide();
      },
      (error) => {
        console.error('Error fetching card data', error);
        this.spinner.hide(); 
  
        this.cardData = null;
        this.errorMessage =
          error.status === 404
            ? 'The requested  Your Article  is currently pending review. Our admin will check it soon, and the status will be updated to success once its approved'
            : error.error?.message || 'An unknown error occurred.';
      }
    );
  }
  
  
  
  // ngOnInit(): void {
  //   this.userId = localStorage.getItem('user_id') || '';
  //   const navigation = this.router.getCurrentNavigation();
  //   this.cardData = navigation?.extras.state?.['data'];
  
  //   if (!this.cardData) {
  //     this.route.paramMap.subscribe(params => {
  //       const id = params.get('id');
  //       if (id) {
  //         // this.fetchCardData(id);
  //       }
  //     });
  //   } else {
  //     console.log('Card Data from Navigation:', this.cardData);
  //   }
  
  //   this.sharedservice.triggerlikeanddislike$.subscribe(() => {
  //     this.loadComments();
  //   })
  
  //       // Subscribe to profile update events
  //       this.sharedservice.triggerProfileUpdate$.subscribe(() => {
  //         this.loadComments();
  //       });
  
  // }
  

handleImageError(event: Event) {
  const imgElement = event.target as HTMLImageElement;
  imgElement.src = '../../assets/images/modi1.jpeg';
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

  // Wrap and add headline text
  const headlineLines = pdf.splitTextToSize(headline, pdfWidth - 2 * margin);
  headlineLines.forEach((line: string) => {
    if (position + fontSize > pdfHeight - margin) {
      pdf.addPage();
      position = margin;
    }
    pdf.text(line, margin, position);
    position += fontSize + headlineMargin;
  });

  // Function to add image to the PDF with extra space below the image
  const addImageToPDF = (imgData: string, imgHeight: number) => {
    const imageMargin = 10; // Adjust the margin below the image

    if (position + imgHeight > pdfHeight - margin) {
      pdf.addPage();
      position = margin;
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.crossOrigin = 'Anonymous'; // Handle cross-origin issues
    img.src = imgData;

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const base64Img = canvas.toDataURL('image/png');

      // Reduce the image size by scaling it down (e.g., 70% of original size)
      const scaleFactor = 0.4; // Adjust this value to control the size
      const scaledImgWidth = (pdfWidth - 2 * margin) * scaleFactor;
      const scaledImgHeight = imgHeight * scaleFactor;

      pdf.addImage(base64Img, 'PNG', margin, position, scaledImgWidth, scaledImgHeight);
      position += scaledImgHeight + imageMargin; // Add the image height and extra margin below the image

      // Add remaining text after the image
      addTextContent();
    };

    img.onerror = () => {
      console.error('Image loading failed. Continuing without the image.');
      addTextContent(); // Continue to generate the PDF even if the image fails to load
    };
  };

  // Function to add text content to the PDF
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

    // Save the PDF file
    if (position + lineHeight > pdfHeight - margin) {
      pdf.addPage();
    }
    pdf.save(`${cardData.headline}.pdf`);
  };

  // Check if cardData has an image, and handle the image loading
  if (cardData.image_location) {
    const img = new Image();
    img.crossOrigin = 'Anonymous'; // Handle cross-origin issues
    img.src = cardData.image_location;

    img.onload = () => {
      const imgWidth = pdfWidth - 2 * margin;
      const imgHeight = (img.height * imgWidth) / img.width; // Maintain aspect ratio

      // Add the image to the PDF once loaded
      addImageToPDF(img.src, imgHeight);
    };

    img.onerror = () => {
      console.error('Image loading failed. Continuing without the image.');
      addTextContent(); // Continue even if image loading fails
    };
  } else {
    // If no image, directly add text content
    addTextContent();
  }
}


shareNews(cardData: any) {
  let userId = this.authService.getCurrentUser();
  if (userId == undefined || userId == null) {
    this.authService.showLoginModal()
    return;
  }
  console.log('Card Data:', cardData); // Check what data is available

  if (!cardData || !cardData.headline || !cardData.desc) {
    console.error('Card data is missing or incomplete');
    return;
  }

  // const shareUrl = `${window.location.origin}/latestnewsreadmore/${cardData._id}`;
  const shareUrl = `${window.location.origin}/articlereadmore/${cardData._id}`;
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

activeArticleId: string | null = null;
articleId:any; 
comments: any[] = [];
newComment: string = '';
toggleComments(articleId: string): void {
  this.activeArticleId = this.activeArticleId === articleId ? null : articleId;
  
  if (this.activeArticleId) {
    this.articleId = articleId;
    this.loadComments();
  }
  setTimeout(() => {
    this.scrollToCommentBox();
  }, 100); // Small delay ensures DOM is fully updated

  }

  scrollToCommentBox() {
    if (this.commentInput) {
      this.commentInput.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      this.commentInput.nativeElement.focus(); // Focus on the input field
    }
  }

  loadComments(): void {
    if (this.articleId) {
      console.log("hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh",this.articleId)
      this.newsService.getComments(this.articleId).subscribe((comments: any) => {
        this.comments = comments.results;
        
        this.comments = comments.results || [];
        console.log("aaaaaaaaaaaaaaaaaaaaaaa",this.comments)
      }, error => {
        console.error('Error fetching comments:', error);
      });
    } else {
      console.error("Article ID is not available for loading comments.");
    }
  }

  getFirstLetter(name: string): string {
    return name.charAt(0).toUpperCase();
  }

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
        articles: this.articleId,
        body: replyBody,
        user:localStorage.getItem('user'),
        parent: commentId
      };
      // this.sharedservice.fetchProfileUpdate();

  
      // Pass the reply and token to the postnewsComment method
      this.newsService.postComment(reply,token).subscribe(
        (newReply: any) => {
          const commentIndex = this.comments.findIndex(comment => comment._id === commentId);
          if (commentIndex !== -1) {
            if (!this.comments[commentIndex].replies) {
              this.comments[commentIndex].replies = [];
            }
            this.comments[commentIndex].replies.push(newReply);
            this.comments[commentIndex].showReplyForm = false; // Close reply form after posting reply
          }
          this.sharedservice.fetchProfileUpdate();

        },
        error => {
          console.error('Error posting reply:', error);
        }
      );
    }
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

  toggleReply(commentId: string): void {
    const comment = this.comments.find(comment => comment._id === commentId);
    if (comment) {
      comment.showReplyForm = !comment.showReplyForm;
      if (comment.showReplyForm) {
        comment.replyBody = ''; 
      }
    }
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
  
    this.newsService.dislikeComment(commentId).subscribe((response: any) => {
      const comment = this.comments.find(c => c._id === commentId);
      if (comment) {
        comment.dislikes = response.dislikes; 
        this.sharedservice.fetchloadComments();
      }
    }, error => {
      console.error('Error disliking comment:', error);
    });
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
  
    this.newsService.likeComment(commentId).subscribe((response: any) => {
      const comment = this.comments.find(c => c._id === commentId);
      if (comment) {
        comment.likes = response.likes; 
        this.sharedservice.fetchloadComments();
      }
    }, error => {
      console.error('Error liking comment:', error);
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
  
    if (this.newComment.trim() && this.articleId) {
      const comment = {
        articles: this.articleId,
        body: this.newComment,
        // user: this.userId
        user:localStorage.getItem('user'),

      };
  
      // const token = this.authService.getToken();
      // console.log("ccccccccccccccccccccccccccccccccccc",comment)
  
      // if (!token) {
      //   console.error('No authentication token found.');
      //   this.openLoginDialog(); 
      //   return;
      // }
  
      console.log('Posting Comment:', comment); 
  
      this.newsService.postComment(comment, token).subscribe(
        (newComment: any) => {
          console.log('New comment posted:', newComment); 
          this.comments.push(newComment); 
          this.newComment = ''; 
          this.loadComments(); 
        },
        (error) => {
          console.error('Error posting comment:', error);
          
          // Check for specific error status
          if (error.status === 401) {
            console.error('Unauthorized: Authentication token is missing or invalid.');
            this.openLoginDialog(); // Prompt login again if token is invalid
          } else if (error.status === 403) {
            // Handle the case where the user is not a member
            console.error('User is not a member.');
            this.openAnotherFormDialog(); // Open member profile dialog
          }
        }
      );
    } else {
      console.error('Article ID or comment is missing.');
    }
  }

  openAnotherFormDialog(): void {
    const dialogRef = this.dialog.open(MemberProfileComponent, {
      data: { userId: this.userId }
    });
  
    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog closed:', result);
    });
  }


  getNewsImageSrc(news: any): string {
    if (news?.image_location?.length) {
      return news.image_location; // Use the image_location if available.
    } else if (news?.category_id?.profile_pic) {
      return news.category_id.profile_pic; // Use the category profile picture if available.
    } else {
      return 'assets/images/modi.jpg'; // Fallback to default image.
    }
  }
  

  preventCopy(event: ClipboardEvent): void {
    event.preventDefault(); // Prevent the default copy behavior
    console.log("Copy action is disabled");
  }


 
  
}