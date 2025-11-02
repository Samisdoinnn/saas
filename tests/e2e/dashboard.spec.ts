import { test, expect } from '@playwright/test';

test.describe('BehaviorIQ Dashboard - E2E Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the app
    await page.goto('http://localhost:3003');
  });

  test.describe('Landing Page', () => {
    test('should display landing page with branding', async ({ page }) => {
      await expect(page.locator('h1')).toContainText('BehaviorIQ');
      await expect(page.locator('text=Sign in with Google')).toBeVisible();
    });

    test('should have responsive navigation', async ({ page }) => {
      const nav = page.locator('nav');
      await expect(nav).toBeVisible();
    });
  });

  test.describe('Dashboard Pages - All 11 Pages', () => {
    const dashboardPages = [
      { path: '/dashboard', title: 'Analytics Dashboard' },
      { path: '/dashboard/realtime', title: 'Real-time Analytics' },
      { path: '/dashboard/customers', title: 'Customer Analytics' },
      { path: '/dashboard/intent', title: 'Purchase Intent' },
      { path: '/dashboard/anomalies', title: 'Anomaly Detection' },
      { path: '/dashboard/cohorts', title: 'Cohort Analysis' },
      { path: '/dashboard/journey', title: 'Customer Journey' },
      { path: '/dashboard/reports', title: 'Reports & Insights' },
      { path: '/dashboard/settings', title: 'Settings' },
      { path: '/dashboard/profile', title: 'Profile' },
      { path: '/dashboard/notifications', title: 'Notifications' },
    ];

    for (const { path, title } of dashboardPages) {
      test(`should render ${title} page`, async ({ page }) => {
        await page.goto(`http://localhost:3003${path}`);
        await expect(page.locator('h1')).toContainText(title);
      });
    }
  });

  test.describe('Sidebar Navigation', () => {
    test('should display all navigation items', async ({ page }) => {
      await page.goto('http://localhost:3003/dashboard');
      
      const navItems = [
        'Overview',
        'Real-time Analytics',
        'Customer Analytics',
        'Purchase Intent',
        'Anomaly Detection',
        'Cohort Analysis',
        'Customer Journey',
        'Reports',
        'Settings',
        'Profile',
        'Notifications'
      ];

      for (const item of navItems) {
        await expect(page.locator(`text=${item}`)).toBeVisible();
      }
    });

    test('should navigate between pages', async ({ page }) => {
      await page.goto('http://localhost:3003/dashboard');
      
      // Click on Real-time Analytics
      await page.click('text=Real-time Analytics');
      await expect(page).toHaveURL(/.*realtime/);
      await expect(page.locator('h1')).toContainText('Real-time Analytics');
      
      // Click on Customer Analytics
      await page.click('text=Customer Analytics');
      await expect(page).toHaveURL(/.*customers/);
      await expect(page.locator('h1')).toContainText('Customer Analytics');
    });

    test('should highlight active page', async ({ page }) => {
      await page.goto('http://localhost:3003/dashboard/realtime');
      
      const activeButton = page.locator('button:has-text("Real-time Analytics")');
      await expect(activeButton).toHaveClass(/bg-gradient-to-r/);
    });
  });

  test.describe('UI Components', () => {
    test('should display metric cards on overview', async ({ page }) => {
      await page.goto('http://localhost:3003/dashboard');
      
      const metricCards = page.locator('.bg-gradient-to-br');
      await expect(metricCards).toHaveCount(4);
    });

    test('should display charts on customer analytics', async ({ page }) => {
      await page.goto('http://localhost:3003/dashboard/customers');
      
      // Check for chart containers
      const charts = page.locator('.recharts-wrapper');
      await expect(charts.first()).toBeVisible();
    });

    test('should display data tables on reports page', async ({ page }) => {
      await page.goto('http://localhost:3003/dashboard/reports');
      
      await expect(page.locator('text=Recent Reports')).toBeVisible();
    });
  });

  test.describe('Responsive Design', () => {
    test('should be mobile responsive', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('http://localhost:3003/dashboard');
      
      await expect(page.locator('h1')).toBeVisible();
    });

    test('should be tablet responsive', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.goto('http://localhost:3003/dashboard');
      
      await expect(page.locator('h1')).toBeVisible();
    });

    test('should be desktop responsive', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.goto('http://localhost:3003/dashboard');
      
      await expect(page.locator('aside')).toBeVisible();
    });
  });

  test.describe('Interactive Features', () => {
    test('should toggle settings switches', async ({ page }) => {
      await page.goto('http://localhost:3003/dashboard/settings');
      
      const toggle = page.locator('input[type="checkbox"]').first();
      const initialState = await toggle.isChecked();
      
      await toggle.click();
      const newState = await toggle.isChecked();
      
      expect(newState).toBe(!initialState);
    });

    test('should display notifications', async ({ page }) => {
      await page.goto('http://localhost:3003/dashboard/notifications');
      
      await expect(page.locator('text=Notifications')).toBeVisible();
    });
  });

  test.describe('Performance', () => {
    test('should load dashboard within acceptable time', async ({ page }) => {
      const startTime = Date.now();
      await page.goto('http://localhost:3003/dashboard');
      const loadTime = Date.now() - startTime;
      
      expect(loadTime).toBeLessThan(5000); // Should load within 5 seconds
    });
  });
});
