import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteVentasComponent } from './cliente-ventas';

describe('ClienteVentas', () => {
  let component: ClienteVentasComponent;
  let fixture: ComponentFixture<ClienteVentasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteVentasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClienteVentasComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
