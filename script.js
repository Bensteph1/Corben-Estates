function showPage(id, el){
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('.links li').forEach(li => li.classList.remove('active'));
    if(el) el.classList.add('active');
    document.querySelector('.links').classList.remove('open');
    window.scrollTo(0,0);
  }
  function showAuth(id, el){
    document.querySelectorAll('.auth.form').forEach(f => f.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('.tabs button').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
  }

  const phrases = ["closer than you think", "verified and simple", "just a search away"];
  let phraseIndex = 0, charIndex = 0, deleting = false;
  function typeLoop(){
    const el = document.getElementById('typewriter');
    const current = phrases[phraseIndex];
    if(!deleting){
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if(charIndex === current.length){ deleting = true; setTimeout(typeLoop, 4000); return; }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if(charIndex === 0){ deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; }
    }
    setTimeout(typeLoop, deleting ? 50 : 80);
  }
  typeLoop();

  /* CALENDAR DAY SELECT */
  function selectDay(dayElement){
    document.querySelectorAll('.calendar.strip .day').forEach(function(day){
      day.classList.remove('today');
    });
    dayElement.classList.add('today');
    showToast(dayElement.textContent.trim().replace(/\s+/g,' ') + ' selected');
  }

  /* TOAST FEEDBACK */
  function showToast(message){
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function(){ toast.classList.add('show'); }, 10);
    setTimeout(function(){
      toast.classList.remove('show');
      setTimeout(function(){ toast.remove(); }, 300);
    }, 2600);
  }

  function fieldsAreFilled(inputs){
    for(const input of inputs){
      if(!input.value.trim()){ return false; }
      if(!input.checkValidity()){ return false; }
    }
    return true;
  }

  /* CONTACT FORM */
  function handleContactSubmit(button){
    const card = button.closest('.form.card');
    const inputs = card.querySelectorAll('input, textarea');
    if(!fieldsAreFilled(inputs)){
      showToast('Please fill in all fields before sending.');
      return;
    }
    showToast('Message sent! We will get back to you soon.');
    inputs.forEach(function(input){ input.value = ''; });
  }

  /* SIGN UP */
  function handleSignup(button){
    const card = button.closest('.auth.form');
    const inputs = card.querySelectorAll('input');
    if(!fieldsAreFilled(inputs)){
      showToast('Please fill in all fields to continue.');
      return;
    }
    showToast('Account created! Verify your number to continue.');
    const tabButtons = document.querySelectorAll('.tabs button');
    showAuth('otp', tabButtons[2]);
  }

  /* LOG IN */
  function handleLogin(button){
    const card = button.closest('.auth.form');
    const inputs = card.querySelectorAll('input');
    if(!fieldsAreFilled(inputs)){
      showToast('Enter your email and password.');
      return;
    }
    showToast('Logged in successfully!');
    setTimeout(function(){
      const dashboardLink = document.querySelector('[data-nav="dashboard"]');
      showPage('dashboard', dashboardLink);
    }, 600);
  }

  /* OTP VERIFY */
  function handleOtp(button){
    const card = button.closest('.auth.form');
    const inputs = card.querySelectorAll('input');
    if(!fieldsAreFilled(inputs)){
      showToast('Enter the full 4-digit code.');
      return;
    }
    showToast('Phone verified! Welcome to Benhaven.');
    setTimeout(function(){
      const dashboardLink = document.querySelector('[data-nav="dashboard"]');
      showPage('dashboard', dashboardLink);
    }, 600);
  }

  /* BUYER / AGENT ROLE TOGGLE */
  document.querySelectorAll('.role.toggle button').forEach(function(button){
    button.addEventListener('click', function(){
      const siblings = button.parentElement.querySelectorAll('button');
      siblings.forEach(function(sibling){
        sibling.classList.remove('active');
        sibling.classList.add('inactive');
      });
      button.classList.remove('inactive');
      button.classList.add('active');
    });
  });

  /* OTP AUTO-ADVANCE */
  const otpInputs = document.querySelectorAll('.otp.row input');
  otpInputs.forEach(function(input, index){
    input.addEventListener('input', function(){
      if(input.value && index < otpInputs.length - 1){
        otpInputs[index + 1].focus();
      }
    });
  });