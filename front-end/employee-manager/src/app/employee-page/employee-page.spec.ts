import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EmployeePage } from './employee-page';

describe('EmployeePage', () => {
  let component: EmployeePage;
  let fixture: ComponentFixture<EmployeePage>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeePage],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeePage);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads employees on initialization', () => {
    const request = httpTesting.expectOne('/home/get');
    request.flush([
      {
        id: 1,
        name: 'Test Employee',
        email: 'test@example.com',
        jobTittle: 'Developer',
        phone: '123',
        imgURL: ''
      }
    ]);
    fixture.detectChanges();

    expect(component.employeeList()).toHaveLength(1);
  });

  it('filters employees by name', () => {
    const request = httpTesting.expectOne('/home/get');
    request.flush([
      {
        id: 1,
        name: 'Test Employee',
        email: 'test@example.com',
        jobTittle: 'Developer',
        phone: '123',
        imgURL: ''
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        jobTittle: 'Designer',
        phone: '456',
        imgURL: ''
      }
    ]);

    component.searchTerm.set('jane');

    expect(component.filteredEmployeeList()).toHaveLength(1);
    expect(component.filteredEmployeeList()[0].name).toBe('Jane Smith');
  });
});
