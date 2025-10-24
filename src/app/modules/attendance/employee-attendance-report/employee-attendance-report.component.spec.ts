import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { EmployeeAttendanceReportComponent } from './employee-attendance-report.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ConfigService } from 'src/app/services/config.service';

describe('EmployeeAttendanceReportComponent', () => {
  let component: EmployeeAttendanceReportComponent;
  let fixture: ComponentFixture<EmployeeAttendanceReportComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ EmployeeAttendanceReportComponent ],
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

    fixture = TestBed.createComponent(EmployeeAttendanceReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
