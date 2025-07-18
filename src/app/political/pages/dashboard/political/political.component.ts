import { Component, OnInit, inject } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { FiltrosService } from '../../services/filtros.service';
import { NgApexchartsModule } from 'ng-apexcharts';
import { FormsModule } from '@angular/forms';
import { signal } from '@angular/core';

@Component({
  selector: 'app-political',
  templateUrl: './political.component.html',
  styleUrls: ['./political.component.scss'],
  standalone: true,
  imports: [NgApexchartsModule, FormsModule]
})
export class PoliticalComponent implements OnInit {
  provincias: signal<any[]> = signal<any[]>([]);
  municipios: any[] = [];
  circunscripciones: any[] = [];
  ciudadSecciones: any[] = [];
  sectorParajes: any[] = [];
  recintos: any[] = [];
  colegios: any[] = [];

  selectedProvincia = '';
  selectedMunicipio = '';
  selectedCircunscripcion = '';
  selectedCiudadSeccion = '';
  selectedSectorParaje = '';
  selectedRecinto = '';
  selectedColegio = '';

  private filtrosService = inject(FiltrosService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.filtrosService.getProvincias().subscribe(provincias => {
      this.provincias.set(provincias);
      console.log('Provincias cargadas:', provincias);
      this.cdr.detectChanges();
    });
  }

  onProvinciaChange() {
    this.selectedMunicipio = '';
    this.selectedCircunscripcion = '';
    this.selectedCiudadSeccion = '';
    this.selectedSectorParaje = '';
    this.selectedRecinto = '';
    this.selectedColegio = '';
    this.municipios = [];
    this.circunscripciones = [];
    this.ciudadSecciones = [];
    this.sectorParajes = [];
    this.recintos = [];
    this.colegios = [];
    if (this.selectedProvincia) {
      this.filtrosService.getMunicipiosPorProvincia(Number(this.selectedProvincia)).subscribe(municipios => {
        this.municipios = municipios;
        console.log('Municipios cargados:', municipios);
        this.cdr.markForCheck();
      });
      this.filtrosService.getCircunscripcionesPorProvincia(Number(this.selectedProvincia)).subscribe(circunscripciones => {
        this.circunscripciones = circunscripciones;
        console.log('Circunscripciones cargadas:', circunscripciones);
        this.cdr.markForCheck();
      });
    }
  }

  onMunicipioChange() {
    this.selectedCiudadSeccion = '';
    this.selectedSectorParaje = '';
    this.selectedRecinto = '';
    this.selectedColegio = '';
    this.ciudadSecciones = [];
    this.sectorParajes = [];
    this.recintos = [];
    this.colegios = [];
    if (this.selectedMunicipio) {
      this.filtrosService.getCiudadSeccionPorMunicipio(Number(this.selectedMunicipio)).subscribe(ciudadSecciones => {
        this.ciudadSecciones = ciudadSecciones;
        console.log('CiudadSecciones cargadas:', ciudadSecciones);
        this.cdr.markForCheck();
      });
    }
  }

  onCircunscripcionChange() {
    this.selectedRecinto = '';
    this.selectedColegio = '';
    this.recintos = [];
    this.colegios = [];
    if (this.selectedCircunscripcion) {
      this.filtrosService.getRecintosPorCircunscripcion(Number(this.selectedCircunscripcion)).subscribe(recintos => {
        this.recintos = recintos;
        console.log('Recintos cargados:', recintos);
        this.cdr.markForCheck();
      });
    }
  }

  onCiudadSeccionChange() {
    this.selectedSectorParaje = '';
    this.sectorParajes = [];
    if (this.selectedCiudadSeccion) {
      this.filtrosService.getSectorParajePorCiudadSeccion(Number(this.selectedCiudadSeccion)).subscribe(sectorParajes => {
        this.sectorParajes = sectorParajes;
        console.log('SectorParajes cargados:', sectorParajes);
        this.cdr.markForCheck();
      });
    }
  }

  onRecintoChange() {
    this.selectedColegio = '';
    this.colegios = [];
    if (this.selectedRecinto) {
      this.filtrosService.getColegiosPorRecinto(Number(this.selectedRecinto)).subscribe(colegios => {
        this.colegios = colegios;
        console.log('Colegios cargados:', colegios);
        this.cdr.markForCheck();
      });
    }
  }
} 