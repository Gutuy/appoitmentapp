import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ReservationComponent } from './reservation/reservation.component';
import { ReservationFormComponent } from './reservation-form/reservation-form.component';
export const routes: Routes = [
    {
        path:'',component:HomeComponent,

    },
    {
        path:'list',component:ReservationComponent
    },
    {
        path:'new',component:ReservationFormComponent
    },
    {
        path:'edit/:id',component:ReservationFormComponent
    }
];
