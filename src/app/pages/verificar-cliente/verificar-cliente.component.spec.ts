import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerificarClienteComponent } from './verificar-cliente.component';

describe('VerificarClienteComponent', () => {
  let component: VerificarClienteComponent;
  let fixture: ComponentFixture<VerificarClienteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VerificarClienteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VerificarClienteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
