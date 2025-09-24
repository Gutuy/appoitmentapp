import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import{FormsModule,ReactiveFormsModule, Validators} from '@angular/forms';
import{FormGroup,FormBuilder} from '@angular/forms';
import { OnInit } from '@angular/core';
import { Reservation } from '../models/reservation';
import { ReservationsService } from '../reservation/reservation.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HomeComponent } from "../home/home.component";
@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, HomeComponent],
  templateUrl: './reservation-form.component.html',
  styleUrl: './reservation-form.component.css'
})
export class ReservationFormComponent implements OnInit {

constructor(private formBuilder:FormBuilder,
  private reservationService:ReservationsService,
  private route:ActivatedRoute,
  private router:Router
){

}


  ngOnInit(): void {
 this.reservationform=this.formBuilder.group({
  checkinDate:['',Validators.required],
  checkoutDate:['',Validators.required],
  guestname:['',Validators.required],
  guestemail:['',[Validators.required,Validators.email]],
  room:['',Validators.required]
 })
 let id=this.route.snapshot.paramMap.get('id');
if(id){
  let reservations=this.reservationService.getreservationsbyid(id);
  if(reservations)
  this.reservationform.patchValue(reservations);
}

}
reservationform:FormGroup=new FormGroup({});
onSubmit(){
// if(this.reservationform.valid){
//   console.log("valid");
// }
let reservation:Reservation=this.reservationform.value;
 let id=this.route.snapshot.paramMap.get('id');
 if(id){
  
  this.reservationService.updateReservation(id,reservation);
 }
 else
{
  
this.reservationService.addreservation(reservation);

}
this.router.navigate(['/list']);

}
}
