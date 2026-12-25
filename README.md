# TIMS V17 藥局問卷上線指南

1. 沿用 V15 建立的兩份 Google 表單。請在 A、B 表單編輯頁逐一確認已發布、接受回覆、知道連結的任何人可填寫、不限一次、不要求登入、不自動收集電子郵件、關閉回覆摘要分享。兩份回覆試算表只供授權人員使用，聯絡資料請限制存取。
2. 解壓後把檔案直接放在 GitHub Pages 發布目錄，保留檔名，index.html 要在該目錄第一層。既有網站請以 V17 全套覆蓋。新網站可在 Settings → Pages → Deploy from a branch 選 main 和 /(root)，儲存後等待部署完成。不要上傳試算表、回覆資料或帳號金鑰。
3. 以無痕視窗開啟 GitHub Pages 網址，用自己可控的測試聯絡方式完成一次。另在手機測一次。檢查兩份試算表各新增一列、RID 相同、A 的 VERSION 為 V17、CBC_JSON 的 tasks 有 10 組、CBC_01_SEC 至 CBC_10_SEC 各有數值、B 有正確聯絡資料。標記測試 RID，分析和發券時排除。確認後只分享網站網址。
4. 若缺資料，暫停發放，先檢查兩表發布權限、回覆目的地與 forms.js 的 Entry ID。刪題重建或重建表單都需重新核對。網頁使用跨站直接送出，無法讀取 Google 收件結果。兩表獨立，可能只收到一表。請定期用 RID 核對缺漏與重複，另依手機、信箱檢核重複領券。網站不會自動發券。
5. 未通過篩選不送出。填答進度保留於同一分頁，手機必填，若不領券可填「無」，電子信箱選填，重新整理聯絡頁須重填。傳送期間請勿關閉或重新整理。網路錯誤可在原頁重試，若 B 失敗只重試 B。重新整理不會自動重送。

首頁識別碼是本機隨機圖形驗證，不傳給 Google，不等同 RID。僅能減少簡單自動填答，無法攔截直接提交表單的程式。前三題均答完才套用原篩選條件。

## 回覆編碼

單選從 1 開始，複選依序以 | 分隔，品牌未選任何形象記 NONE。矩陣依畫面順序逐列編碼。其他補充文字與信箱若以 =、+、-、@ 開頭，加上「文字：」前綴。手機加 TW_ 以保留 0。PHONE 為「無」代表放棄禮券，即使有信箱也不發券。核對重複手機時請排除「無」。A 的 T_PHONE_SEC、T_EMAIL_SEC 只記錄秒數。CBC_JSON 內 id 等於 RID，tasks 各列依序為左卡、右卡、選中卡。monitor.html 可手動貼入 CBC_JSON 欄檢查分布，不會自動同步或調整抽樣。

## 計時

首頁及 CBC 說明頁另計。一般頁面返回時累加，切換分頁或隱藏時暫停。每題 CBC 從兩圖載入解碼完成到確認，包含放大和改選。TOTAL_SEC 是以下 31 欄總和。CBC_TIME_SEC 是 10 題時間的相同副本，請勿再次加總。時間只表示可見停留，不保證全程專注。計時以瀏覽器為準，強制關閉、清除儲存或長時間休眠可能影響結果。

- T_HOME_SEC　首頁閱讀
- T_RECENT_SEC　近三個月到店
- T_FREQUENCY_SEC　到店次數
- T_MEMBER_SEC　會員品牌
- T_INCENTIVE_SEC　會員誘因
- T_TRANSPORT_SEC　交通方式
- T_PURPOSE_SEC　到店目的
- T_FACTOR_SEC　選擇考量 11 項整頁
- T_IMG_YES_SEC　躍獅形象
- T_IMG_TREE_SEC　大樹形象
- T_IMG_DING_SEC　丁丁形象
- T_IMG_YOURS_SEC　佑全形象
- T_IMG_IDEAL_SEC　理想藥局形象
- CBC_INTRO_SEC　CBC 操作說明
- CBC_01_SEC　CBC 第 1 組兩卡載入至確認
- CBC_02_SEC　CBC 第 2 組兩卡載入至確認
- CBC_03_SEC　CBC 第 3 組兩卡載入至確認
- CBC_04_SEC　CBC 第 4 組兩卡載入至確認
- CBC_05_SEC　CBC 第 5 組兩卡載入至確認
- CBC_06_SEC　CBC 第 6 組兩卡載入至確認
- CBC_07_SEC　CBC 第 7 組兩卡載入至確認
- CBC_08_SEC　CBC 第 8 組兩卡載入至確認
- CBC_09_SEC　CBC 第 9 組兩卡載入至確認
- CBC_10_SEC　CBC 第 10 組兩卡載入至確認
- T_GENDER_SEC　性別
- T_ROLE_SEC　主要身分
- T_FAMILY_SEC　家庭成員
- T_TRAIT_SEC　個人特質 8 項整頁
- T_CHANNEL_SEC　資訊管道
- T_PHONE_SEC　手機頁
- T_EMAIL_SEC　電子信箱頁
