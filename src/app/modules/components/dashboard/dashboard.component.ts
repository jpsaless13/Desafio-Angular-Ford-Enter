import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';
import { DataService } from '../../services/api.service';
import { VehicleModel } from '../../interfaces/vehicle-model.interface';
import { VehicleData } from '../../interfaces/vehicle-data.interface';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit, OnDestroy {
  private dataService = inject(DataService);
  private searchSubject = new Subject<string>();
  private searchSubscription?: Subscription;

  public vehicleModels: VehicleModel[] = [];
  public selectedVehicle: VehicleModel | undefined;
  public selectedVehicleId: number | null = null;

  public vehicleData: VehicleData | null = null;
  public searchedVin = '';
  
  public isLoading = false;
  public isSearching = false;
  public errorMessage = '';

  ngOnInit(): void {
    this.loadVehicleList();
    
    this.searchSubscription = this.searchSubject.pipe(
      debounceTime(800),
      distinctUntilChanged(),
      filter(term => term.length > 0)
    ).subscribe(term => this.performSearch(term));
  }

  ngOnDestroy(): void {
    this.searchSubscription?.unsubscribe();
  }

  onInputVin(value: string): void {
    this.searchedVin = value;
    this.searchSubject.next(value);

  }

  onSearchButton(): void {
    if (this.searchedVin) this.performSearch(this.searchedVin);
  }

  loadVehicleList(): void {
    this.isLoading = true;


    this.dataService.getModels().subscribe({
      next: (vehicles: VehicleModel[]) => {
        
        this.vehicleModels = vehicles || [];

        if (this.vehicleModels.length > 0) {
       
          this.selectedVehicleId = this.vehicleModels[0].id;
          this.onVehicleChange();
        } else {
            console.warn('A lista de veículos veio vazia!');
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao conectar com servidor:', err);
        this.errorMessage = 'Erro ao carregar lista de veículos.';
        this.isLoading = false;
      }
    });
  }

  onVehicleChange(): void {
    if (!this.selectedVehicleId) return;
    
    this.selectedVehicle = this.vehicleModels.find(v => v.id === this.selectedVehicleId);
    
    console.log('Veículo selecionado:', this.selectedVehicle);
  }

  private performSearch(vin: string): void {
    const formattedVin = vin.trim().toUpperCase();
    if (!formattedVin) return;

    this.isSearching = true;
    this.errorMessage = '';
    this.vehicleData = null;

    this.dataService.getTableData(formattedVin).subscribe({
      next: (result: any) => {
        console.log('Dados do VIN:', result);
        this.vehicleData = { ...result, vin: formattedVin };
        this.isSearching = false;

        if (result.id) {
            const carroNaLista = this.vehicleModels.find(v => v.id === result.id);
            
            if (carroNaLista) {
                this.selectedVehicleId = carroNaLista.id;
                this.onVehicleChange(); 
            }
        }
      },
      error: (err) => {
        console.error(err);
        this.isSearching = false;
        this.errorMessage = 'VIN não encontrado ou erro na busca.';
      }
    });
  }
}