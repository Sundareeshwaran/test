const GST_RATE = 0.18;

function getElements() {
  return {
    form: document.getElementById("gst-form"),
    amountInput: document.getElementById("amount"),
    errorEl: document.getElementById("amount-error"),
    resetBtn: document.getElementById("reset-btn"),
    resultCard: document.getElementById("result-card"),
    baseAmtEl: document.getElementById("base-amt"),
    gstAmtEl: document.getElementById("gst-amt"),
    resultAmtEl: document.getElementById("result-amt"),
    emptyNoteEl: document.getElementById("result-empty-note"),
  };
}

function showError(message) {
  const { amountInput, errorEl } = getElements();
  if (!amountInput || !errorEl) return;
  amountInput.setAttribute("aria-invalid", "true");
  errorEl.textContent = message;
  errorEl.hidden = false;
}

function clearError() {
  const { amountInput, errorEl } = getElements();
  if (!amountInput || !errorEl) return;
  amountInput.removeAttribute("aria-invalid");
  errorEl.textContent = "";
  errorEl.hidden = true;
}

function updateResetState() {
  const { amountInput, resetBtn, resultCard } = getElements();
  if (!amountInput || !resetBtn) return;
  const hasInput = amountInput.value.trim().length > 0;
  const hasResult = resultCard ? resultCard.dataset.empty === "false" : false;
  resetBtn.disabled = !hasInput && !hasResult;
}

function submitFun() {
  const {
    amountInput,
    resultCard,
    baseAmtEl,
    gstAmtEl,
    resultAmtEl,
    emptyNoteEl,
  } = getElements();

  if (!amountInput || !resultAmtEl) return;

  const rawValue = amountInput.value.trim();
  const amt = Number(rawValue);

  if (!rawValue || !Number.isFinite(amt) || amt <= 0) {
    showError("Please enter a valid amount greater than 0.");
    amountInput.focus();
    updateResetState();
    return;
  }

  clearError();

  const gstValue = amt * GST_RATE;
  const total = amt + gstValue;

  if (baseAmtEl) baseAmtEl.textContent = amt.toFixed(2);
  if (gstAmtEl) gstAmtEl.textContent = gstValue.toFixed(2);
  resultAmtEl.textContent = total.toFixed(2);

  if (resultCard) resultCard.dataset.empty = "false";
  if (emptyNoteEl) emptyNoteEl.hidden = true;
  updateResetState();
}

function resetFun() {
  const {
    amountInput,
    resultCard,
    baseAmtEl,
    gstAmtEl,
    resultAmtEl,
    emptyNoteEl,
  } = getElements();

  if (amountInput) {
    amountInput.value = "";
    amountInput.focus();
  }
  clearError();

  if (baseAmtEl) baseAmtEl.textContent = "—";
  if (gstAmtEl) gstAmtEl.textContent = "—";
  if (resultAmtEl) resultAmtEl.textContent = "—";
  if (resultCard) resultCard.dataset.empty = "true";
  if (emptyNoteEl) emptyNoteEl.hidden = false;

  updateResetState();
}

document.addEventListener("DOMContentLoaded", () => {
  const { form, amountInput } = getElements();

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitFun();
    });
  }

  if (amountInput) {
    amountInput.addEventListener("input", () => {
      clearError();
      updateResetState();
    });
  }

  updateResetState();
});
