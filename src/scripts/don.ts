/**
 * Formulaire de don (DonationForm) : fréquence, montant, coût après réduction d'impôt.
 * Sans JS, le formulaire reste lisible avec le montant par défaut et le bouton
 * mène quand même à HelloAsso.
 */
import { donationHref, fill, formatEuros, formatPercent, netCost, parseAmount } from '../lib/don';

type Frequency = 'once' | 'monthly';

interface Config {
  lang: string;
  amounts: Record<Frequency, number[]>;
  defaultIndex: number;
  min: number;
  rate: number;
  helloasso: { donation: string; donationMonthly: string; amountParam: string };
  texts: { customError: string; perMonth: string; taxTitle: string; submit: string };
}

export function initDonationForm() {
  const form = document.querySelector<HTMLElement>('[data-don-form]');
  if (!form?.dataset.config) return;
  const config = JSON.parse(form.dataset.config) as Config;

  const freqButtons = Array.from(form.querySelectorAll<HTMLButtonElement>('[data-freq]'));
  const amountButtons = Array.from(form.querySelectorAll<HTMLButtonElement>('[data-amount-index]'));
  const custom = form.querySelector<HTMLInputElement>('[data-custom-amount]');
  const customError = form.querySelector<HTMLElement>('[data-custom-error]');
  const taxTitle = form.querySelector<HTMLElement>('[data-tax] .info-note__title');
  const submit = form.querySelector<HTMLAnchorElement>('.don-form__submit');
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]');

  const state: { freq: Frequency; index: number; custom: number | null } = {
    freq: 'once',
    index: config.defaultIndex,
    custom: null,
  };

  const euros = (value: number) => formatEuros(config.lang, value);
  const rate = formatPercent(config.lang, config.rate);

  function render() {
    const tiers = config.amounts[state.freq];
    const amount = state.custom ?? tiers[state.index]!;
    const per = state.freq === 'monthly' ? config.texts.perMonth : '';
    const withPer = (value: number) => `${euros(value)}${per}`;

    freqButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.freq === state.freq)));
    amountButtons.forEach((button, i) => {
      button.textContent = euros(tiers[i]!);
      button.setAttribute('aria-pressed', String(state.custom === null && i === state.index));
    });

    if (taxTitle) {
      taxTitle.textContent = fill(config.texts.taxTitle, { net: withPer(netCost(amount, config.rate)), rate });
    }

    if (submitLabel) submitLabel.textContent = fill(config.texts.submit, { amount: withPer(amount) });
    if (submit) {
      const { donation, donationMonthly, amountParam } = config.helloasso;
      const base = state.freq === 'monthly' && donationMonthly ? donationMonthly : donation;
      submit.href = donationHref(base, amountParam, amount);
    }
  }

  function pickAmount(index: number) {
    state.index = index;
    state.custom = null;
    if (custom) custom.value = '';
    setCustomError(false);
    render();
  }

  freqButtons.forEach((button) =>
    button.addEventListener('click', () => {
      state.freq = button.dataset.freq === 'monthly' ? 'monthly' : 'once';
      render();
    }),
  );

  amountButtons.forEach((button, i) => button.addEventListener('click', () => pickAmount(i)));

  // Montant libre invalide : message sous le champ (WCAG 3.3.1), affiché quand on quitte
  // le champ ou valide la saisie, retiré dès que la saisie redevient valide ou vide.
  const setCustomError = (invalid: boolean) => {
    if (!custom || !customError) return;
    custom.setAttribute('aria-invalid', String(invalid));
    customError.textContent = invalid ? config.texts.customError : '';
  };

  custom?.addEventListener('input', () => {
    // Saisie vide ou invalide : on revient au dernier montant proposé.
    state.custom = parseAmount(custom.value, config.min);
    if (state.custom !== null || custom.value.trim() === '') setCustomError(false);
    render();
  });

  custom?.addEventListener('change', () => {
    setCustomError(custom.value.trim() !== '' && state.custom === null);
  });

  render();
  keepStickyFormVisible(form);
}

/** Header fixé (88px) + marge : point d'accroche du formulaire collant. */
const STICKY_TOP = 100;
const STICKY_BOTTOM_GAP = 16;

/** Carte collante plus haute que l'écran : on l'accroche plus haut pour que son bouton reste visible. */
function keepStickyFormVisible(card: HTMLElement) {
  if (!('ResizeObserver' in window)) return;
  const update = () => {
    const top = Math.min(STICKY_TOP, window.innerHeight - card.offsetHeight - STICKY_BOTTOM_GAP);
    card.style.setProperty('--sticky-top', `${Math.round(top)}px`);
  };
  new ResizeObserver(update).observe(card);
  window.addEventListener('resize', update, { passive: true });
  update();
}
