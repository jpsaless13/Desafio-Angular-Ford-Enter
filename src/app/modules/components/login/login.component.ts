import { AuthService } from '../../services/auth.Service'; 
import { CommonModule } from '@angular/common'; 
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule 
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  isLoading = false;
  errorMessage ?: string | null;
  username = '';
  password = '';
  

  constructor(
    private router: Router,
    private authService: AuthService 
  ) { }

  login() {

    this.isLoading = true;
    this.errorMessage = null;

    
    const credentials = {
      nome: this.username,
      senha: this.password
    };

  
    this.authService.login(credentials).subscribe({
      
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/home']);
      },

      error: (err: any) => {
        this.isLoading = false;

        if (err.error && err.error.message) {
          this.errorMessage = err.error.message;
        } else {
          this.errorMessage = "Falha na comunicação com o servidor.";
        }
        this.errorMessage = 'Digite uma senha ou usuário válido!';
      }
    });
  }

}