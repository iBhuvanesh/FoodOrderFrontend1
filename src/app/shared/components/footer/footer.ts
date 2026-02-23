
// src/app/shared/components/footer/footer.component.ts

import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  // CommonModule is removed as @if/@for don't require it
  imports: [],
  template: `
    <footer class="bg-gray-800 text-white mt-auto">
      <div class="max-w-7xl mx-auto px-4 py-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-xl font-bold mb-4">🍕 FoodOrder</h3>
            <p class="text-gray-400">Your favorite food, delivered to your doorstep.</p>
          </div>
          <div>
            <h4 class="font-semibold mb-4">Quick Links</h4>
            <ul class="space-y-2 text-gray-400">
              <li><a href="#" class="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold mb-4">Contact Us</h4>
            <ul class="space-y-2 text-gray-400">
              <li>📧 support@foodorder.com</li>
              <li>📞 +1 234 567 8900</li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {{ currentYear }} FoodOrder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  // Updated for 2026
  currentYear = new Date().getFullYear();
}