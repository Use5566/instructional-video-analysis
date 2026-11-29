const fields = `
<fieldset>
  <legend>基本資料</legend>
  <div class="intake-grid">
    <label>姓名（必填）<input type="text" required maxlength="80" pattern=".*\\S.*" autocomplete="off"></label>
    <label>教材參考版本（必填）<select required>
      <option value="" disabled hidden selected>請選擇教材參考版本</option>
      <option>115學年康軒</option><option>115學年翰林</option><option>115學年南一</option>
    </select></label>
    <label>教學主題（必填）<input type="text" placeholder="例：氧氣具有助燃性" required maxlength="150" pattern=".*\\S.*" autocomplete="off"></label>
    <label>年級（必填）<select required>
      <option value="" disabled hidden selected>請選擇年級</option>
      <option>國小三年級</option><option>國小四年級</option>
      <option>國小五年級</option><option>國小六年級</option>
    </select></label>
  </div>
  <label>教學流程或補充說明（選填）<textarea rows="3" maxlength="500" aria-describedby="teaching-notes-hint" placeholder="說明流程有助於 AI 模型精確辨識影片內容。"></textarea></label>
  <p id="teaching-notes-hint" class="field-note">最多 500 字。<strong class="privacy-warning">請勿填寫學生姓名、聯絡方式或其他個人資料。</strong></p>
  <p class="field-note">正式收件的聯絡信箱會由 Google 登入帶入。</p>
</fieldset>
<fieldset>
  <legend>注意事項與同意</legend>
  <label class="option"><input id="terms-accepted" type="checkbox" required><span><strong>使用須知（必填）</strong><br>我有權提供影片，並會避免納入未授權的第三人資料。AI 分析僅供參考。</span></label>
  <label class="option"><input id="ai-processing-accepted" type="checkbox" required><span><strong>AI 處理（必填）</strong><br>我已閱讀 AI 處理說明，同意平台使用符合資料政策的 Gemini 分析影片並回傳結果。</span></label>
  <label class="option"><input id="personal-data-accepted" type="checkbox" required><span><strong>個人資料處理（必填）</strong><br>我已閱讀個人資料處理說明，同意平台為收件、分析及回覆處理必要資料。</span></label>
  <label class="option"><input id="research-opt-in" type="checkbox"><span><strong>研究使用（選填）</strong><br>我同意平台依研究說明保存原片和分析報告，供研究使用。不勾選仍可使用正式分析服務。</span></label>
</fieldset>
`;

export function mountIntakeFields(target) {
  target.innerHTML = fields;
}

const previewFields = document.querySelector("#preview-fields");
if (previewFields) {
  mountIntakeFields(previewFields);
  const form = previewFields.closest("form");
  form.addEventListener("submit", (event) => event.preventDefault());
  const check = form.querySelector("button");
  check.disabled = false;
  check.addEventListener("click", () => {
    const status = form.querySelector("[role=status]");
    status.textContent = form.reportValidity() ? "預覽檢查通過。填寫內容未送出。" : "";
  });
}
