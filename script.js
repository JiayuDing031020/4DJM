'use strict';
const rows = {
  lora: [
    ['Qwen3-VL-8B', '91.63','91.15','93.92','91.52','0.4589','0.8393'],
    ['VideoLLaMA3-7B','91.54','91.20','93.65','91.42','0.4406','0.8384'],
    ['Qwen3.5-9B','92.32','92.19','94.01','92.23','0.4906','0.8425'],
    ['InternVL3.5-8B','90.80','90.16','93.47','90.66','0.4674','0.8411'],
    ['4DJM','94.14','94.32','95.08','94.08','0.4918','0.8517']
  ],
  zero: [
    ['Qwen3-VL-8B','67.86','84.75','50.72','67.39','0.2661','0.6069'],
    ['VideoLLaMA3-7B','62.65','59.60','99.64','52.06','0.2603','0.5636'],
    ['Qwen3.5-9B','75.59','76.81','79.70','75.23','0.3071','0.6816'],
    ['InternVL3.5-8B','62.50','70.60','54.56','62.48','0.2414','0.5612']
  ],
  transfer: [
    ['Qwen3-VL-8B','66.04','78.14','43.43','64.12','0.2793','0.5989'],
    ['VideoLLaMA3-7B','64.20','77.24','39.08','61.70','0.2810','0.5882'],
    ['Qwen3.5-9B','68.55','78.28','50.32','67.39','0.2954','0.6232'],
    ['InternVL3.5-8B','68.19','78.11','49.50','66.96','0.2956','0.6236'],
    ['4DJM','72.40','83.04','55.49','71.52','0.2981','0.6434']
  ]
};
const settings = {
  lora: ['4DSAV: fine-tuned comparison', '2,032 assertions · LoRA baselines and full 4DJM', '4DJM adapts its language backbone with LoRA and adds evidence-field and temporal-matching modules. It is compared with LoRA-tuned baselines in Table 2. Classification metrics are percentages; VC-BERTScore reports F1.'],
  zero: ['4DSAV: zero-shot baselines', '2,032 assertions · four untuned foundation models', 'Table 2 reports zero-shot results for these four foundation models. A zero-shot 4DJM result is not reported. The trained 4DJM result is shown only in the fine-tuned comparison. Classification metrics are percentages.'],
  transfer: ['Cross-dataset generalization: OakInk2', '2,232 assertions · 325 recordings · no OakInk2 fine-tuning', 'All methods transfer their 4DSAV-trained checkpoints directly. 4DJM achieves +3.85 percentage points in accuracy over Qwen3.5-9B. Classification metrics are percentages.']
};
document.querySelectorAll('[data-setting]').forEach(button => {
  button.addEventListener('click', () => {
    const setting = button.dataset.setting;
    document.querySelectorAll('[data-setting]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const [title, description, note] = settings[setting];
    document.getElementById('results-title').textContent = title;
    document.getElementById('results-description').textContent = description;
    document.getElementById('setting-note').textContent = note;
    const body = document.getElementById('results-body');
    body.replaceChildren(...rows[setting].map(row => {
      const tr = document.createElement('tr');
      if (row[0] === '4DJM') tr.className = 'ours';
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = row[0];
      const label = document.createElement('span');
      label.textContent = row[0] === '4DJM' ? (setting === 'zero' ? 'Trained reference' : 'Ours') : (setting === 'lora' ? '+ LoRA' : (setting === 'zero' ? 'Zero-shot' : '4DSAV-trained'));
      th.append(' ', label);
      tr.append(th);
      row.slice(1).forEach(value => { const td = document.createElement('td'); td.textContent = value; tr.append(td); });
      return tr;
    }));
  });
});
const copyButton = document.getElementById('copy-citation');
copyButton.addEventListener('click', async () => {
  const text = document.getElementById('bibtex').textContent;
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.append(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    copyButton.focus();
    if (!copied) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(document.getElementById('bibtex'));
      selection.removeAllRanges(); selection.addRange(range);
      document.getElementById('copy-status').textContent = 'Citation selected. Press Control+C or Command+C to copy.';
      copyButton.querySelector('span').textContent = 'Text selected';
      return;
    }
  }
  copyButton.querySelector('span').textContent = 'Copied!';
  document.getElementById('copy-status').textContent = 'Citation copied to clipboard.';
  setTimeout(() => { copyButton.querySelector('span').textContent = 'Copy citation'; }, 2200);
});
const dialog = document.getElementById('image-dialog');
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
  const img = document.getElementById('dialog-image');
  img.src = button.dataset.image;
  img.alt = button.querySelector('img').alt;
  document.getElementById('dialog-caption').textContent = button.dataset.caption;
  dialog.showModal();
}));
document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
