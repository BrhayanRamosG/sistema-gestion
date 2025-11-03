import { Component, Input } from '@angular/core';
import { Profile } from '../../models/profile.interface';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-profile-detail',
  imports: [JsonPipe],
  templateUrl: './profile-detail.component.html',
  styleUrl: './profile-detail.component.css',
})
export class ProfileDetailComponent {
  @Input() data?: Profile;
}
