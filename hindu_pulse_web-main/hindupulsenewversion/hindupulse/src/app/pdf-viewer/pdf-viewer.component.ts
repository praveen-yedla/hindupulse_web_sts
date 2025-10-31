import { CommonModule } from '@angular/common';
import { Component ,Input } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SafeUrlPipe } from '../safe-url.pipe';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-pdf-viewer',
  standalone: true,
  imports: [CommonModule,SafeUrlPipe],
  templateUrl: './pdf-viewer.component.html',
  styleUrl: './pdf-viewer.component.css'
})
export class PdfViewerComponent {
  // pdfUrl: string | null = null;

  // constructor(private route: ActivatedRoute) { }

  // ngOnInit(): void {
  //   this.route.queryParams.subscribe(params => {
  //     this.pdfUrl = params['pdfUrl'];
  //   });
  // }
  sanitizedPdfUrl: SafeResourceUrl | undefined;

  constructor(private route: ActivatedRoute, private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const pdfUrl = params['url'];
      if (pdfUrl) {
        this.sanitizedPdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(pdfUrl);
      }
    });
  }
}