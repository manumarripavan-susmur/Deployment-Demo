// ==========================================================================
// 1. SESSION MANAGEMENT & AUTHENTICATION
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Check if session is already active
  const isLoggedIn = localStorage.getItem('tax_help_logged_in');
  const savedUser = localStorage.getItem('tax_help_user');
  
  if (isLoggedIn === 'true') {
    showDashboard();
    console.log(`Welcome back, ${savedUser}!`);
  } else {
    showLogin();
  }
  
  // Initialize with default calculator computation
  calculateTax();
});

function handleLogin(event) {
  event.preventDefault();
  
  const usernameInput = document.getElementById('login-username');
  const passwordInput = document.getElementById('login-password');
  const loginError = document.getElementById('login-error');
  const loginBtn = document.querySelector('.login-btn');
  
  const username = usernameInput.value.trim();
  const password = passwordInput.value;
  
  // Basic security simulation: require username and password length >= 4
  if (username.length >= 3 && password.length >= 4) {
    loginError.style.display = 'none';
    loginBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Authenticating...';
    loginBtn.disabled = true;
    
    // Simulate server-side verification delay
    setTimeout(() => {
      localStorage.setItem('tax_help_logged_in', 'true');
      localStorage.setItem('tax_help_user', username);
      
      showDashboard();
      
      // Reset button
      loginBtn.innerHTML = 'Sign In';
      loginBtn.disabled = false;
      
      // Clear inputs
      usernameInput.value = '';
      passwordInput.value = '';
    }, 1200);
  } else {
    loginError.style.display = 'flex';
    passwordInput.value = '';
    passwordInput.focus();
  }
}

function handleLogout() {
  const confirmLogout = confirm('Are you sure you want to sign out from your tax portal?');
  if (confirmLogout) {
    localStorage.removeItem('tax_help_logged_in');
    localStorage.removeItem('tax_help_user');
    showLogin();
  }
}

function showDashboard() {
  document.getElementById('login-view').style.display = 'none';
  const siteView = document.getElementById('site-view');
  siteView.style.display = 'flex';
  siteView.classList.add('fade-in');
  
  // Reset navigation to Home
  const homeNavLink = document.querySelector('.nav-link');
  if (homeNavLink) {
    switchView('home-view', homeNavLink);
  }
}

function showLogin() {
  document.getElementById('site-view').style.display = 'none';
  const loginView = document.getElementById('login-view');
  loginView.style.display = 'flex';
  loginView.classList.add('fade-in');
}


// ==========================================================================
// 2. SPA VIEW ROUTING
// ==========================================================================

function switchView(viewId, element) {
  // Hide all views
  const views = document.querySelectorAll('.view-section');
  views.forEach(view => {
    view.classList.remove('active');
  });
  
  // Show targeted view
  const targetView = document.getElementById(viewId);
  if (targetView) {
    targetView.classList.add('active');
  }
  
  // Update header navigation active states
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
  });
  
  if (element) {
    element.classList.add('active');
  }
  
  // Scroll window to top smoothly
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Logo button redirects to Home
const logoBtn = document.getElementById('logo-btn');
if (logoBtn) {
  logoBtn.addEventListener('click', () => {
    const homeLink = document.querySelector('.nav-link[onclick*="home-view"]');
    if (homeLink) {
      switchView('home-view', homeLink);
    }
  });
}


// ==========================================================================
// 3. DRAWER & MODAL SYSTEM
// ==========================================================================

function openDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  if (drawer) {
    drawer.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Lock background scroll
  }
}

function closeDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  if (drawer) {
    drawer.style.display = 'none';
    document.body.style.overflow = 'auto'; // Unlock background scroll
  }
}

