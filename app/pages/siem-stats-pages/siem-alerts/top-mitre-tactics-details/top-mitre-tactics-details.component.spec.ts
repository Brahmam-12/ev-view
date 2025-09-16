import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopMitreTacticsDetailsComponent } from './top-mitre-tactics-details.component';

describe('TopMitreTacticsDetailsComponent', () => {
  let component: TopMitreTacticsDetailsComponent;
  let fixture: ComponentFixture<TopMitreTacticsDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TopMitreTacticsDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TopMitreTacticsDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
