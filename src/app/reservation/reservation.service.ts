import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';
@Injectable({
  providedIn: 'root'
})
export class ReservationsService {

  constructor() { 
   let SavedReservation= localStorage.getItem("reservation");
   this.reservations=SavedReservation? JSON.parse(SavedReservation) :[];
  }
  private reservations:Reservation[]=[];
  getreservations():Reservation[]{
    return this.reservations;
  }

  getreservationsbyid(id:string):Reservation | undefined{
return this.reservations.find(res=>res.id===id)
  }

  addreservation(reservation:Reservation):void{
    reservation.id=Date.now().toString();
    this.reservations.push(reservation);
    localStorage.setItem("reservation",JSON.stringify(this.reservations));
  }

  deleteReservation(id:string):void{
    let indexed= this.reservations.findIndex(res=>res.id===id);
    this.reservations.splice(indexed,1);
    localStorage.setItem("reservation",JSON.stringify(this.reservations));

  }

  updateReservation(id:string,updatedreservation:Reservation):void{
    let indexed=this.reservations.findIndex(res=>res.id===id);
    this.reservations[indexed]=updatedreservation;
    localStorage.setItem("reservation",JSON.stringify(this.reservations));

  }
}
