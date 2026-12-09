# OPEN RSS

[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![Self-Hosted](https://img.shields.io/badge/Self--Hosted-100%25%20Private-16a34a)](#)
[![Inoreader Alternative](https://img.shields.io/badge/Alternative%20to-Inoreader%20%7C%20Feedly%20%7C%20Readwise-ff6b35)](#)
[![Bilingual](https://img.shields.io/badge/UI-English%20%7C%20Ti%E1%BA%BFng%20Vi%E1%BB%87t-6366f1)](#)

**Language / Ngôn ngữ:** [🇬🇧 English](#english) · [🇻🇳 Tiếng Việt](#tiếng-việt)

> 🚀 **Sponsored by [AnnamNode](https://annamnode.com/)** · B2B GTM Engineering & AI Revenue Automation Partner. We design and run production AI marketing automation, Clay enrichment pipelines, n8n CRM workflows (HubSpot, Salesforce), and server-side conversion tracking for B2B teams worldwide. Learn more at **[annamnode.com](https://annamnode.com/)**.

## Screenshots

![OPEN RSS Newsfeed — Inoreader-style reader UI](docs/screenshots/newsfeed.jpg)

| Hot News (Trending & Social Engagement Metrics) | Smart Feed Discovery & Quick Explore |
| :---: | :---: |
| ![Hot News with views and engagement](docs/screenshots/hot-news.jpg) | ![Add New Website, RSS & Social Sources](docs/screenshots/add-sources.jpg) |

---

## English

**OPEN RSS** is a free, **self-hosted open-source alternative to Inoreader, Feedly, Readwise Reader, and FreshRSS** running on Docker. Read blogs, news sites, newsletters, and social media (**YouTube, TikTok, X / Twitter, LinkedIn, Facebook, Telegram, Bluesky**) in one fast, distraction-free inbox with zero subscription fees.

### Why OPEN RSS?

* **Familiar 3-Column Inoreader-Style UI:** Organize feeds by folders, color tags, bookmarks, unread/read status, full-text search, **Dark/Light mode**, and **English / Vietnamese** interface.
* **Follow Websites Even Without RSS:** Paste any URL and OPEN RSS automatically detects RSS/Atom feeds—or falls back to smart free methods (Sitemap, built-in HTML/JSON scraper, Google News, or RSSHub) so you can track almost any site.
* **All Your Social Feeds in One Place:**
  * **YouTube:** Follow channels (with optional Shorts filter) and watch embedded videos.
  * **TikTok:** Follow creators and play videos directly inside the reader.
  * **LinkedIn, X (Twitter), Facebook, Telegram, Bluesky, Google News & Alerts:** Track posts and updates without endless scrolling or algorithms.
* **Built-in Social Engagement Metrics ($0):** Automatically displays views, likes, comments, and shares for TikTok, YouTube, X, and public LinkedIn posts right in your feed list.
* **Full-Text Reading, Archive & Bulk Export:** Fetch full article content with one click, pull older posts beyond RSS limits, or bulk-export selected articles as **Markdown** or an offline **ZIP archive** (Markdown + images + CSV).
* **Easy Migration from Inoreader / Feedly:** Import and export your channels anytime via **OPML**, **JSON**, or **CSV**.

### Quick Start

1. **Prerequisites:** Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Docker Engine + Docker Compose).
2. **Clone the repository:**

```bash
git clone https://github.com/caodung0712/open-rss.git
cd open-rss
```

3. **Configure environment:**

```bash
cp .env.example .env
```

Edit `.env` to set your admin password (and optional tokens only if you want X or Facebook integration).

4. **Start OPEN RSS:**

```bash
make up
```

5. **Open in your browser:**
   * **Reader UI:** `http://localhost:3000`
   * **Add / Import Sources:** `http://localhost:3000/add`
   * **Manage Feeds & Storage:** `http://localhost:3000/manage`
   * **System Status:** `http://localhost:3000/status`

6. **Common Commands:**
   * Stop: `make down`
   * Backup database: `make backup`
   * Update containers: `docker compose pull && docker compose up -d`

### Keyboard Shortcuts

`j` / `k` Next / Previous · `Enter` / `o` Open / Close · `m` Mark read/unread · `s` Bookmark · `v` Open original · `Shift + A` Mark all read · `/` Search · `Esc` Close

---

## Tiếng Việt

**OPEN RSS** là **trình đọc RSS & theo dõi mạng xã hội tự host miễn phí**, thay thế trực tiếp cho **Inoreader, Feedly, Readwise Reader, FreshRSS** và các ứng dụng đọc tin trả phí khác. Chạy gọn trong 1 bộ Docker, giúp bạn gom toàn bộ báo chí, blog và mạng xã hội (**YouTube, TikTok, X / Twitter, LinkedIn, Facebook, Telegram, Bluesky**) vào một giao diện đọc tin duy nhất, không quảng cáo, không thuật toán gây xao nhãng.

### Tính năng nổi bật

* **Giao diện 3 cột quen thuộc kiểu Inoreader:** Lọc theo thư mục, nguồn tin, trạng thái đã đọc/chưa đọc, bài đã lưu (Bookmark), tìm kiếm toàn văn, gắn **Tag màu**, hỗ trợ **Dark/Light mode** và song ngữ **Tiếng Việt / English**.
* **Theo dõi cả Website không có RSS:** Chỉ cần dán link trang web, OPEN RSS tự dò RSS có sẵn hoặc tự động chuyển sang các cách lấy bài miễn phí (Sitemap, bộ đọc trang thông minh, Google News, RSSHub).
* **Gom toàn bộ mạng xã hội vào một nơi:**
  * **YouTube:** Theo dõi kênh bằng `@handle` hoặc link, có tuỳ chọn ẩn video Shorts.
  * **TikTok:** Theo dõi kênh và xem video trực tiếp ngay trong trình đọc.
  * **LinkedIn, X (Twitter), Facebook, Telegram, Bluesky, Google News & Alerts:** Cập nhật bài mới nhanh gọn mà không cần lướt từng ứng dụng.
* **Xem luôn lượt xem & tương tác ($0 miễn phí):** Tự động hiển thị lượt xem, thích, bình luận, chia sẻ cho TikTok, YouTube, X và LinkedIn công khai ngay trên danh sách bài.
* **Đọc toàn văn, kéo bài cũ & xuất dữ liệu hàng loạt:** Bấm lấy toàn văn bài viết, tải thêm bài cũ vượt giới hạn RSS, chọn nhiều bài để copy **Markdown** hoặc tải trọn bộ file **ZIP** (Markdown + ảnh offline + CSV).
* **Chuyển từ Inoreader / Feedly cực nhanh:** Hỗ trợ **Import / Export** danh sách kênh qua **OPML**, **JSON** và **CSV**.

### Hướng dẫn cài đặt nhanh

1. **Yêu cầu:** Máy đã cài [Docker Desktop](https://www.docker.com/products/docker-desktop/) (hoặc Docker Engine + Docker Compose).
2. **Tải mã nguồn:**

```bash
git clone https://github.com/caodung0712/open-rss.git
cd open-rss
```

3. **Tạo file cấu hình:**

```bash
cp .env.example .env
```

Mở file `.env` để đặt mật khẩu đăng nhập (các token X / Facebook là tuỳ chọn, chỉ cần điền nếu bạn dùng).

4. **Khởi chạy hệ thống:**

```bash
make up
```

5. **Truy cập trên trình duyệt:**
   * **Trình đọc chính:** `http://localhost:3000`
   * **Thêm / Import nguồn tin:** `http://localhost:3000/add`
   * **Quản lý nguồn & dung lượng:** `http://localhost:3000/manage`
   * **Trạng thái hệ thống:** `http://localhost:3000/status`

6. **Lệnh thường dùng:**
   * Dừng hệ thống: `make down`
   * Sao lưu dữ liệu: `make backup`
   * Cập nhật phiên bản mới: `docker compose pull && docker compose up -d`

### Phím tắt đọc nhanh

`j` / `k` Bài sau / trước · `Enter` / `o` Mở / đóng bài · `m` Đánh dấu đã đọc · `s` Lưu bài (Bookmark) · `v` Mở trang gốc · `Shift + A` Đánh dấu đọc tất cả · `/` Tìm kiếm · `Esc` Đóng

---

## Credits

Powered by [Miniflux](https://miniflux.app/), [RSSHub](https://docs.rsshub.app/), Next.js, FastAPI, PostgreSQL, and Redis.

Built & shared by **[AnnamNode](https://annamnode.com/)** · AI Workflow Automation & B2B GTM Engineering.
