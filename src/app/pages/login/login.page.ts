import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../services/api.interfaces';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
})
export class LoginPage implements OnInit {

  credentials: LoginRequest = {
    identifier: '',
    password: '',
    method: 0
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController
  ) { }

  ngOnInit() { }

  async login() {
    if (!this.credentials.identifier || !this.credentials.password) {
      this.presentToast('Por favor, ingrese sus credenciales.', 'warning');
      return;
    }

    this.authService.login(this.credentials).subscribe({
      next: () => {
        this.presentToast('¡Inicio de sesión exitoso!', 'success');
      },
      error: (err) => {
        const msg = err.error?.message || 'Error al iniciar sesión. Verifique sus credenciales.';
        this.presentToast(msg, 'danger');
      }
    });
  }

  goToRegister() {
    this.router.navigateByUrl('/register');
  }

  async openForgotPasswordModal() {
    this.presentToast('Funcionalidad "Olvidé mi contraseña" en desarrollo.', 'secondary');
  }

  async presentToast(message: string, color: 'success' | 'danger' | 'warning' | 'secondary') {
    const toast = await this.toastController.create({
      message: message,
      duration: 3000,
      color: color,
      position: 'bottom'
    });
    toast.present();
  }
}