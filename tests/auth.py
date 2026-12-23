"""Browser tests for the account page. Supabase responses are simulated."""
import os
import time

from playwright.sync_api import expect, sync_playwright

BASE_URL = os.getenv("JOURNEY_URL", "http://localhost:3000")
EMAIL = "learner@example.invalid"
USER = {
    "id": "12345678-1234-4234-8234-123456789abc",
    "aud": "authenticated",
    "role": "authenticated",
    "email": EMAIL,
    "app_metadata": {"provider": "email"},
    "user_metadata": {},
    "created_at": "2026-01-01T00:00:00Z",
}
logout_scopes = []
cloud_progress = {}
reject_write = False


def handle_progress(route):
    global reject_write
    request = route.request
    assert request.headers.get("authorization") == "Bearer test-access-token"
    if request.method == "GET":
        assert f"user_id=eq.{USER['id']}" in request.url
        route.fulfill(json=list(cloud_progress.values()))
        return
    if reject_write:
        reject_write = False
        route.fulfill(status=403, json={"message": "Write temporarily blocked"})
        return
    assert request.method == "POST"
    rows = request.post_data_json
    for row in rows if isinstance(rows, list) else [rows]:
        assert row["user_id"] == USER["id"]
        assert bool(row["completed_at"]) == (row["status"] == "completed")
        if "ignore-duplicates" not in request.headers.get("prefer", "") or row["lesson_id"] not in cloud_progress:
            cloud_progress[row["lesson_id"]] = row
    route.fulfill(status=201)


