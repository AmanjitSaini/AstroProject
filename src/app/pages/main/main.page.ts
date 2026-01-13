import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
//import { IonContent, IonHeader, IonTitle, IonToolbar, IonInput, IonButton, IonCard } from '@ionic/angular/standalone';
//import { ActivatedRoute } from '@angular/router'; // will be not included in imports because it is a 
//import { RouterModule } from '@angular/router';
// standlone nd we need to craete an obj 
import { ExpressMongo } from 'src/app/express-mongo';

@Component({
  selector: 'app-main',
  templateUrl: './main.page.html',
  styleUrls: ['./main.page.scss'],
  standalone: true,
  imports: [IonicModule,  CommonModule, FormsModule] //IonContent, IonHeader, IonTitle, IonToolbar,
})


export class MainPage implements OnInit {
  dbName: any;
  collName: any;  
  outMsg: any = '';
  isCreated: boolean = false;

  // Batch data - At least 5 items
  batchData = [
    {
      question: 'What is a black hole?',
      answer: 'A black hole is a region of spacetime where gravity is so strong that nothing, not even light, can escape from it.'
    },
    {
      question: 'How many planets are in our solar system?',
      answer: 'There are eight planets in our solar system: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.'
    },
    {
      question: 'What is the largest planet in our solar system?',
      answer: 'Jupiter is the largest planet in our solar system, with a mass more than twice that of all other planets combined.'
    },
    {
      question: 'What causes a solar eclipse?',
      answer: 'A solar eclipse occurs when the Moon passes between the Sun and Earth, blocking all or part of the Sun\'s light.'
    },
    {
      question: 'How far is the Sun from Earth?',
      answer: 'The Sun is approximately 93 million miles (150 million kilometers) away from Earth, a distance called an Astronomical Unit (AU).'
    },
    {
      question: 'What is the Milky Way?',
      answer: 'The Milky Way is the galaxy that contains our solar system. It is a barred spiral galaxy with billions of stars.'
    }
  ];


  constructor(private mongo: ExpressMongo) { }

  ngOnInit() {
    
  }

  createDB() {
    const data = { dbName: this.dbName, collName: this.collName };
    this.mongo.createDatabase(data).subscribe({
      next: (data: any) => {
        console.log(data);
        this.outMsg = data.message;
        this.isCreated = true;
      },
      error: (e) => {
        console.error(e);
        this.outMsg = e.message;
      },
      complete: () => console.info('Complete')
    });
  }  // CreateDatabase ends here 

  batchLoad() {
    const data = { dbName: this.dbName, collName: this.collName };
    this.mongo.batchLoad(data).subscribe({
      next: (data: any) => {
        console.log(data);
        this.outMsg = data.message;
      },
      error: (e) => {
        console.error(e);
        this.outMsg = e.message;
      },
      complete: () => console.info('Complete')
    });
  }  // batchLoad ends here 

  deleteAll() {
    this.mongo.deleteAll().subscribe({
      next: (data: any) => {
        console.log(data);
        this.outMsg = data.message;
      },
      error: (e) => {
        console.error(e);
        this.outMsg = e.message;
      },
      complete: () => console.info('Complete')
    });
  }  // deleteAllItems ends here
}
