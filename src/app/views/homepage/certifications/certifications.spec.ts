import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Certifications } from './certifications';

describe('Certifications', () => {
  let component: Certifications;
  let fixture: ComponentFixture<Certifications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Certifications],
    }).compileComponents();

    fixture = TestBed.createComponent(Certifications);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should hide the obtained Certifications sub-section when none is obtained', () => {
    const certifsSection = fixture.nativeElement.querySelector(
      '[data-testid="obtained-certifications-section"]',
    );
    expect(certifsSection).toBeNull();
  });

  it('should display the obtained Formations sub-section grouped by site without "Certifications <site>"', () => {
    const formationsSection = fixture.nativeElement.querySelector(
      '[data-testid="obtained-formations-section"]',
    ) as HTMLElement | null;
    expect(formationsSection).not.toBeNull();

    const sectionTitle = formationsSection?.querySelector('h3')?.textContent?.trim();
    expect(sectionTitle).toBe('Formations');

    const siteHeadings = Array.from(
      formationsSection?.querySelectorAll('h4') ?? [],
      (el) => (el as HTMLElement).textContent?.trim() ?? '',
    );
    expect(siteHeadings).toEqual(['Claude Academy', 'Google', 'Dyma']);
  });

  it('should show the Certifications sub-section when at least one certification is obtained', () => {
    component['certifications'].update((list) =>
      list.map((c) =>
        c.id === '13'
          ? { ...c, status: 'obtained', image: 'certifications/certif-claude-101.png' }
          : c,
      ),
    );
    fixture.detectChanges();

    const certifsSection = fixture.nativeElement.querySelector(
      '[data-testid="obtained-certifications-section"]',
    ) as HTMLElement | null;
    expect(certifsSection).not.toBeNull();
    expect(certifsSection?.querySelector('h3')?.textContent?.trim()).toBe('Certifications');
  });
});
