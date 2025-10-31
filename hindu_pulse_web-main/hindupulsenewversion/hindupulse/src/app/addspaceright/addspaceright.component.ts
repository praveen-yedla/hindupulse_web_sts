

// import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Component, AfterViewInit, ElementRef } from '@angular/core';



interface Ad {
  videoUrl: SafeResourceUrl;
  isVideo?: boolean;
}


@Component({
  selector: 'app-addspaceright',
  standalone: true,
  imports: [CommonModule,AddspacerightComponent],
  templateUrl: './addspaceright.component.html',
  styleUrl: './addspaceright.component.css'
})
export class AddspacerightComponent {

  showAddSpace: boolean = true;
  showAddSpaces: boolean = true;
  ads: Ad[] = [];
  timeoutId: any;
  currentIndex = 0;


  constructor(private sanitizer: DomSanitizer,private elRef: ElementRef) {

    this.ads = [
      { videoUrl: this.sanitizeUrl('../../assets/images/temple.mp4'), isVideo: true },
      { videoUrl: this.sanitizeUrl('../../assets/images/temple2.mp4'), isVideo: true },
      { videoUrl: this.sanitizeUrl('../../assets/images/modi.mp4'), isVideo: true },
      
    ];
  }

  ngOnInit(): void {
    this.currentIndex = 0;
    this.setNextTimeout();
  }
  // ngAfterViewInit(): void {
  //   const videoElement = document.querySelector('video') as HTMLVideoElement;
  //   if (videoElement) {
  //     videoElement.muted = true;
  //   }
  // }
  

  



  sanitizeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  closeAd() {
    this.currentIndex++;

    if (this.currentIndex >= this.ads.length) {
      this.currentIndex = 0;
    }
  }

  toggleAddSpaceVisibility(): void {
    this.showAddSpace = !this.showAddSpace;
    if (!this.showAddSpace) {
    
      this.setNextTimeout();
    } else {
     
      clearTimeout(this.timeoutId);
    }
  }
  

  setNextTimeout(): void {
   
    this.timeoutId = setTimeout(() => {
      this.showAddSpace = true;
      this.showAddSpaces = true;
    },1000);
  }





  toggleAddSpace(): void {
    this.showAddSpaces = !this.showAddSpaces;
    if (!this.showAddSpaces) {
    
      this.setNextTimeout();
    } else {
     
      clearTimeout(this.timeoutId);
    }
  }

  video: HTMLVideoElement | null = null;
  // Use ngAfterViewInit to access DOM elements
 
  // ngAfterViewInit(): void {
  //   // Assign the video element after the view has been initialized
  //   this.video = document.getElementById('templeVideo') as HTMLVideoElement;

  //   if (this.video) {
  //     // Ensure video starts muted
  //     this.video.muted = true;

  //     // Unmute the video when mouse is over it
  //     this.video.addEventListener('mouseover', () => {
  //       this.video!.muted = false;  // Unmute the video when hovered
  //     });

  //     // Mute the video again when mouse leaves it
  //     this.video.addEventListener('mouseout', () => {
  //       this.video!.muted = true;  // Mute the video when mouse leaves
  //     });
  //   }
  // }



  ngAfterViewInit(): void {
    // Get all video elements on the page
    const videos = this.elRef.nativeElement.querySelectorAll('video');

    videos.forEach((video: HTMLVideoElement) => {
      // Ensure video starts muted
      video.muted = true;

      // Unmute the video when mouse is over it
      video.addEventListener('mouseover', () => {
        this.pauseAllVideosExcept(video, videos);  // Pause other videos
        video.muted = false;  // Unmute the hovered video
      });

      // Mute the video again when mouse leaves it
      video.addEventListener('mouseout', () => {
        video.muted = true;  // Mute the video when mouse leaves
      });
    });
  }

  // Helper function to pause all other videos except the hovered one
  pauseAllVideosExcept(currentVideo: HTMLVideoElement, videos: NodeListOf<HTMLVideoElement>): void {
    videos.forEach((video: HTMLVideoElement) => {
      if (video !== currentVideo) {
        video.pause();  // Pause all videos except the hovered one
      }
    });
  }
}