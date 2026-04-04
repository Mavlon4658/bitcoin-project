const bodyHidden = () => {
    document.querySelector('body').style.overflow = 'hidden';
}

const bodyVisible = () => {
    document.querySelector('body').style.overflow = 'visible';
}

const phoneInp = document.querySelectorAll('input[type="tel"]');

if (phoneInp.length) {
    phoneInp.forEach(el => {
        IMask(el, {
            mask: '+{7}(000) 000-00-00',
        })
    });
}

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

const copyBtn = document.querySelector('.copy-btn');

if (copyBtn) {
    const copyText = copyBtn.querySelector('span');
    const defaultText = copyText.textContent;
    
    copyBtn.addEventListener('click', () => {
        copyBtn.classList.add('active');
        copyText.textContent = 'Copied to clipboard';
    
        setTimeout(() => {
            copyBtn.classList.remove('active');
            copyText.textContent = defaultText;
        }, 3000);
    });
}

document.querySelectorAll('.form-range').forEach(rangeBox => {
    const input = rangeBox.querySelector('input[type="range"]');
    const line = rangeBox.querySelector('.line');
    const minVal = rangeBox.querySelector('.min-val');
    const maxVal = rangeBox.querySelector('.max-val');
    const price = document.querySelector('.home-foot__left .content-right h3');

    function updateRange() {
        const min = input.min;
        const max = input.max;
        const val = input.value;

        const percent = ((val - min) / (max - min)) * 100;

        line.style.width = percent + "%";

        const formatted = Number(val).toLocaleString('en-US');
        price.textContent = '$' + formatted;
    }

    input.addEventListener('input', updateRange);

    updateRange();
});

const walletInputs = document.querySelectorAll('.wallet-create__3 .form-inp input');
const walletButton = document.querySelector('.wallet-create__3 .btn-yellow');

if (walletInputs.length) {
    function checkWalletInputs(){
    
        const allFilled = [...walletInputs].every(input => input.value.trim() !== '');
    
        walletButton.classList.toggle('disabled', !allFilled);
    }
    
    walletInputs.forEach(input => {
        input.addEventListener('input', checkWalletInputs);
    });
    
    checkWalletInputs();
}
