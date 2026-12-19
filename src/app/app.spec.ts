import { TestBed } from '@angular/core/testing';
import { App } from './app';

it('increments and resets the counter', async () => {
  await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  const fixture = TestBed.createComponent(App);
  fixture.detectChanges();
  const root = fixture.nativeElement as HTMLElement;
  const buttons = root.querySelectorAll('button');
  for (const [index, expected] of [[0, '1'], [1, '0']] as const) {
    buttons[index].click();
    fixture.detectChanges();
    expect(root.querySelector('output')?.textContent).toBe(expected);
  }
});
