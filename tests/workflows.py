"""Browser smoke checks. Run against a local Flutter Journey server."""
import json
import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

BASE_URL = os.getenv("JOURNEY_URL", "http://localhost:3107")
OUT = Path(os.getenv("JOURNEY_TEST_OUTPUT", ".next/journey-test"))
OUT.mkdir(parents=True, exist_ok=True)

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        headless=True, executable_path=os.getenv("JOURNEY_BROWSER") or None
    )
    page = browser.new_page(accept_downloads=True, viewport={"width": 1440, "height": 930})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(BASE_URL, wait_until="domcontentloaded")
    expect(page.get_by_role("heading", name="Lộ trình học Flutter")).to_be_visible()
    expect(page.get_by_text("Đã lưu cục bộ")).to_be_visible(timeout=15000)
    expect(page.get_by_text("2/63")).to_be_visible()
    expect(page.get_by_role("link", name="StatelessWidget", exact=True).first).to_be_visible()
    page.screenshot(path=OUT / "roadmap.png")
    print("PASS seeded roadmap and recommendation", flush=True)

    page.get_by_label("Lọc bài học theo từ khóa").fill("interceptor")
    expect(page.get_by_role("link", name="Interceptor & Error Handling")).to_be_visible()
    page.get_by_role("button", name="Hoàn thành", exact=True).click()
    expect(page.get_by_text("Không tìm thấy bài học phù hợp.")).to_be_visible()
    page.get_by_role("button", name="Tất cả bài học").click()
    page.get_by_label("Lọc bài học theo từ khóa").clear()
    page.get_by_role("link", name="StatelessWidget", exact=True).first.click()
    expect(page.get_by_role("heading", name="StatelessWidget", exact=True)).to_be_visible()
    expect(page.get_by_role("heading", name="So sánh React Native")).to_be_visible()
    expect(page.locator(".shiki").first).to_be_visible()
    status = page.get_by_role("combobox", name="Trạng thái bài học", exact=True)
    expect(status).to_have_value("not_started")
    status.select_option("in_progress")
    expect(status).to_have_value("in_progress")
    page.get_by_role("button", name="Hoàn thành bài học").click()
    expect(status).to_have_value("completed")
    page.reload(wait_until="domcontentloaded")
    expect(status).to_have_value("completed")
    print("PASS filtering, lesson, highlighting, status and reload", flush=True)

    page.get_by_role("button", name="Tạo ghi chú").click()
    page.get_by_role("textbox", name="Tiêu đề", exact=True).fill("Lifecycle kiểm thử")
    page.get_by_role("textbox", name="Nội dung", exact=True).fill("**Nội dung đậm**\n\n```dart\nfinal ready = true;\n```\n\n<script>alert('test')</script>")
    page.get_by_role("button", name="Xem trước").click()
    expect(page.locator(".note-preview strong")).to_have_text("Nội dung đậm")
    expect(page.locator(".note-preview code")).to_contain_text("final ready")
    expect(page.locator(".note-preview script")).to_have_count(0)
    page.get_by_role("link", name="Tất cả ghi chú").click()
    page.get_by_label("Tìm ghi chú").fill("nội dung đậm")
    expect(page.get_by_role("button", name="Lifecycle kiểm thử", exact=True)).to_be_visible()
    page.get_by_label("Lọc ghi chú theo chặng").select_option("ui-layout")
    expect(page.get_by_text("Không có ghi chú phù hợp.")).to_be_visible()
    page.get_by_label("Lọc ghi chú theo chặng").select_option("fundamentals")
    page.get_by_role("button", name="Lifecycle kiểm thử", exact=True).click()
    page.get_by_role("textbox", name="Tiêu đề", exact=True).fill("Lifecycle đã sửa")
    expect(page.get_by_role("button", name="Lifecycle đã sửa", exact=True)).to_be_visible()
    print("PASS notes CRUD editing, autosave, filtering and safe preview", flush=True)

    page.get_by_role("link", name="Cài đặt").click()
    page.get_by_label("Chế độ hiển thị").select_option("dark")
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    with page.expect_download() as download_info:
        page.get_by_role("button", name="Xuất JSON").click()
    backup = OUT / "backup.json"
    download_info.value.save_as(backup)
    assert json.loads(backup.read_text(encoding="utf-8"))["notes"][0]["title"] == "Lifecycle đã sửa"
    page.reload(wait_until="domcontentloaded")
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")

    page.get_by_role("link", name="Tất cả ghi chú").click()
    page.once("dialog", lambda dialog: dialog.accept())
    page.get_by_role("button", name="Xóa Lifecycle đã sửa").click()
    expect(page.get_by_text("Chưa có ghi chú.", exact=False)).to_be_visible()
    page.get_by_role("link", name="Cài đặt").click()
    page.locator('input[type="file"]').set_input_files({"name": "invalid.json", "mimeType": "application/json", "buffer": b'{}'})
    expect(page.get_by_text("Tệp sao lưu không hợp lệ", exact=False)).to_be_visible()
    page.locator('input[type="file"]').set_input_files(backup)
    page.get_by_role("button", name="Xác nhận thay thế").click()
    page.get_by_role("link", name="Tất cả ghi chú").click()
    expect(page.get_by_role("button", name="Lifecycle đã sửa", exact=True)).to_be_visible()
    print("PASS dark mode, deletion, backup validation and restore", flush=True)

    page.get_by_label("Tìm trong giáo trình").fill("devtools")
    page.get_by_role("link", name="Performance & DevTools").click()
    expect(page.get_by_role("heading", name="Performance & DevTools", exact=True)).to_be_visible()
    page.set_viewport_size({"width": 390, "height": 844})
    page.get_by_role("button", name="Mở menu").click()
    page.get_by_role("link", name="Lộ trình", exact=True).first.click()
    expect(page.get_by_role("heading", name="Lộ trình học Flutter")).to_be_visible()
    expect(page.get_by_text("3/63")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth === window.innerWidth")
    page.screenshot(path=OUT / "mobile.png")
    page.get_by_label("Hoàn thành StatelessWidget").uncheck()
    expect(page.get_by_text("2/63")).to_be_visible()
    for width in (320, 768, 1024):
        page.set_viewport_size({"width": width, "height": 844})
        assert page.evaluate("document.documentElement.scrollWidth === window.innerWidth"), width
    legacy = json.loads(backup.read_text(encoding="utf-8"))
    legacy["version"] = 0
    legacy["preferences"].pop("lastLessonId")
    legacy["notes"][0]["createdAt"] = "2026-12-23T14:15:00+07:00"
    page.evaluate("(value) => localStorage.setItem('flutter-journey:v1', value)", json.dumps(legacy))
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_text("3/63")).to_be_visible()
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    page.get_by_role("link", name="Tất cả ghi chú").click()
    expect(page.get_by_role("button", name="Lifecycle đã sửa", exact=True)).to_be_visible()
    page.evaluate("localStorage.setItem('flutter-journey:v1', 'not-json')")
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_text("Chưa lưu được")).to_be_visible()
    assert page.evaluate("localStorage.getItem('flutter-journey:v1')") == "not-json"
    assert not errors, errors
    print("PASS global search, responsive layout, checkbox, migration and corrupt storage handling", flush=True)
    browser.close()
