import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent,
  IonFooter,IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, 
  IonCardTitle,IonIcon,IonImg,IonAvatar
 ,IonItem,IonLabel} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonCard, IonCardContent, IonCardHeader, 
    IonCardSubtitle, IonCardTitle,IonHeader, IonToolbar,
     IonTitle, IonContent,IonFooter,IonIcon,IonImg,IonAvatar
    ,IonItem,IonLabel],
})
export class HomePage {
  constructor() {}
}
