import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StatewiseAdsService {

  constructor() { }



  private stateData: { [key: string]: {  images: string[] ;video?: string[];images1?: string[];name?: string;stateImage?:string[]} } = {
    'Bihar': {
      name: 'Bihar',
      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/bihar.jpg']
    },
    'Jharkhand': {
      name: 'Jharkhand',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/jharkand.jpg']
    },


    'Andhra Pradesh': {
      name: 'Andhra Pradesh',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[ 'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/andhra pradesh.jpg']
    },

    'Maharashtra': {
      name: 'Maharashtra',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/maharastra & goa.jpg']
    },

    'Goa': {
      name: 'Goa',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/goa.jpg']
    },




    'Chhattisgarh': {
      name: 'Chhattisgarh',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/chattisgarh.jpg']
     },


    'Delhi': {
      name: 'Delhi',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/delhi.jpg'] 
    },


    'Gujarat': {
      name: 'Gujarat',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/gujarat.jpg']  
    },


    'Himachal Pradesh': {
      name: 'Himachal Pradesh',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/himachal pradesh.jpg']   
    },


    'Haryana': {
      name: 'Haryana',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/haryana.jpg']    
    },


    'Karnataka': {
      name: 'Karnataka',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/karnataka.jpg']    
    },


    'Jammu and Kashmir & Ladakh': {
      name: 'Jammu and Kashmir & Ladakh',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/jammu kashmir.jpg']    
    },


    'Kerala': {
      name: 'Kerala',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/kerala.jpg']   
    },


    'Madhya Pradesh': {
      name: 'Madhya Pradesh',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/madhya pradesh.jpg']    
    },


   

    'Odisha': {
      name: 'Odisha',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/orissa.jpg']   
    },


    'Punjab & chandigarh': {
      name: 'Punjab & chandigarh',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/punjab.jpg']    
    },


    'Rajasthan': {
      name: 'Rajasthan',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/rajasthan.jpg']   
    },


    'Telangana': {
      name: 'Telangana',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/telangana.jpg']    
    },


    'Tamil Nadu': {
      name: 'Tamil Nadu',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/tamil nadu.jpg']    
    },


    'Uttar Pradesh': {
      name: 'Uttar Pradesh',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/uttar pradesh.jpg']   
      
     },


    'Uttarakhand': {
      name: 'Uttarakhand',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/uttarkhand.jpg']    
    },


    'West Bengal': {
      name: 'West Bengal',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/west bengal.jpg']    
    },


    'North East States': {
      name: 'North East States',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/north east states.jpg']    
    },
    
    
    'Union Territories': {
      name: 'Union Territories',

      images: ['modiposter.jpg', 'home_ad.jpg'],
      video:[
        'assets/images/temple1_sound.mp4'],
      images1:['home_ad.jpg', 'home_ad.jpg'],
      stateImage:['assets/images/unnionterriorites.jpg']    
    },

  };


  getStateData(name: string) {
    return this.stateData[name]; 
  }


  // stateKeys = Object.keys(this.stateData); // Get state names dynamically

  
}
