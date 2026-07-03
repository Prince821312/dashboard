// 1. SAMPLE DATA (Kaggle-style college canteen)
const items = [
  { name: 'Veg Burger', category: 'Snacks', orders: 284, revenue: 1562.00 },
  { name: 'Pizza Slice', category: 'Snacks', orders: 210, revenue: 1155.00 },
  { name: 'Pasta', category: 'Main', orders: 175, revenue: 1137.50 },
  { name: 'Sandwich', category: 'Snacks', orders: 198, revenue: 990.00 },
  { name: 'Fries', category: 'Sides', orders: 240, revenue: 720.00 },
  { name: 'Cold Coffee', category: 'Beverages', orders: 315, revenue: 1417.50 },
  { name: 'Milkshake', category: 'Beverages', orders: 128, revenue: 704.00 },
  { name: 'Burger Combo', category: 'Main', orders: 95, revenue: 950.00 },
  { name: 'Spring Roll', category: 'Snacks', orders: 132, revenue: 594.00 },
  { name: 'Juice', category: 'Beverages', orders: 170, revenue: 595.00 }
];

// last 7 days sales (simulated)
const dailySales = [420, 385, 510, 478, 560, 490, 615];

// 2. AGGREGATE CATEGORIES
const categoryMap = new Map();
items.forEach(item => {
  categoryMap.set(item.category, (categoryMap.get(item.category) || 0) + item.orders);
});
const categoryLabels = Array.from(categoryMap.keys());
const categoryValues = Array.from(categoryMap.values());

// 3. KPI CARDS
const totalOrders = items.reduce((sum, i) => sum + i.orders, 0);
const totalRevenue = items.reduce((sum, i) => sum + i.revenue, 0);
const uniqueItems = items.length;

const kpiGrid = document.getElementById('kpiGrid');
const kpiData = [
  { icon: 'fa-utensils', label: 'Total items', value: uniqueItems, sub: 'menu variety' },
  { icon: 'fa-shopping-cart', label: 'Total orders', value: totalOrders, sub: 'last 30 days' },
  { icon: 'fa-dollar-sign', label: 'Revenue', value: `$${totalRevenue.toFixed(0)}`, sub: 'gross sales' },
  { icon: 'fa-chart-simple', label: 'Avg orders/day', value: Math.round(totalOrders / 30), sub: 'daily average' }
];

kpiGrid.innerHTML = kpiData.map(k => `
  <div class="kpi-card">
    <div class="kpi-icon"><i class="fas ${k.icon}"></i></div>
    <div class="kpi-content">
      <h3>${k.label}</h3>
      <div class="value">${k.value}</div>
      <div class="sub">${k.sub}</div>
    </div>
  </div>
`).join('');

// 4. POPULATE TABLE (top items by orders)
const sorted = [...items].sort((a, b) => b.orders - a.orders);
const tableBody = document.getElementById('tableBody');
tableBody.innerHTML = sorted.map(item => `
  <tr>
    <td><strong>${item.name}</strong></td>
    <td>${item.orders}</td>
    <td>$${item.revenue.toFixed(2)}</td>
  </tr>
`).join('');

// 5. CHART.JS — daily sales (line)
const ctx1 = document.getElementById('dailySalesChart').getContext('2d');
new Chart(ctx1, {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Orders',
      data: dailySales,
      borderColor: '#e67e22',
      backgroundColor: 'rgba(230, 126, 34, 0.05)',
      borderWidth: 3,
      pointBackgroundColor: '#e67e22',
      pointBorderColor: 'white',
      pointBorderWidth: 2,
      pointRadius: 4,
      tension: 0.2,
      fill: true
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#1a2639', titleColor: '#f0f4fa' }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#eef2f7' }, ticks: { stepSize: 100 } },
      x: { grid: { display: false } }
    }
  }
});

// 6. CHART.JS — category pie (doughnut)
const ctx2 = document.getElementById('categoryChart').getContext('2d');
new Chart(ctx2, {
  type: 'doughnut',
  data: {
    labels: categoryLabels,
    datasets: [{
      data: categoryValues,
      backgroundColor: ['#e67e22', '#2c3e77', '#27ae60', '#8e44ad', '#e74c3c'],
      borderColor: 'white',
      borderWidth: 2
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { boxWidth: 12, padding: 12, font: { size: 11 } }
      }
    },
    cutout: '65%'
  }
});