def handle_auth(route):
    request = route.request
    action = request.url.split("/auth/v1/")[1].split("?")[0]
    if action == "signup":
        assert request.post_data_json["email"] == EMAIL
        assert request.post_data_json.get("code_challenge")
        assert "redirect_to=" in request.url
        route.fulfill(json=USER)
    elif action == "recover":
        assert request.post_data_json["email"] == EMAIL
        assert request.post_data_json.get("code_challenge")
        route.fulfill(json={})
    elif action == "user" and request.method == "PUT":
        assert request.post_data_json["password"] == "updated-password"
        route.fulfill(json=USER)
    elif action == "logout":
        logout_scopes.append("global" if "scope=global" in request.url else "local")
        route.fulfill(status=204)
    elif action == "token":
        if request.post_data_json.get("password") == "wrong-password":
            route.fulfill(
                status=400,
                headers={"x-supabase-api-version": "2024-01-01", "access-control-expose-headers": "x-supabase-api-version"},
                json={"code": "invalid_credentials", "msg": "Invalid login credentials"},
            )
            return
        route.fulfill(json={
            "access_token": "test-access-token",
            "refresh_token": "test-refresh-token",
            "token_type": "bearer",
            "expires_in": 3600,
            "expires_at": int(time.time()) + 3600,
            "user": USER,
        })
    else:
        raise AssertionError(f"Unexpected authentication endpoint: {action}")


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        headless=True, executable_path=os.getenv("JOURNEY_BROWSER") or None
    )
    context = browser.new_context()
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    context.route("**/auth/v1/**", handle_auth)
    context.route("**/rest/v1/lesson_progress*", handle_progress)
    page.goto(BASE_URL + "/roadmap", wait_until="domcontentloaded")
    header = page.get_by_role("banner")
    account_trigger = header.get_by_role("button", name="Tài khoản · Chưa đăng nhập", exact=True)
    account_trigger.hover()
    expect(header.get_by_role("link", name="Cài đặt", exact=True)).to_be_visible()
    header.get_by_role("link", name="Trang tài khoản", exact=True).click()
    page.get_by_label("Email", exact=True).fill(EMAIL)
    page.get_by_label("Mật khẩu", exact=True).fill("wrong-password")
    page.get_by_role("button", name="Hiện mật khẩu").click()
    expect(page.get_by_label("Mật khẩu", exact=True)).to_have_attribute("type", "text")
    page.get_by_role("button", name="Ẩn mật khẩu").click()
    page.get_by_role("button", name="Đăng nhập", exact=True).click()
    expect(page.get_by_text("Email hoặc mật khẩu không đúng.", exact=True)).to_be_visible()

    page.get_by_role("button", name="Tạo tài khoản mới").click()
    page.get_by_label("Email", exact=True).fill(EMAIL)
    page.get_by_label("Mật khẩu", exact=True).fill("test-password")
    page.get_by_label("Xác nhận mật khẩu", exact=True).fill("different-password")
    page.get_by_role("button", name="Tạo tài khoản", exact=True).click()
    expect(page.get_by_text("Nhập mật khẩu từ 8 ký tự và xác nhận lại đúng mật khẩu.")).to_be_visible()
    page.get_by_label("Xác nhận mật khẩu", exact=True).fill("test-password")
    page.get_by_role("button", name="Tạo tài khoản", exact=True).click()
    expect(page.get_by_text("Kiểm tra hộp thư", exact=False)).to_be_visible()

    page.get_by_role("button", name="Quay lại đăng nhập").click()
    page.get_by_label("Email", exact=True).fill(EMAIL)
    page.get_by_label("Mật khẩu", exact=True).fill("test-password")
    page.get_by_role("button", name="Đăng nhập", exact=True).click()
    expect(page.get_by_role("main").get_by_text(EMAIL, exact=True)).to_be_visible()
    expect(header.get_by_role("button", name=f"Tài khoản {EMAIL} · Đã đăng nhập", exact=True)).to_be_visible()
    expect(header.locator(".header-account-avatar")).to_have_text("L")
    expect(header.get_by_text("Tiến độ đã lưu trên Supabase", exact=True)).to_be_visible()
    header.get_by_role("button", name=f"Tài khoản {EMAIL} · Đã đăng nhập", exact=True).hover()
    expect(header.get_by_role("link", name="Cài đặt", exact=True)).to_be_visible()
    header.get_by_role("link", name="Cài đặt", exact=True).click()
    expect(page).to_have_url(BASE_URL + "/settings")
    page.goto(BASE_URL + "/account", wait_until="domcontentloaded")
    assert not cloud_progress
    page.once("dialog", lambda dialog: dialog.accept())
    page.get_by_role("button", name="Nhập tiến độ cục bộ", exact=False).click()
    expect(page.get_by_text("Đã nhập tiến độ từ trình duyệt.")).to_be_visible()
    assert cloud_progress["widget-tree"]["status"] == "completed"

    page.goto(BASE_URL + "/learn/stateless-widget", wait_until="domcontentloaded")
    page.get_by_role("button", name="Bài tiếp theo").click()
    dialog = page.get_by_role("dialog", name="Bạn đã học xong bài này chưa?")
    reject_write = True
    dialog.get_by_role("button", name="Đã hoàn thành", exact=True).click()
    expect(dialog.get_by_text("Chưa lưu được tiến độ.", exact=False)).to_be_visible()
    assert "stateless-widget" not in cloud_progress
    dialog.get_by_role("button", name="Đã hoàn thành", exact=True).click()
    expect(page).to_have_url(BASE_URL + "/learn/build-context")
    assert cloud_progress["stateless-widget"]["status"] == "completed"
    page.goto(BASE_URL + "/account", wait_until="domcontentloaded")
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_role("main").get_by_text(EMAIL, exact=True)).to_be_visible()
    expect(header.get_by_role("button", name=f"Tài khoản {EMAIL} · Đã đăng nhập", exact=True)).to_be_visible()

    second_tab = context.new_page()
    second_tab.goto(BASE_URL + "/roadmap", wait_until="domcontentloaded")
    expect(second_tab.get_by_role("checkbox", name="Hoàn thành StatelessWidget")).to_be_checked()
    second_tab.get_by_role("checkbox", name="Hoàn thành StatelessWidget").uncheck()
    expect(second_tab.get_by_role("banner").get_by_text("Tiến độ đã lưu trên Supabase", exact=True)).to_be_visible()
    assert cloud_progress["stateless-widget"]["status"] == "not_started"
    second_tab.goto(BASE_URL + "/account", wait_until="domcontentloaded")
    expect(second_tab.get_by_role("main").get_by_text(EMAIL, exact=True)).to_be_visible()

    header.get_by_role("button", name=f"Tài khoản {EMAIL} · Đã đăng nhập", exact=True).hover()
    header.get_by_role("button", name="Đăng xuất", exact=True).click()
    expect(header.get_by_role("button", name="Tài khoản · Chưa đăng nhập", exact=True)).to_be_visible()
    expect(second_tab.get_by_role("button", name="Đăng nhập", exact=True)).to_be_visible()
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_role("button", name="Đăng nhập", exact=True)).to_be_visible()

    page.get_by_role("button", name="Quên mật khẩu?").click()
    page.get_by_label("Email", exact=True).fill(EMAIL)
    page.get_by_role("button", name="Gửi liên kết").click()
    expect(page.get_by_text("Nếu email đã có tài khoản", exact=False)).to_be_visible()
    page.goto(BASE_URL + "/account?code=test-auth-code", wait_until="domcontentloaded")
    expect(page.get_by_role("heading", name="Đặt mật khẩu mới")).to_be_visible()
    page.get_by_label("Mật khẩu mới", exact=True).fill("updated-password")
    page.get_by_label("Xác nhận mật khẩu", exact=True).fill("updated-password")
    page.get_by_role("button", name="Lưu mật khẩu").click()
    expect(page.get_by_text("Đã cập nhật mật khẩu.")).to_be_visible()
    expect(page.get_by_role("main").get_by_text(EMAIL, exact=True)).to_be_visible()
    page.once("dialog", lambda dialog: dialog.accept())
    page.get_by_role("button", name="Đăng xuất mọi thiết bị").click()
    expect(page.get_by_text("Đã yêu cầu đăng xuất khỏi tất cả thiết bị.")).to_be_visible()
    assert logout_scopes == ["local", "global"], logout_scopes
    page.set_viewport_size({"width": 390, "height": 844})
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    page.set_viewport_size({"width": 320, "height": 844})
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    assert not errors, errors
    print("PASS auth, shared sessions, cloud import, progress persistence, failed write retry, and mobile layout")
    browser.close()
