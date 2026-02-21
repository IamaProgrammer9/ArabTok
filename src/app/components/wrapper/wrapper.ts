import { Component, Input, Type } from '@angular/core';

@Component({
  selector: 'app-wrapper',
  imports: [],
  templateUrl: './wrapper.html',
  styleUrl: './wrapper.scss',
})
export class Wrapper {
  @Input() childComponent!: Type<any>;
}
