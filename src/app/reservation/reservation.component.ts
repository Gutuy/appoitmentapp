import { Component } from '@angular/core';
import { ReservationsService } from './reservation.service';
import { Reservation } from '../models/reservation';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { RouterModule } from '@angular/router';
import { HomeComponent } from "../home/home.component";
@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule, HomeComponent],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css'
})
export class ReservationComponent implements OnInit {

reservations:Reservation[]=[];
constructor(private reservationService:ReservationsService){

}
  ngOnInit(): void {
   this.reservations=this.reservationService.getreservations(); 
  }
deleteReservation(id:string){
  this.reservationService.deleteReservation(id);
}
}
