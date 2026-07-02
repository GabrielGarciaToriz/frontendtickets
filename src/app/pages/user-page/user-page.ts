import { Component } from '@angular/core';
import { CardUser } from "../../shared/molecules/card-user/card-user";
import { UserService } from '../../core/services/user.service';
import { Observable } from 'rxjs';
import { TicketsTable } from "../../shared/organisms/tickets-table/tickets-table";
import { TicketForm } from "../../shared/organisms/ticket-form/ticket-form";
import { TicketsTableUser } from "../../shared/organisms/tickets-table-user/tickets-table-user";

@Component({
  selector: 'app-user-page',
  imports: [CardUser, TicketsTable, TicketForm, TicketsTableUser],
  templateUrl: './user-page.html',
})
export class UserPage {
 

  

}
