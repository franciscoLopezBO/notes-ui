import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface ToastLink {
  text: string;
  url: string;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastData = new BehaviorSubject<{ type:string, message: string; link?: ToastLink } | null>(null);
  toast$ = this.toastData.asObservable();

  show(type: string, message: string, link?: ToastLink) {
    this.toastData.next({ type, message, link });
    setTimeout(() => this.toastData.next(null), 4000);
  }

  hide() {
    this.toastData.next(null);
  }
}
