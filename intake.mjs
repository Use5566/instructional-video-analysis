const fields = `
<fieldset>
  <legend>基本資料</legend>
  <div class="intake-grid">
    <label>姓名（必填）<input type="text" required maxlength="80" pattern=".*\\S.*" autocomplete="off"></label>
    <label>教學領域（必填）<select required>
      <option value="">請選擇教學領域</option>
      <option>國語文</option><option>英語文</option><option>數學</option><option>自然科學</option>
      <option>社會</option><option>生活課程</option><option>藝術</option><option>健康與體育</option>
      <option>綜合活動</option><option>科技</option><option>其他</option>
    </select></label>
    <label>教學主題／單元（必填）<input type="text" required maxlength="150" pattern=".*\\S.*" autocomplete="off"></label>
    <label>教學對象／年級（必填）<select required>
      <option value="">請選擇教學對象</option>
      <option>國小一年級</option><option>國小二年級</option><option>國小三年級</option>
      <option>國小四年級</option><option>國小五年級</option><option>國小六年級</option>
      <option>國中</option><option>高中</option><option>其他／不適用</option>
    </select></label>
  </div>
  <label>教學情境或補充說明（選填）<textarea rows="3" maxlength="500" placeholder="請勿填寫學生姓名或其他個人資料。"></textarea></label>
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
