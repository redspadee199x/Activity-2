// Theme toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
    
    // Theme toggle functionality
    const themeToggle = document.getElementById('themeToggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check for saved theme preference or use system preference
    const currentTheme = localStorage.getItem('theme') || 
                         (prefersDarkScheme.matches ? 'dark' : 'light');
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeToggleIcon(currentTheme);
    
    // Theme toggle button event listener
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeToggleIcon(newTheme);
    });
    
    // Update theme toggle icon based on current theme
    function updateThemeToggleIcon(theme) {
        themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
    }
    
    // Editable section functionality
    const editButton = document.getElementById('aboutEditBtn');
    const editableContent = document.querySelectorAll('.editable-content');
    let isEditing = false;
    
    editButton.addEventListener('click', function() {
        isEditing = !isEditing;
        
        if (isEditing) {
            // Enable editing
            editableContent.forEach(element => {
                element.setAttribute('contenteditable', 'true');
            });
            editButton.textContent = 'Save Changes';
            editButton.classList.add('editing');
        } else {
            // Disable editing and save changes
            editableContent.forEach(element => {
                element.setAttribute('contenteditable', 'false');
            });
            editButton.textContent = 'Edit';
            editButton.classList.remove('editing');
            
            // Save content to localStorage
            const aboutContent = Array.from(editableContent).map(el => el.innerHTML);
            localStorage.setItem('aboutContent', JSON.stringify(aboutContent));
            
            // Show save confirmation
            showSaveConfirmation();
        }
    });
    
    // Load saved content if available
    const savedContent = localStorage.getItem('aboutContent');
    if (savedContent) {
        const contentArray = JSON.parse(savedContent);
        editableContent.forEach((element, index) => {
            if (contentArray[index]) {
                element.innerHTML = contentArray[index];
            }
        });
    }
    
    // Show save confirmation message
    function showSaveConfirmation() {
        const confirmation = document.createElement('div');
        confirmation.textContent = 'Changes saved!';
        confirmation.style.position = 'fixed';
        confirmation.style.bottom = '20px';
        confirmation.style.right = '20px';
        confirmation.style.padding = '10px 15px';
        confirmation.style.backgroundColor = 'var(--brand)';
        confirmation.style.color = 'white';
        confirmation.style.borderRadius = 'var(--radius)';
        confirmation.style.zIndex = '1000';
        confirmation.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        
        document.body.appendChild(confirmation);
        
        // Remove after 3 seconds
        setTimeout(() => {
            confirmation.style.opacity = '0';
            confirmation.style.transition = 'opacity 0.5s ease';
            setTimeout(() => confirmation.remove(), 500);
        }, 3000);
    }
});