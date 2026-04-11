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
    // document.body.classList.add("loaded");
});

barba.init({
    transitions: [
        {
            name: 'fade',

            leave(data) {
                return new Promise(resolve => {
                    data.current.container.style.opacity = 1;

                    const fade = () => {
                        data.current.container.style.opacity -= 0.05;
                        if (data.current.container.style.opacity <= 0) {
                            resolve();
                        } else {
                            requestAnimationFrame(fade);
                        }
                    };

                    fade();
                });
            },

            enter(data) {
                data.next.container.style.opacity = 0;

                let opacity = 0;
                const fadeIn = () => {
                    opacity += 0.05;
                    data.next.container.style.opacity = opacity;

                    if (opacity < 1) {
                        requestAnimationFrame(fadeIn);
                    }
                };

                fadeIn();
            }
        }
    ]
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
    function checkWalletInputs() {

        const allFilled = [...walletInputs].every(input => input.value.trim() !== '');

        walletButton.classList.toggle('disabled', !allFilled);
    }

    walletInputs.forEach(input => {
        input.addEventListener('input', checkWalletInputs);
    });

    checkWalletInputs();
}


const textCopyBtn = document.querySelector('.deposit-modal .qr-block__text button');
const copiedAlertModal = document.querySelector('.copied-alert');

if (textCopyBtn) {
    textCopyBtn.onclick = () => {
        textCopyBtn.classList.add('active');
        setTimeout(() => {
            textCopyBtn.classList.remove('active')
        }, 1000);
        copiedAlertModal.classList.add('active');
        setTimeout(() => {
            copiedAlertModal.classList.remove('active');
        }, 2000);
    }
}

const depositBtn = document.querySelector('.deposit-btn');
const assetModal = document.querySelector('.asset-modal');
const assetModalBg = document.querySelector('.asset-modal__bg');
const assetModalCloseBtn = document.querySelector('.asset-modal__close');

if (depositBtn) {
    depositBtn.onclick = () => {
        assetModal.classList.add('active');
    }

    assetModalBg.onclick = () => {
        assetModal.classList.remove('active');
    }

    assetModalCloseBtn.onclick = () => {
        assetModal.classList.remove('active');
    }
}

const depositModal = document.querySelector('.deposit-modal');
const depositModalOpenBtns = document.querySelectorAll('.asset-modal .crypto-list__item');
const depositModalBg = document.querySelector('.deposit-modal__bg');
const depositModalCloseBtn = document.querySelector('.deposit-modal__close');

if (depositModal) {
    depositModalOpenBtns.forEach(btn => {
        btn.onclick = () => {
            depositModal.classList.add('active');
            assetModal.classList.remove('active');
        }
    })
    depositModalBg.onclick = () => {
        depositModal.classList.remove('active');
    }

    depositModalCloseBtn.onclick = () => {
        depositModal.classList.remove('active');
    }
}

const prevBtns = document.querySelectorAll('.to-prev');
if (prevBtns.length) {
    prevBtns.forEach(btn => {
        btn.onclick = e => {
            e.preventDefault();
            window.history.back();
        }
    })
}

const sortSelects = document.querySelectorAll('.sort-select');
if (sortSelects.length) {
    sortSelects.forEach(el => {
        const btns = el.querySelectorAll('button');
        btns.forEach(btn => {
            btn.onclick = () => {
                btns.forEach(a => {
                    if (btn == a) {
                        a.classList.add('selected');
                    } else {
                        a.classList.remove('selected');
                    }
                })
            }
        })
    })
}

const copyBtns = document.querySelectorAll('.copy-el');
if (copyBtns.length) {
    copyBtns.forEach(el => {
        const btn = el.querySelector('button');
        btn.onclick = () => {
            el.classList.add('active');
            setTimeout(() => {
                el.classList.remove('active');
            }, 4000);
        }
    })
}

let hideBalance = localStorage.getItem('hide-balance');
const textLists = document.querySelectorAll('.hide-text');
const balanceInp = document.querySelector('#balanceInp');

if (!hideBalance) {
    localStorage.setItem('hide-balance', 'show');
    hideBalance = 'show'
}

if (balanceInp) {
    if (hideBalance == 'hide') {
        balanceInp.click();
    }

    balanceInp.oninput = () => {
        if (balanceInp.checked) {
            localStorage.setItem('hide-balance', 'hide');
        } else {
            localStorage.setItem('hide-balance', 'show')
        }
    }
}


if (textLists.length) {
    if (hideBalance == 'hide') {
        textLists.forEach(text => {
            text.textContent = '*.**';
        })
    }
}