import { mkdir } from 'node:fs/promises';
import type { Page } from '@playwright/test';

export class ScreenshotUtil {
    // This helper is available for targeted screenshots in custom diagnostics.
    static async capture(page: Page, name: string): Promise<void> {
        const directory = 'test-results/screenshots';
        await mkdir(directory, { recursive: true });
        await page.screenshot({ path: `${directory}/${name}.png`, fullPage: true });
    }
}