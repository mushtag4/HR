import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { LayoutService } from '../../core/services/layout.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, DrawerModule, ButtonModule, RippleModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  layoutService = inject(LayoutService);

  menuItems = [
    { label: 'لوحة التحكم', icon: 'pi pi-objects-column', route: '/dashboard' },
    { label: 'سجل الحضور', icon: 'pi pi-calendar-plus', route: '/attendance' },
    { label: 'التوظيف', icon: 'pi pi-briefcase', route: '/recruitment' },
    { label: 'الموظفين', icon: 'pi pi-users', route: '/employees' },
    { label: 'العقود', icon: 'pi pi-file-edit', route: '/contracts' },
    { label: 'الرواتب', icon: 'pi pi-wallet', route: '/payroll' },
    { label: 'الإجازات', icon: 'pi pi-send', route: '/leaves' },
    { label: 'الأداء', icon: 'pi pi-chart-line', route: '/performance' },
    { label: 'التأديب', icon: 'pi pi-exclamation-triangle', route: '/disciplinary' },
    { label: 'الترقيات', icon: 'pi pi-arrow-up-right', route: '/promotions' },
    { label: 'إنهـاء الخدمة', icon: 'pi pi-user-minus', route: '/separation' },
    { label: 'التدريب', icon: 'pi pi-graduation-cap', route: '/training' },
    { label: 'الوثائق', icon: 'pi pi-folder-open', route: '/documents' },
    { label: 'التقارير', icon: 'pi pi-chart-pie', route: '/reports' },
    { label: 'الإعدادات', icon: 'pi pi-sliders-h', route: '/settings' },
  ];
}
