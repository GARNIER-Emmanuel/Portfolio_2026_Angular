import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Certification } from '../../../../shared/interfaces';
import { DialogCertif } from './dialog-certif';

describe('DialogCertif', () => {
  let component: DialogCertif;
  let fixture: ComponentFixture<DialogCertif>;

  const mockCertification: Certification = {
    id: '19',
    name: 'Claude 101',
    image: 'certifications/certif-claude-101.png',
    image_minimize: 'certifications/certif-claude-101-640-452.png',
    obtained_date: '2026',
    description: 'Description de test',
    site: 'Claude Academy',
    link: 'https://academy.claude.com/',
    pdf: 'certifications/claude-academy-badge-claude-101.pdf',
    kind: 'formation',
    status: 'obtained',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogCertif],
      providers: [{ provide: MAT_DIALOG_DATA, useValue: mockCertification }],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogCertif);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
