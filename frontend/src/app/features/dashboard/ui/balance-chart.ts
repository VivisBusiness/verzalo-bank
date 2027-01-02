import { Component, computed, input } from '@angular/core';
import { formatMoney } from '../../../shared/utils/money';
import { moneyToMinorUnits } from '../../../shared/utils/money';
import { BalancePointModel } from '../models/financial-summary.model';

@Component({
  selector: 'app-balance-chart',
  template: `
    <figure>
      <svg
        viewBox="0 0 700 210"
        role="img"
        aria-labelledby="balance-chart-title balance-chart-description"
      >
        <title id="balance-chart-title">Evolución del balance neto</title>
        <desc id="balance-chart-description">
          Gráfica con balance final {{ finalBalance() }}. Consulte la tabla siguiente para todos los
          valores.
        </desc>
        @for (line of gridLines(); track line) {
          <line [attr.x1]="0" [attr.x2]="700" [attr.y1]="line" [attr.y2]="line" />
        }
        @if (polygonPoints()) {
          <polygon [attr.points]="areaPoints()" />
          <polyline [attr.points]="polygonPoints()" />
          @for (point of plottedPoints(); track point.label) {
            <circle
              [attr.cx]="point.x"
              [attr.cy]="point.y"
              r="4"
              [attr.aria-label]="point.label + ': ' + formatMoney(point.balance)"
            />
          }
        }
      </svg>
      <figcaption class="sr-only">
        <table>
          <caption>
            Valores alternativos de la gráfica de balance
          </caption>
          <thead>
            <tr>
              <th scope="col">Fecha</th>
              <th scope="col">Balance</th>
            </tr>
          </thead>
          <tbody>
            @for (point of points(); track point.label) {
              <tr>
                <th scope="row">{{ point.label }}</th>
                <td>{{ formatMoney(point.balance) }}</td>
              </tr>
            }
          </tbody>
        </table>
      </figcaption>
    </figure>
  `,
  styles: `
    figure {
      margin: 0;
    }

    svg {
      width: 100%;
      height: 210px;
    }

    line {
      stroke: #dfe7f3;
      stroke-width: 1;
    }

    polygon {
      fill: rgb(76 141 240 / 12%);
    }

    polyline {
      fill: none;
      stroke: #397fe4;
      stroke-width: 4;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    circle {
      fill: #397fe4;
      stroke: #fff;
      stroke-width: 3;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
  `,
})
export class BalanceChart {
  readonly points = input<readonly BalancePointModel[]>([]);
  protected readonly formatMoney = formatMoney;
  protected readonly gridLines = computed(() => [30, 75, 120, 165, 210]);

  protected readonly plottedPoints = computed(() => {
    const points = this.points();
    if (points.length === 0) return [];
    const values = points.map((point) => moneyToMinorUnits(point.balance.amount));
    const min = values.reduce((current, value) => (value < current ? value : current));
    const max = values.reduce((current, value) => (value > current ? value : current));
    const range = max - min || 1n;
    return points.map((point, index) => ({
      label: point.label,
      balance: point.balance,
      x: points.length === 1 ? 350 : (index * 700) / (points.length - 1),
      y: 180 - Number(((values[index] - min) * 15000n) / range) / 100,
    }));
  });

  protected readonly polygonPoints = computed(() =>
    this.plottedPoints()
      .map((point) => `${point.x},${point.y}`)
      .join(' '),
  );

  protected readonly areaPoints = computed(() => {
    const line = this.polygonPoints();
    if (!line) return '';
    return `0,210 ${line} 700,210`;
  });

  protected readonly finalBalance = computed(() => {
    const points = this.points();
    return points.length > 0 ? formatMoney(points[points.length - 1].balance) : '$ 0.00';
  });
}
