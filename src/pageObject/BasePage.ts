export class BasePage {
  constructor(private readonly url: string) {}

  async open(): Promise<void> {
    await browser.url(this.url);
  }
}
