import { TestBed } from '@angular/core/testing';
import { ConfigService } from './config.service';

describe('ConfigService', () => {
  let service: ConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConfigService);
    // Set a dummy value for the tests
    service.setApiUrl('http://test-api.com');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have an api url', () => {
    expect(service.apiUrl).toBe('http://test-api.com');
  });
});
