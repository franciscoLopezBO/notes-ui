import { Component, OnInit } from '@angular/core';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.css']
})
export class ToastComponent implements OnInit {
  message: string | null = null;
  link?: { text: string; url: string };
  type?: string = 'success';

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    this.toastService.toast$.subscribe(data => {
      this.message = data?.message || null;
      this.link = data?.link;
      this.type = data?.type;
    });
  }

  close() {
    this.toastService.hide();
  }
}
