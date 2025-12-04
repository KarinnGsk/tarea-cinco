import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { AccountCreationRequest } from '../../services/api.interfaces';
import { PhoneVerificationService } from '../../services/phone-verification.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
})
export class RegisterPage implements OnInit {

  fullName: string = '';
  email = '';
  password = '';
  phoneNumber = '';
  acceptTerms = false;

  constructor(
    private router: Router,
    private toastController: ToastController,
    private phoneVerifyService: PhoneVerificationService
  ) { }

  ngOnInit() { }

  async register() {
    if (!this.fullName || !this.email || !this.password || !this.phoneNumber || !this.acceptTerms) {
      this.presentToast('Debe completar todos los campos y aceptar los términos.', 'warning');
      return;
    }

    const names = this.fullName.split(' ').slice(0, -1).join(' ').trim();
    const surnames = this.fullName.split(' ').slice(-1).join(' ').trim();

    if (!names || !surnames) {
        this.presentToast('El nombre completo debe incluir nombre(s) y apellido(s).', 'warning');
        return;
    }

    const registrationData: AccountCreationRequest = {
      names: names,
      surnames: surnames,
      address: null,
      phoneNumber: this.phoneNumber,
      email: this.email,
      password: this.password,
      fcmToken: null
    };

    this.phoneVerifyService.setTempData(registrationData);
    this.router.navigateByUrl('/phone-verification');
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }

  async presentToast(message: string, color: 'success' | 'danger' | 'warning') {
    const toast = await this.toastController.create({
      message: message,
      duration: 3000,
      color: color,
      position: 'bottom'
    });
    toast.present();
  }
}