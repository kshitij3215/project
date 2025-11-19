// Navigation and Page Switching
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');

// Function to switch pages
function switchPage(pageName) {
    // Remove active class from all nav items and pages
    navItems.forEach(item => item.classList.remove('active'));
    pages.forEach(page => page.classList.remove('active'));

    // Add active class to selected nav item and page
    const activeNavItem = document.querySelector(`[data-page="${pageName}"]`);
    const activePage = document.getElementById(`${pageName}-page`);

    if (activeNavItem && activePage) {
        activeNavItem.classList.add('active');
        activePage.classList.add('active');
    }

    // Initialize charts if analytics page is active
    if (pageName === 'analytics') {
        setTimeout(initializeCharts, 100);
    }
}

// Add click event listeners to nav items
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const pageName = item.getAttribute('data-page');
        switchPage(pageName);
    });
});

// Task Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const taskItems = document.querySelectorAll('.task-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all filter buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        // Filter tasks
        taskItems.forEach(task => {
            if (filter === 'all') {
                task.style.display = 'flex';
            } else {
                const taskStatus = task.getAttribute('data-status');
                if (taskStatus === filter) {
                    task.style.display = 'flex';
                } else {
                    task.style.display = 'none';
                }
            }
        });
    });
});

// Task Checkbox Functionality
const taskCheckboxes = document.querySelectorAll('.task-checkbox');

taskCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
        const taskItem = e.target.closest('.task-item');
        if (e.target.checked) {
            taskItem.style.opacity = '0.6';
            taskItem.querySelector('.task-title').style.textDecoration = 'line-through';
        } else {
            taskItem.style.opacity = '1';
            taskItem.querySelector('.task-title').style.textDecoration = 'none';
        }
    });
});

// Initialize completed task styling on page load
taskCheckboxes.forEach(checkbox => {
    if (checkbox.checked) {
        const taskItem = checkbox.closest('.task-item');
        taskItem.style.opacity = '0.6';
        taskItem.querySelector('.task-title').style.textDecoration = 'line-through';
    }
});

// Analytics Charts - Simple Custom Charts
function initializeCharts() {
    const chartContainer = document.querySelector('.chart-container');
    if (!chartContainer || chartContainer.querySelector('.chart-bar')) {
        return; // Chart already initialized
    }

    // Revenue data
    const revenueData = [
        { month: 'Jan', value: 45 },
        { month: 'Feb', value: 55 },
        { month: 'Mar', value: 35 },
        { month: 'Apr', value: 70 },
        { month: 'May', value: 60 }
    ];

    const maxValue = Math.max(...revenueData.map(d => d.value));

    chartContainer.innerHTML = '';

    revenueData.forEach(data => {
        const barWrapper = document.createElement('div');
        barWrapper.style.flex = '1';
        barWrapper.style.display = 'flex';
        barWrapper.style.flexDirection = 'column';
        barWrapper.style.alignItems = 'center';
        barWrapper.style.height = '100%';
        barWrapper.style.justifyContent = 'flex-end';

        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        const height = (data.value / maxValue) * 100;
        bar.style.height = `${height}%`;
        bar.style.width = '100%';
        bar.style.minHeight = '30px';

        const label = document.createElement('div');
        label.className = 'chart-label';
        label.textContent = data.month;

        barWrapper.appendChild(bar);
        barWrapper.appendChild(label);
        chartContainer.appendChild(barWrapper);
    });
}

// Notification Button
const notificationBtn = document.querySelector('.notification-btn');
if (notificationBtn) {
    notificationBtn.addEventListener('click', () => {
        alert('You have 3 new notifications!');
    });
}

// User Avatar Click
const userAvatar = document.querySelector('.user-avatar');
if (userAvatar) {
    userAvatar.addEventListener('click', () => {
        switchPage('settings');
    });
}

// Settings Buttons
const changePasswordBtn = document.querySelector('.btn-primary');
if (changePasswordBtn) {
    changePasswordBtn.addEventListener('click', () => {
        alert('Change Password functionality would open a modal here.');
    });
}

const deleteAccountBtn = document.querySelector('.btn-danger');
if (deleteAccountBtn) {
    deleteAccountBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            alert('Account deletion initiated.');
        }
    });
}

// Add hover effects to cards
const cards = document.querySelectorAll('.stat-card, .project-card, .analytics-card, .section-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Make sure dashboard is shown by default
    switchPage('dashboard');
});