
// import { Component } from '@angular/core';
import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddspacerightComponent } from '../addspaceright/addspaceright.component';
@Component({
  selector: 'app-photoad',
  standalone: true,
  imports: [CommonModule,AddspacerightComponent],
  templateUrl: './photoad.component.html',
  styleUrl: './photoad.component.css'
})
export class PhotoadComponent {


  constructor(private elRef: ElementRef) { }
  showAddSpace: boolean = true; // Initially show the add space component
  timeoutId: any; // Variable to store the timeout ID

  ngOnInit(): void {
    this.setNextTimeout();
   
  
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
    },1000);
  }
  video: HTMLVideoElement | null = null;
  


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