import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
// import {
//   IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader,
//   IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonList, IonItem, IonLabel,
//   IonText
// } from '@ionic/angular/standalone';
//import { RouterLink } from '@angular/router';
import { ExpressMongo } from 'src/app/express-mongo';

@Component({
  selector: 'app-listing',
  templateUrl: './listing.page.html',
  styleUrls: ['./listing.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
  // IonContent,
  // IonHeader,
  // IonTitle,
  // IonToolbar,
  // IonCard,
  // IonCardHeader,
  // IonCardTitle,
  // IonCardSubtitle,
  // IonCardContent,
  // IonButton,
  // IonList,
  // IonItem,
  // IonLabel,
  // IonText,     
  //RouterLink]
})

export class ListingPage implements OnInit {
  

  faqs: any = [];

  // items: any[] = [];
  // message: string = '';

  constructor(private expMongo: ExpressMongo, private router: Router) { }

  ngOnInit() {
    this.expMongo.retrieve().subscribe({
      next: (data: any) => {
        console.log(data);
        this.faqs = data;
      },
      error: (e) => {
        console.error(e);
      },
      complete: () => console.info('Complete')
    });
  }

  goToUpdate(item: any) {
    this.router.navigate(['/update'], { state: item });
  }
}
