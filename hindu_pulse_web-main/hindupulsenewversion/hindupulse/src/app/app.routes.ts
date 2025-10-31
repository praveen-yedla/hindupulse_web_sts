import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { HeaderComponent } from './header/header.component';
// import { WorldNewsComponent } from './world-news/world-news.component';
import { AddSpaceComponent } from './add-space/add-space.component';
import { NewsReadmoreComponent } from './news-readmore/news-readmore.component';
import { AddComponentComponent } from './add-component/add-component.component';
// import { NewsCategoriesPostformComponent } from './news-categories-postform/news-categories-postform.component';
import { AddspacerightComponent } from './addspaceright/addspaceright.component';
import { PhotoadComponent } from './photoad/photoad.component';
import { LoginComponent } from './login/login.component';
// import { authGuard } from './auth.guard';
import { LoggedinguardGuard } from './auth.guard';
import { NewspaperComponent } from './newspaper/newspaper.component';
import { NewsComponent } from './news/news.component';
import { ArticleComponent } from './article/article.component';
import { ArticleReadmoreComponent } from './article-readmore/article-readmore.component';
import { MemberProfileComponent } from './member-profile/member-profile.component';
import { ProfileComponent } from './profile/profile.component';
import { AddArticleComponent } from './add-article/add-article.component';
import { ArticleProfileComponent } from './article-profile/article-profile.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { TermsAndConditionsComponent } from './terms-and-conditions/terms-and-conditions.component';
import { PrivacyandPoliciesComponent } from './privacyand-policies/privacyand-policies.component';
import { PdfViewerComponent } from './pdf-viewer/pdf-viewer.component';
import { AboutHinduPulseComponent } from './about-hindu-pulse/about-hindu-pulse.component';
import { SearchComponent } from './search/search.component';
import { UpdateprofileComponent } from './updateprofile/updateprofile.component';
import { AddnewsComponent } from './addnews/addnews.component';
import { StateWiseNewsComponent } from './state-wise-news/state-wise-news.component';
import { OutlookComponent } from './outlook/outlook.component';
import { OrganizationsComponent } from './organizations/organizations.component';
import { LeadersComponent } from './leaders/leaders.component';


export const routes: Routes = [
    {path:'home',component:HomeComponent},
    {path:'header/:id',component:HeaderComponent},
    {path:'',pathMatch:'full',redirectTo:'home'},
    {path:'add',component:AddSpaceComponent},
    {path:'latestnewsreadmore/:id',component:NewsReadmoreComponent},
    {path:'addcomponent',component:AddComponentComponent},
    // {path:'addnews',component:NewsCategoriesPostformComponent , canActivate: [LoggedinguardGuard]},
    {path:'photoad',component:PhotoadComponent},
    {path:'newspaper',component:NewspaperComponent},
    {path:'worldnews/:id',component:NewsComponent},
    {path:'articles',component:ArticleComponent},
    {path:'articlereadmore/:id',component:ArticleReadmoreComponent},
    {path:'profile',component:MemberProfileComponent},
    {path:'profiledata',component:ProfileComponent},
    {path:'addarticle',component:AddArticleComponent},
    {path:'articleprofile',component:ArticleProfileComponent},
    {path:'aboutus',component:AboutUsComponent},
    {path:'terms&conditions',component:TermsAndConditionsComponent},
    {path:'privacy&policies',component:PrivacyandPoliciesComponent},
    { path: 'about-hindu-pulse', component:AboutHinduPulseComponent },
    { path: 'pdf-viewer', component: PdfViewerComponent },
    {path:'search',component:SearchComponent},
    { path: 'update-profile/:id', component: UpdateprofileComponent }, 
    {path:'Addnews',component:AddnewsComponent, canActivate: [LoggedinguardGuard]},
    {path:'statebylocation',component:StateWiseNewsComponent},
    {path:'BangladeshStopHate/:id',component:OutlookComponent},
    {path:'organizations',component:OrganizationsComponent},
    {path:'leaders',component:LeadersComponent},
   


];
