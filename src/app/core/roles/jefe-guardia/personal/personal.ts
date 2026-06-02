import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import PersonalList from '../../personal/pages/personal-list/personal-list';
//import { Personal as personalComponente } from '../../logistica/pages/personal/personal';
//import  { Personal as PersonalList } from '../../../personal/pages/personal-list/personal-list';
@Component({
  selector: 'app-personal-jefeGuardia',
  imports: [MatCardModule, MatButtonModule,
    PersonalList
  ],
  templateUrl: './personal.html',
  styleUrl: './personal.css',
})
export class Personal{

}
