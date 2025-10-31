

import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { NzModalModule } from 'ng-zorro-antd/modal';

import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { FormsModule } from '@angular/forms';  
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NewsService } from '../services/news.service';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../login/login.component';
import { AuthService } from '../services/auth.service';
import { MatIconModule } from '@angular/material/icon';
import { Subscription } from 'rxjs';
import { SharedService } from '../services/shared.service';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, CommonModule, NzModalModule,   NzLayoutModule, NzMenuModule,  NzAvatarModule, NzDropDownModule,MatIconModule,FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  private subscription: Subscription = new Subscription();


  isSmallScreen: boolean = window.innerWidth < 992;
  sidebarOpen: boolean = false;
  categoryId:any;
  newscategories:any;
  selectedCategoryId: string | null = null;
  newscategory:any;
  currentDate: Date = new Date();
  isLoggedIn: boolean = false;
  subcategories:any;
  userid: any;
  user: any = {};
  menuVisible = false;
  isMenuVisible: boolean = false;
  searchQuery: string = '';
  profilePic: string | null = null;
  profile_pic:any;
  selectedLanguageId: string | null = null;
  languages:any;
  selectedLanguage: string = '';

  constructor(private router: Router,private route: ActivatedRoute,private newsservice:NewsService, private dialog: MatDialog,public authService: AuthService,
    private sharedService:SharedService) {
    
  }

  ngOnInit(): void {

    this.subscription.add(
      this.sharedService.triggerFetchprofileData$.subscribe(() => {
        this.getUserProfile();
      })
    );
    this.checkScreenSize();

    this.fetchCategories();
    this.getUserProfile();
    // this.fetchLanguages();

      this.newsservice.getLanguage().subscribe(languageId => {
        this.selectedLanguageId = languageId;
      });

  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.checkScreenSize();
  }

  checkScreenSize(): void {
    this.isSmallScreen = window.innerWidth < 992;
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

@ViewChild('mainNavRef') mainNavRef!: ElementRef;


  ngAfterViewInit(): void {
  this.router.events.subscribe(event => {
    if (event instanceof NavigationEnd) {
      this.closeNavbar();
    }
  });
}

closeNavbar(): void {
  const navEl = this.mainNavRef?.nativeElement;
  if (navEl?.classList.contains('show')) {
    navEl.classList.remove('show');
  }
}


  navigateToCategoryDetail(categoryId: string): void {
    this.selectedCategoryId = categoryId;
    this.router.navigate(['/worldnews', categoryId]);
  }




  fetchCategories(): void {
    this.newsservice.GetallCategories().subscribe((data: any[]) => { 

      const othersIndex = data.findIndex((category: any) => category.name === 'others'); 
      

      if (othersIndex !== -1 && othersIndex !== data.length - 1) {
        const othersCategory = data.splice(othersIndex, 1)[0]; 
        data.push(othersCategory); 
      }
  
      this.newscategories = data; 
      this.newscategories = data.filter(category => category.name !== 'outlook');

    });
  }

   

  fetchSubcategories(categoryId: string): void {
    this.newsservice.GetallsubCategories().subscribe(data => {
      this.subcategories = data.results;
 });
 }

navigateToSubcategoryDetail(subcategory_id: string): void {
    this.selectedCategoryId = subcategory_id;
    
    this.router.navigate(['/worldnews', subcategory_id], { queryParams: { category: 'subcategory' } });
  }

  onCategoryClick(categoryId: string,subcategory:string): void {
    this.selectedCategoryId = categoryId;
    this.newsservice.resetFilters(); 

  this.navigateToCategoryDetail(categoryId)
  }

  openLogin(): void {
    const dialogRef = this.dialog.open(LoginComponent, {});

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      if (result === 'success') {
        this.isLoggedIn = true;
      }
    });
  }

 

  logout(): void {
    this.authService.logout();
  }

  
  // profile(): void {
 
  // }

  onImageClick() {
    this.router.navigate(['/home']);
  }


  handleProfileImageError(event: Event): void {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = 'assets/images/profile1.jpg'; 
  }
  

getUserProfile(): void {
  const userId = localStorage.getItem('user');
  this.newsservice.Getprofile(userId).subscribe(
    (data: any) => {
      this.user = data[0]; 
      console.log('User Data:', this.user);
    },
    (error) => {
      console.error('Error fetching user data:', error);
    }
  );
}




  navigateTo(route: string): void {

    const isMemberIn = localStorage.getItem("is_member") === "true";
    let userId = this.authService.getCurrentUser();
      if (userId == undefined || userId == null) {
        this.newsservice.showLoginModal()
        return;
      }

    if (isMemberIn) {
      this.router.navigate([route]);
    } else {

      this.newsservice.showMemberModal();
    }
  }

  toggleMenu() {
    this.isMenuVisible = !this.isMenuVisible;
  }






  showMenu() {
    this.menuVisible = true;
  }

  hideMenu() {
    this.menuVisible = false;
  }


  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/search'], { queryParams: { query: this.searchQuery } });
    }
  }

  resetCategorySelection(): void {
    this.selectedCategoryId = null;  
  }



  fetchLanguages(): void {
    this.newsservice.Getalllanguages().subscribe(
      (data) => {
        this.languages = data;
        console.log("qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",this.languages)
      },
      (error) => {
        console.error('Error fetching languages:', error);
      }
    );
  }



  onLanguageChange() {
    console.log('Selected Language ID before setting:', this.selectedLanguageId);
    if (this.selectedLanguageId) {
      this.newsservice.setLanguage(this.selectedLanguageId);  
    } else {
      console.error('No language ID selected!');
    }
  }
  
  doLogout(){
    this.authService.logout();
  }


  getButtonClasses(): string[] {
    if (this.isSmallScreen) {
      return ['nav-link'];
    } else {
      return ['btn', 'btn-primary', 'rounded-pill'];
    }
  }
  handleImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = '../../assets/images/profile1.jpg';
  }

 showSearch: boolean = false;
// searchQuery: string = '';

onSearchIconClick() {
  this.showSearch = !this.showSearch;
}

// onSearch() {
//   // Your actual search logic here
//   console.log('Searching for:', this.searchQuery);
// }

}