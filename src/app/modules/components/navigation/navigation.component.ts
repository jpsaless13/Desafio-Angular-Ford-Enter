import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.Service';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-side-bar',
  imports: [RouterLink, RouterLinkActive, CommonModule, RouterOutlet],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css'
})
export class SideBarComponent {

  sidebar: boolean = false;
  #authService = inject(AuthService);

 toggleSidebar() {
    this.sidebar = !this.sidebar;
  }

  
  logout(): void {
    this.#authService.logout();
    
  }



}
