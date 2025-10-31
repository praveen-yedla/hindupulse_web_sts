import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-component.component.html',
  styleUrls: ['./add-component.component.css']
})
export class AddComponentComponent implements OnInit {

  isVisible: boolean = true; 

  constructor() { }

  closeAd() {
    this.isVisible = false; 
  }

  showAd(): void {
    this.isVisible = true;
    setInterval(() => {
      this.isVisible = true;
    }, 8000); 
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.showAd();
    },10000 ); 
  }

}
