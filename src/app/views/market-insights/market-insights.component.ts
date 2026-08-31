import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MarketService } from '../../core/services/market.service';
import { NavigationService } from '../../core/services/navigation.service';

@Component({
  selector: 'app-market-insights',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './market-insights.component.html',
  host: { style: 'display:flex;flex:1;overflow:hidden;' },
})
export class MarketInsightsComponent {
  readonly market = inject(MarketService);
  readonly nav = inject(NavigationService);

  readonly stats = this.market.sampleData.stats;
  readonly districts = this.market.sampleData.districts;
  readonly trendRows = this.market.sampleData.trendRows;
}
