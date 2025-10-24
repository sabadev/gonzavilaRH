import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { PayrollMovementsComponent } from './payroll-movements.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ConfigService } from 'src/app/services/config.service';

describe('PayrollMovementsComponent', () => {
  let component: PayrollMovementsComponent;
  let fixture: ComponentFixture<PayrollMovementsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PayrollMovementsComponent ],
      imports: [
        IonicModule.forRoot(),
        HttpClientTestingModule
      ],
      providers: [
        {
          provide: ConfigService,
          useValue: {
            setApiUrl: () => {},
            apiUrl: 'http://test-api.com'
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PayrollMovementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
