import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteListaComponent } from './cliente-lista';

describe('ClienteLista', () => {
  let component: ClienteListaComponent;
  let fixture: ComponentFixture<ClienteListaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteListaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClienteListaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
