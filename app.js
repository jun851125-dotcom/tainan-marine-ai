// JavaScript Interactivity for Work 3

document.addEventListener('DOMContentLoaded', () => {
  const btnPing = document.getElementById('btn-ping');
  const toastContainer = document.getElementById('toast-container');

  // Custom Web Toast Notification Function
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `flex items-center gap-3 px-5 py-4 rounded-2xl shadow-2xl border backdrop-blur-md transition-all duration-300 transform translate-x-12 opacity-0 pointer-events-auto bg-slate-900/95 text-slate-100`;
    
    let borderClass = 'border-emerald-500/30';
    let iconSvg = `
      <svg class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
    `;

    if (type === 'error') {
      borderClass = 'border-rose-500/30';
      iconSvg = `
        <svg class="w-5 h-5 text-rose-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
        </svg>
      `;
    } else if (type === 'info') {
      borderClass = 'border-indigo-500/30';
      iconSvg = `
        <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      `;
    }

    toast.classList.add(borderClass);
    toast.innerHTML = `
      <div class="flex-shrink-0">${iconSvg}</div>
      <div class="text-xs font-bold">${message}</div>
    `;

    toastContainer.appendChild(toast);

    // Trigger slide-in transition
    requestAnimationFrame(() => {
      toast.classList.remove('translate-x-12', 'opacity-0');
    });

    // Automatically remove after 3.5 seconds
    setTimeout(() => {
      toast.classList.add('translate-x-12', 'opacity-0');
      toast.addEventListener('transitionend', () => {
        toast.remove();
      });
    }, 3500);
  }

  // Trigger toast on Ping button click
  if (btnPing) {
    btnPing.addEventListener('click', () => {
      // Small rumble/rumble feedback on the hero card
      const heroSection = btnPing.closest('section');
      if (heroSection) {
        heroSection.classList.remove('rumble');
        void heroSection.offsetWidth; // Force layout reflow
        heroSection.classList.add('rumble');
        setTimeout(() => {
          heroSection.classList.remove('rumble');
        }, 550);
      }
      
      showToast('連線測試成功！「龍津在地化智慧探索中心」專案運作正常 🚀', 'success');
    });
  }

  // Initial welcome toast
  setTimeout(() => {
    showToast('歡迎開啟 work3 全新專案！請告訴我您的下一步創想。🌊', 'info');
  }, 1000);
});
