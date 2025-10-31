import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-space',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-space.component.html',
  styleUrl: './add-space.component.css'
})
export class AddSpaceComponent {


  showAddSpace: boolean = true; 
  timeoutId: any;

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

}
