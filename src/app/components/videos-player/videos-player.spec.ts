import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideosPlayer } from './videos-player';

describe('VideosPlayer', () => {
  let component: VideosPlayer;
  let fixture: ComponentFixture<VideosPlayer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideosPlayer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideosPlayer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
