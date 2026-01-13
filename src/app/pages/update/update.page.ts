import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { ExpressMongo } from 'src/app/express-mongo';

//import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-update',
  templateUrl: './update.page.html',
  styleUrls: ['./update.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class UpdatePage implements OnInit {
  selectedItem: any = {};
  newQuestion: any;
  newAnswer: any;
  outMsg: any = '';

  constructor(private expMongo: ExpressMongo, private router: Router) {
    const state = this.router.getCurrentNavigation()?.extras.state;
    if (state) {
      this.selectedItem = state;
    }
  }

  ngOnInit() {
  }

  addItem() {
    const data = {
      question: this.newQuestion,
      answer: this.newAnswer
    };
    this.expMongo.insert(data).subscribe({
      next: (data: any) => {
        console.log(data);
        this.outMsg = data.message;
        this.newQuestion = '';
        this.newAnswer = '';
      },
      error: (e) => {
        console.error(e);
        this.outMsg = e.message;
      },
      complete: () => console.info('Complete')
    });
  } // add item ends here 

  updateItem() {
    const data = {
      _id: this.selectedItem._id,
      question: this.selectedItem.question,
      answer: this.selectedItem.answer
    };
    this.expMongo.update(data).subscribe({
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
  } // update ends here

  deleteItem() {
    const params = { id: this.selectedItem._id };
    this.expMongo.deleteItem(params).subscribe({
      next: (data: any) => {
        console.log(data);
        this.outMsg = data.message;
        this.selectedItem = {};
      },
      error: (e) => {
        console.error(e);
        this.outMsg = e.message;
      },
      complete: () => console.info('Complete')
    });
  }// delete one ends here   

}
