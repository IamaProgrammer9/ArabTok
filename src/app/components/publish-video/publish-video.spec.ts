import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublishVideo } from './publish-video';

describe('PublishVideo', () => {
  let component: PublishVideo;
  let fixture: ComponentFixture<PublishVideo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublishVideo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublishVideo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
