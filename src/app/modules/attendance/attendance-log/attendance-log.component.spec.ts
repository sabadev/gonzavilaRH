import { ComponentFixture, TestBed, waitForAsync, fakeAsync, tick } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { of } from 'rxjs';
import { AttendanceLogComponent } from './attendance-log.component';
import { AttendanceService } from 'src/app/services/attendance.service';
import { AuthService } from 'src/app/services/auth.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

describe('AttendanceLogComponent', () => {
  let component: AttendanceLogComponent;
  let fixture: ComponentFixture<AttendanceLogComponent>;
  let attendanceService: jasmine.SpyObj<AttendanceService>;
  let authService: jasmine.SpyObj<AuthService>;

  beforeEach(waitForAsync(() => {
    const attendanceServiceSpy = jasmine.createSpyObj('AttendanceService', ['getRecentLogs', 'registerLogWithPhoto']);
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['getEmployeeId']);

    TestBed.configureTestingModule({
      declarations: [ AttendanceLogComponent ],
      imports: [
        IonicModule.forRoot(),
        HttpClientTestingModule
      ],
      providers: [
        { provide: AttendanceService, useValue: attendanceServiceSpy },
        { provide: AuthService, useValue: authServiceSpy }
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(AttendanceLogComponent);
    component = fixture.componentInstance;
    attendanceService = TestBed.inject(AttendanceService) as jasmine.SpyObj<AttendanceService>;
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;

    authService.getEmployeeId.and.returnValue(1);
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load recent logs on init', fakeAsync(() => {
    const mockLogs = [{ log_type: 'entry', log_time: new Date().toISOString() }];
    attendanceService.getRecentLogs.and.returnValue(Promise.resolve(mockLogs));

    fixture.detectChanges(); // This calls ngOnInit
    tick(); // process promises

    expect(attendanceService.getRecentLogs).toHaveBeenCalledWith(1);
    expect(component.recentLogs).toEqual(mockLogs as any);
  }));

  it('should call registerAttendanceWithPhoto on attendance registration', fakeAsync(() => {
    attendanceService.registerLogWithPhoto.and.returnValue(Promise.resolve({ success: true }));
    component.employeeId = 1;
    component.photo = new File([], 'test.jpg');

    component.registerAttendanceWithPhoto('entry');
    tick();

    expect(attendanceService.registerLogWithPhoto).toHaveBeenCalled();
  }));

  it('should update UI after successful registration', fakeAsync(() => {
    attendanceService.registerLogWithPhoto.and.returnValue(Promise.resolve({ success: true }));
    attendanceService.getRecentLogs.and.returnValue(Promise.resolve([]));
    component.employeeId = 1;
    component.photo = new File([], 'test.jpg');

    component.registerAttendanceWithPhoto('entry');
    tick();

    expect(component.loading).toBeFalse();
    expect(component.photoPreviewUrl).toBeNull();
  }));
});
