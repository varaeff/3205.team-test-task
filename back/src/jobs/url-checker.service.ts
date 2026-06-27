import { Injectable } from '@nestjs/common';

@Injectable()
export class UrlCheckerService {
  async check(url: string, signal: AbortSignal): Promise<Response> {
    return fetch(url, {
      method: 'HEAD',
      signal,
    });
  }

  async delayRandom(): Promise<void> {
    const ms = Math.floor(Math.random() * 10_001);

    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
