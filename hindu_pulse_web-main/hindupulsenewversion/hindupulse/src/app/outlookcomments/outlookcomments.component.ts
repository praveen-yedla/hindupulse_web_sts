// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';
// import { ActivatedRoute } from '@angular/router';
// import { OutlookserviceService } from '../services/outlookservice.service';
// import { LoginComponent } from '../login/login.component';
// import { MemberProfileComponent } from '../member-profile/member-profile.component';
// import { MatDialog } from '@angular/material/dialog';
// import { AuthService } from '../services/auth.service';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-outlookcomments',
//   standalone: true,
//   imports: [CommonModule,FormsModule ],
//   templateUrl: './outlookcomments.component.html',
//   styleUrl: './outlookcomments.component.css'
// })
// export class OutlookcommentsComponent {
//   categoryId: string | null = null;  // Store the categoryId from the URL
//   articleId:any;
//   newComment: string = '';
  
//   comments: any[] = [];
//   userId: string = '';
//   constructor(
//     private route: ActivatedRoute,  // Access route parameters
//     private newsService: OutlookserviceService ,public dialog: MatDialog,public authService:AuthService
//   ) {}

//   ngOnInit(): void {
//     this.userId = localStorage.getItem('user_id') || '';
//     // Get categoryId from the URL
//     this.route.paramMap.subscribe(params => {
//       this.categoryId = params.get('categoryId');
//       if (this.categoryId) {
//         // this.getCommentsForCategory(this.categoryId);
//       }
//     });
//   }


  
//       openLoginDialog(): void {
//         const dialogRef = this.dialog.open(LoginComponent, {});
//         dialogRef.afterClosed().subscribe(result => {
//           if (result === 'success') {
//             this.userId = localStorage.getItem('user_id') || '';
//             // this.openAnotherFormDialog();
//           } 
//         });
//       }

//       openAnotherFormDialog(): void {
//         const dialogRef = this.dialog.open(MemberProfileComponent, {
//           data: { userId: this.userId }
//         });
      
//         dialogRef.afterClosed().subscribe(result => {
//           console.log('Dialog closed:', result);
//         });
//       }
 
//   postComment(): void {
//     const userId = localStorage.getItem('user_id')
//     if (!userId) {
//       this.openLoginDialog();
//       return;
//     }
  
//     if (!this.userId) {
//       this.openAnotherFormDialog(); 
//       return; 
//     }
  
//     if (this.newComment.trim() && this.articleId) {
//       const comment = {
//         news: this.articleId,
//         body: this.newComment,
//         user: this.userId
//       };
  
//       const token = this.authService.getToken();
  
//       if (!token) {
//         console.error('No authentication token found.');
//         this.openLoginDialog(); 
//         return;
//       }
  
//       console.log('Posting Comment:', comment); 
  
//       this.newsService.postoutlookcomments(comment, token).subscribe(
//         (newComment: any) => {
//           console.log('New comment posted:', newComment); 
//           this.comments.push(newComment); 
//           this.newComment = ''; 
//           this.loadComments(); 
//         },
//         (error) => {
//           console.error('Error posting comment:', error);
          
//           // Check for specific error status
//           if (error.status === 401) {
//             console.error('Unauthorized: Authentication token is missing or invalid.');
//             this.openLoginDialog(); // Prompt login again if token is invalid
//           } else if (error.status === 403) {
//             // Handle the case where the user is not a member
//             console.error('User is not a member.');
//             this.openAnotherFormDialog(); // Open member profile dialog
//           }
//         }
//       );
//     } else {
//       console.error('Article ID or comment is missing.');
//     }
//   }
//   isLoggedIn(): boolean {
//     return !!localStorage.getItem('auth_token');
//   }
  
  

//   getFirstLetter(name: string): string {
//     return name.charAt(0).toUpperCase();
//   }

//   loadComments(): void {
//     if (this.articleId) {
//       this.newsService.getnewsoutlookComments(this.articleId).subscribe((comments: any) => {
//         this.comments = comments.results;
//       }, error => {
//         console.error('Error fetching comments:', error);
//       });
//     } else {
//       console.error("Article ID is not available for loading comments.");
//     }
//   }
//   postReply(commentId: string, replyBody: string): void {
//     if (!this.isLoggedIn()) {
//       this.openLoginDialog();
//       return;
//     }
  
//     if (replyBody.trim()) {
//       const reply = {
//         news: this.articleId,
//         body: replyBody,
//         user: this.userId,
//         parent: commentId
//       };
//       // this.sharedservice.fetchProfileUpdate();
//       const token = this.authService.getToken(); // Get the authentication token
  
//       if (!token) {
//         console.error('No authentication token found. Please log in.');
//         this.openLoginDialog(); // Prompt login if token is not available
//         return;
//       }
  
//       // Pass the reply and token to the postnewsComment method
//       this.newsService.postoutlookcomments(reply, token).subscribe(
//         (newReply: any) => {
//           const commentIndex = this.comments.findIndex(comment => comment._id === commentId);
          
//           if (commentIndex !== -1) {
//             if (!this.comments[commentIndex].replies) {
//               this.comments[commentIndex].replies = [];
//             }
//             this.comments[commentIndex].replies.push(newReply);
//             this.comments[commentIndex].showReplyForm = false; // Close reply form after posting reply
//           }
//           // this.sharedservice.fetchProfileUpdate();
          
//         },
//         error => {
//           console.error('Error posting reply:', error);
//         }
//       );
//     }
//   }
// }