function closeDrawerOnOverlay(event) {
  if (event.target === event.currentTarget) {
    event.currentTarget.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}


// ==========================================================================
// 4. INTERACTIVE WIDGET: RETURN STATUS TRACKER
// ==========================================================================

function trackReturn(event) {
  event.preventDefault();
  
  const statusBox = document.getElementById('tracker-status');
  const statusTitle = document.getElementById('tracker-status-title');
  const statusDesc = document.getElementById('tracker-status-desc');
  const progressBar = document.getElementById('tracker-bar');
  
  const steps = [
    document.getElementById('step-1'),
    document.getElementById('step-2'),
    document.getElementById('step-3'),
    document.getElementById('step-4')
  ];
  
  // Reset tracker state
  statusBox.style.display = 'block';
  progressBar.style.width = '0%';
  steps.forEach(step => {
    step.classList.remove('active', 'completed');
  });
  
  statusTitle.textContent = "Locating Return Data...";
  statusDesc.textContent = "Connecting to ProSeries database servers. Please wait...";
  
  // Step 1: Received (1 second)
  setTimeout(() => {
    progressBar.style.width = '12.5%';
    steps[0].classList.add('active');
    statusTitle.textContent = "Status: Return Received";
    statusDesc.textContent = "Your return has been received by Tax.Help and is queued for verification.";
  }, 1000);
  
  // Step 2: Auditing / Processing (2.5 seconds)
  setTimeout(() => {
    progressBar.style.width = '37.5%';
    steps[0].classList.add('completed');
    steps[0].classList.remove('active');
    steps[1].classList.add('active');
    statusTitle.textContent = "Status: Audit & verification in progress";
    statusDesc.textContent = "Our senior tax specialist is auditing deductions and checking for compliance errors.";
  }, 2500);
  
  // Step 3: Approved (4.5 seconds)
  setTimeout(() => {
    progressBar.style.width = '62.5%';
    steps[1].classList.add('completed');
    steps[1].classList.remove('active');
    steps[2].classList.add('active');
    statusTitle.textContent = "Status: Return Approved";
    statusDesc.textContent = "Calculation approved. File has been signed and officially submitted to the IRS.";
  }, 4500);
  
  // Step 4: Refund Sent (6.5 seconds)
  setTimeout(() => {
    progressBar.style.width = '100%';
    steps[2].classList.add('completed');
    steps[2].classList.remove('active');
    steps[3].classList.add('completed');
    statusTitle.textContent = "Status: Refund Issued!";
    statusDesc.textContent = "Excellent news! The IRS has dispatched your refund transaction. Check your bank account in 2-3 business days.";
  }, 6500);
}


// ==========================================================================
// 5. INTERACTIVE WIDGET: WITHHOLDING CALCULATOR
// ==========================================================================

function calculateTax() {
  const incomeInput = document.getElementById('input-income');
  const withheldInput = document.getElementById('input-withheld');
  const statusInput = document.getElementById('input-status');
  
  const incomeLabel = document.getElementById('label-income');
  const withheldLabel = document.getElementById('label-withheld');
  
  const income = parseFloat(incomeInput.value);
  const withheld = parseFloat(withheldInput.value);
  const filingStatus = statusInput.value;
  
  // Update slider text labels
  incomeLabel.textContent = '$' + income.toLocaleString();
  withheldLabel.textContent = '$' + withheld.toLocaleString();
  
  // Simple Federal Tax brackets simulation (2024 standard deduction rules)
  let standardDeduction = 13850;
  if (filingStatus === 'joint') standardDeduction = 27700;
  if (filingStatus === 'head') standardDeduction = 20800;
  
  const taxableIncome = Math.max(0, income - standardDeduction);
  let estimatedTax = 0;
  
  // Bracket rates simulation
  if (taxableIncome <= 11000) {
    estimatedTax = taxableIncome * 0.10;
  } else if (taxableIncome <= 44725) {
    estimatedTax = 1100 + (taxableIncome - 11000) * 0.12;
  } else if (taxableIncome <= 95375) {
    estimatedTax = 5147 + (taxableIncome - 44725) * 0.22;
  } else if (taxableIncome <= 182100) {
    estimatedTax = 16290 + (taxableIncome - 95375) * 0.24;
  } else {
    estimatedTax = 37104 + (taxableIncome - 182100) * 0.32;
  }
  
  const balance = withheld - estimatedTax;
  const resultStatusText = document.getElementById('result-status-text');
  const resultAmount = document.getElementById('result-amount');
  
  if (balance >= 0) {
    resultStatusText.textContent = "Estimated Refund";
    resultStatusText.style.color = "var(--success-color)";
    resultAmount.textContent = '$' + Math.round(balance).toLocaleString();
    resultAmount.style.color = "var(--success-color)";
  } else {
    resultStatusText.textContent = "Estimated Tax Owed";
    resultStatusText.style.color = "var(--error-color)";
    resultAmount.textContent = '$' + Math.abs(Math.round(balance)).toLocaleString();
    resultAmount.style.color = "var(--error-color)";
  }
}


// ==========================================================================
// 6. CONTACT FORM SUBMISSION
// ==========================================================================

function handleContactSubmit(event) {
  event.preventDefault();
  
  const successAlert = document.getElementById('form-success');
  const contactForm = document.getElementById('contact-form');
  
  // Show successful feedback
  successAlert.style.display = 'block';
  successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
  
  // Clear fields after short delay
  setTimeout(() => {
    contactForm.reset();
  }, 100);
  
  // Hide success alert after 8 seconds
  setTimeout(() => {
    successAlert.style.display = 'none';
  }, 8000);
}
