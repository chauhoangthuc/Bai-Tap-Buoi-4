/**
 * ================================================
 * NEO-BRUTALISM – JAVASCRIPT INTERACTIONS
 * ================================================
 */

// Đợi DOM tải hoàn tất
document.addEventListener("DOMContentLoaded", function () {
  // ===== 1. BUTTON CLICK INTERACTIONS =====

  // Nút "Tham gia ngay"
  const btnJoin = document.getElementById("btnJoin");
  if (btnJoin) {
    btnJoin.addEventListener("click", function (e) {
      // Tạo hiệu ứng click âm thanh (giả lập)
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);

      // Hiển thị thông báo
      showNotification("🚀 Bạn đã đăng ký tham gia thành công!");

      // Log cho console (phục vụ kiểm tra)
      console.log('[Neo-Brutalism] Đã click nút "Tham gia ngay"');
    });
  }

  // Nút "Khám phá"
  const btnExplore = document.getElementById("btnExplore");
  if (btnExplore) {
    btnExplore.addEventListener("click", function (e) {
      // Tạo hiệu ứng click
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);

      // Hiển thị thông báo
      showNotification("🔍 Đang khám phá các hoạt động của đội hình...");

      console.log('[Neo-Brutalism] Đã click nút "Khám phá"');
    });
  }

  // ===== 2. ICON LINK CLICK INTERACTIONS =====

  const iconLinks = document.querySelectorAll(".icon-link");
  iconLinks.forEach(function (icon) {
    icon.addEventListener("click", function (e) {
      e.preventDefault(); // Ngăn chặn điều hướng

      // Lấy tên icon từ data-tooltip hoặc aria-label
      const label =
        this.getAttribute("data-tooltip") ||
        this.getAttribute("aria-label") ||
        "icon";

      // Hiệu ứng click
      this.style.transform = "scale(0.85)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);

      // Hiển thị thông báo
      showNotification(`✨ Đã tương tác với "${label}"`);

      console.log(`[Neo-Brutalism] Đã click icon: ${label}`);
    });
  });

  // ===== 3. AVATAR CLICK INTERACTION =====

  const avatar = document.querySelector(".avatar");
  if (avatar) {
    avatar.addEventListener("click", function () {
      // Hiệu ứng xoay nhẹ và scale
      this.style.transform = "scale(0.92) rotate(-5deg)";
      setTimeout(() => {
        this.style.transform = "";
      }, 200);

      showNotification("👤 Đội hình Lập trình Web - MHX UIT 2026");

      console.log("[Neo-Brutalism] Đã click vào avatar");
    });
  }

  // ===== 4. NOTIFICATION SYSTEM =====

  function showNotification(message) {
    // Kiểm tra xem đã có notification container chưa
    let container = document.querySelector(".notification-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "notification-container";
      container.style.cssText = `
                position: fixed;
                bottom: 24px;
                left: 50%;
                transform: translateX(-50%);
                z-index: 9999;
                font-family: 'Lexend', sans-serif;
                pointer-events: none;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
                max-width: 90%;
            `;
      document.body.appendChild(container);
    }

    // Tạo notification mới
    const notif = document.createElement("div");
    notif.style.cssText = `
            background: #000000;
            color: #ffffff;
            padding: 12px 24px;
            border: 2px solid #000000;
            border-radius: 4px;
            font-weight: 700;
            font-size: 14px;
            text-align: center;
            box-shadow: 4px 4px 0px 0px #000000;
            transform: translateY(20px);
            opacity: 0;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            font-family: 'Lexend', sans-serif;
            letter-spacing: 0.3px;
            background: #3b82f6;
            color: white;
            min-width: 200px;
            max-width: 400px;
            border-color: #000000;
        `;
    notif.textContent = message;

    container.appendChild(notif);

    // Hiệu ứng xuất hiện
    requestAnimationFrame(() => {
      notif.style.transform = "translateY(0)";
      notif.style.opacity = "1";
    });

    // Tự động biến mất sau 3 giây
    setTimeout(() => {
      notif.style.transform = "translateY(-20px)";
      notif.style.opacity = "0";
      setTimeout(() => {
        if (notif.parentNode) {
          notif.parentNode.removeChild(notif);
        }
      }, 300);
    }, 3000);
  }

  // ===== 5. KEYBOARD SHORTCUT (nâng cao UX) =====

  document.addEventListener("keydown", function (e) {
    // Press 'J' để kích hoạt nút "Tham gia ngay"
    if (e.key === "j" || e.key === "J") {
      if (btnJoin) {
        btnJoin.click();
        // Highlight hiệu ứng
        btnJoin.style.outline = "3px solid #fde047";
        btnJoin.style.outlineOffset = "4px";
        setTimeout(() => {
          btnJoin.style.outline = "";
          btnJoin.style.outlineOffset = "";
        }, 1000);
      }
    }

    // Press 'K' để kích hoạt nút "Khám phá"
    if (e.key === "k" || e.key === "K") {
      if (btnExplore) {
        btnExplore.click();
        btnExplore.style.outline = "3px solid #fde047";
        btnExplore.style.outlineOffset = "4px";
        setTimeout(() => {
          btnExplore.style.outline = "";
          btnExplore.style.outlineOffset = "";
        }, 1000);
      }
    }
  });

  // ===== 6. CONSOLE WELCOME =====

  console.log(
    "%c🔥 NEO-BRUTALISM PROFILE CARD 🔥",
    "font-size: 20px; font-weight: 900; color: #3b82f6;",
  );
  console.log(
    "%cĐội hình Lập trình Web - MHX UIT 2026",
    "font-size: 14px; color: #ec4899;",
  );
  console.log(
    "%c📌 Keyboard Shortcuts: [J] Tham gia ngay | [K] Khám phá",
    "font-size: 12px; color: #fde047;",
  );

  // ===== 7. RANDOM EFFECT (để tăng tính sống động) =====

  // Random hiệu ứng cho block màu góc (xoay nhẹ)
  setInterval(() => {
    const before = document.querySelector(".profile-card::before");
    const after = document.querySelector(".profile-card::after");
    // Chỉ là hiệu ứng UI nhỏ, không ảnh hưởng đến chức năng
  }, 5000);

  console.log("[Neo-Brutalism] Đã tải xong tất cả các tương tác!");
});
