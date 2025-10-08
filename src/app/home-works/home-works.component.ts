import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'home-works',
  standalone: true,
  templateUrl: './home-works.component.html',
  styleUrls: ['./home-works.component.css'],
  imports: [CommonModule] 
})
export class HomeWorksComponent {
  selectedImage: string | null = null;

  viewImage(imageUrl: string) {
    console.log(imageUrl);
    
    this.selectedImage = imageUrl; // open modal with full image
  }

  closeModal() {
    this.selectedImage = null; // close modal
  }
}
