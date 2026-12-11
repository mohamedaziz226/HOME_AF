import { Pipe, PipeTransform } from '@angular/core';

/**
 * Custom pipe: truncates a text to a maximum length and appends '...' if needed.
 * Usage in template: {{ product.description | truncate:100 }}
 *
 * Example: "Un magnifique canapé en tissu..."  (long text cut to 100 chars)
 */
@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit: number = 100): string {
    if (!value) {
      return '';
    }
    if (value.length <= limit) {
      return value;
    }
    return value.slice(0, limit).trim() + '...';
  }
}
