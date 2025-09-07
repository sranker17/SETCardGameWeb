import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type CardColor = 'g' | 'r' | 'p';
type CardShape = 'd' | 'o' | 's';
type CardQuantity = '1' | '2' | '3';

@Component({
  selector: 'app-card-svg',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg [attr.width]="width" [attr.height]="height" viewBox="0 0 100 144" xmlns="http://www.w3.org/2000/svg">
  <rect x="1" y="1" width="98" height="142" rx="8" ry="8" fill="#fff" [attr.stroke]="selectionBorder || '#ccc'" [attr.stroke-width]="selectionBorder ? 6 : 1.5"/>
      <ng-container *ngFor="let idx of symbolIndexes; let i = index">
        <g [attr.transform]="symbolTransform(i)">
          <ng-container [ngSwitch]="shape">
            <polygon *ngSwitchCase="'d'" [attr.points]="diamondPoints" [attr.fill]="fillColor" [attr.stroke]="strokeColor" stroke-width="2" />
            <ellipse *ngSwitchCase="'o'" cx="50" cy="72" rx="24" ry="14" [attr.fill]="fillColor" [attr.stroke]="strokeColor" stroke-width="2" />
            <path *ngSwitchCase="'s'" [attr.d]="squigglePath" [attr.fill]="fillColor" [attr.stroke]="strokeColor" stroke-width="2" />
          </ng-container>
        </g>
      </ng-container>
    </svg>
  `,
  styles: ``
})
export class CardSvgComponent {
  @Input() color: CardColor = 'g';
  @Input() shape: CardShape = 'd';
  @Input() quantity: CardQuantity = '1';
  @Input() width = 100;
  @Input() height = 144;
  @Input() selectionBorder: string | null = null;

  get strokeColor(): string {
    switch (this.color) {
      case 'g': return '#1a8f2a';
      case 'r': return '#c62828';
      case 'p': return '#6a1b9a';
      default: return '#000000';
    }
  }
  get fillColor(): string { return this.strokeColor; }

  get symbolIndexes(): number[] {
    const q = parseInt(this.quantity, 10);
    return Array.from({ length: q }, (_, i) => i);
  }

  symbolTransform(i: number): string {
    const q = parseInt(this.quantity, 10);
    const offsets: Record<number, number[]> = {
      1: [0],
      2: [-18, 18],
      3: [-28, 0, 28]
    } as any;
    const dy = offsets[q][i];
    return `translate(0, ${dy})`;
  }

  get diamondPoints(): string {
    // diamond centered at (50,72)
    const w = 28, h = 18;
    return `${50},${72 - h} ${50 + w},72 ${50},${72 + h} ${50 - w},72`;
  }

  get squigglePath(): string {
    // simple bezier squiggle
    return `M 30 72 C 40 50, 60 94, 70 72 C 60 50, 40 94, 30 72 Z`;
  }
}


