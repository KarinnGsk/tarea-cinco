import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { PhoneVerificationService } from '../../services/phone-verification.service';
import { AccountCreationRequest } from '../../services/api.interfaces';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-phone-verification',
  templateUrl: './phone-verification.page.html',
})
export class PhoneVerificationPage implements OnInit {

  verificationCode: string = '';
  registrationData: AccountCreationRequest | null = null;
  phoneNumber: string = '';

  constructor(
    private router: Router,
    private toastController: ToastController,
    private phoneVerifyService: PhoneVerificationService,
    private authService: AuthService
  ) { }

  ngOnInit() {
    this.registrationData = this.phoneVerifyService.getTempData();

    if (!this.registrationData) {
      this.router.navigateByUrl('/register', { replaceUrl: true });
      return;
    }

    this.phoneNumber = this.registrationData.phoneNumber;
    this.sendVerificationToken();
  }

  sendVerificationToken() {
    this.phoneVerifyService.initiateVerification(this.phoneNumber).subscribe({
      next: () => {
        this.presentToast(`Token enviado a ${this.phoneNumber}`, 'success');
      },
      error: (err) => {
        const msg = err.error?.message || 'Error al enviar el token. Intente de nuevo.';
        this.presentToast(msg, 'danger');
      }
    });
  }

  verifyAndCreateAccount() {
    if (this.verificationCode.length !== 6) {
      this.presentToast('El código de verificación no es válido.', 'warning');
      return;
    }

    if (!this.registrationData) return;

    this.phoneVerifyService.verifyToken(this.phoneNumber, this.verificationCode).subscribe({
      next: () => {
        this.presentToast('Número verificado correctamente. Creando cuenta...', 'success');

        this.phoneVerifyService.createAccount(this.registrationData!).subscribe({
          next: (res) => {
            this.authService.saveAuthData(res.token, res.id);
            this.presentToast('¡Cuenta creada y sesión iniciada!', 'success');
          },
          error: (err) => {
            const msg = err.error?.message || 'Error al crear la cuenta.';
            this.presentToast(msg, 'danger');
          }
        });

      },
      error: (err) => {
        const msg = err.error?.message || 'Error al verificar el token.';
        this.presentToast(msg, 'danger');
      }
    });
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