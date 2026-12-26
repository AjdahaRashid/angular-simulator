import './training';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Color } from './enums/Color';
import { Collection } from './collection';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { MessageService } from './message.service';
import { MessageType } from './message-type.enum';
import { CommonModule } from '@angular/common';
import { LocalStorageService } from './local-storage.service';

interface Card {
  image: string;
  title: string;
  description: string;
}


@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe, NgTemplateOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})


export class AppComponent implements OnInit, OnDestroy {
  companyName: string = 'РУМТИБЕТ';
  currentDate: Date = new Date();
  private timerId: any;
  count: number = 0;
  showTimer: boolean = true;
  inputText: string = "";
  isLoading: boolean = true;
  messageTypes: typeof MessageType = MessageType;
  increment(): void {
    this.count++;
  }
  decrement(): void {
    if (this.count > 0)
      this.count--;
  }
  toggleView(): void {
    this.showTimer = !this.showTimer
  }
  public selectedLocation: string = '';
  public selectedDate: string = '';
  public selectedParticipants: string = '';
  guidesCollection: Collection<string> = new Collection<string>(['Иван', 'Петя', 'Сарра']);
  pricesCollection: Collection<number> = new Collection<number>([100, 200, 300]);
  isPrimaryColor(checkColor: Color): boolean {
    return checkColor === Color.Red || checkColor === Color.Green || checkColor === Color.Blue;
  }

  saveLastVisitDate(): void {
    const currentDate: string = new Date().toISOString();
    this.storage.setItem('lastVisitDate', currentDate);
  }

  incrementVisitCount(): void {
    const storedCount: string | null = localStorage.getItem('visitCount');
    let count: number = storedCount ? parseInt(storedCount, 10) : 0;
    count++;
    this.storage.setItem('visitCount', count.toString());
  }

  constructor(public messageService: MessageService, private storage: LocalStorageService) {
    this.saveLastVisitDate();
    this.incrementVisitCount();

    console.log(this.isPrimaryColor(Color.Red));
    console.log(this.isPrimaryColor(Color.Green));

    console.log(this.guidesCollection.getAll());
    console.log(this.guidesCollection.get(1));

    this.pricesCollection.replace(0, 500);
    console.log(this.pricesCollection.getAll());
  }
  ngOnInit() {
    this.timerId = setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }
  ngOnDestroy() {
    clearInterval(this.timerId)
  }
  cards: Card[] = [
    {
      image: 'guide-img-icon',
      title: 'Опытный гид',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      image: 'safety-img-icon',
      title: 'Безопасный поход',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      image: 'price-rag-icon',
      title: 'Лояльные цены',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    }
  ];
  destinations = [
    {
      image: 'sea-boats',
      title: 'Озеро возле гор',
      subtitle: 'романтическое приключение',
      price: '480',
      rating: '4.9'
    },
    {
      image: 'starry-mountains',
      title: 'Ночь в горах',
      subtitle: 'в компании друзей',
      price: '500',
      rating: '4.5'
    },
    {
      image: 'mountain-cliff',
      title: 'Растяжка в горах',
      subtitle: 'для тех, кто забоится о себе',
      price: '230',
      rating: '5.0'
    }
  ];
  blogPost = [
    {
      image: 'Italian',
      title: 'Красивая Италия, какая она в реальности?',
      text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      date: '01/04/2023'
    },
    {
      image: 'streets-blog',
      title: 'Как подготовиться к путешествию в одиночку?',
      text: 'Для современного мира базовый вектор развития предполагает.',
      date: '01/04/2023'
    },
    {
      image: 'flight-view',
      title: 'Долой сомнения! Весь мир открыт для вас!',
      text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
      date: '01/04/2023'
    },
    {
      image: 'mosque',
      title: 'Индия ... летим?',
      text: 'Для современного мира базовый.',
      date: '01/04/2023'
    }
  ];
}