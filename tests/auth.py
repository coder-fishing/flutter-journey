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


def handle_auth(route):
    request = route.request
    action = request.url.split("/auth/v1/")[1].split("?")[0]
    if action == "signup":
        assert request.post_data_json["email"] == EMAIL
        assert request.post_data_json.get("code_challenge")
        assert "redirect_to=" in request.url
        route.fulfill(json=USER)
    elif action == "logout":
        route.fulfill(status=204)
    elif action == "token":
        if request.post_data_json["password"] == "wrong-password":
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
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/auth/v1/**", handle_auth)
    page.goto(BASE_URL + "/roadmap", wait_until="domcontentloaded")
    page.get_by_role("link", name="Tài khoản").click()
    page.get_by_label("Email", exact=True).fill(EMAIL)
    page.get_by_label("Mật khẩu", exact=True).fill("wrong-password")
    page.get_by_role("button", name="Đăng nhập", exact=True).click()
    expect(page.get_by_text("Email hoặc mật khẩu không đúng.", exact=True)).to_be_visible()

    page.get_by_role("button", name="Tạo tài khoản mới").click()
    page.get_by_label("Email", exact=True).fill(EMAIL)
    page.get_by_label("Mật khẩu", exact=True).fill("test-password")
    page.get_by_role("button", name="Tạo tài khoản", exact=True).click()
    expect(page.get_by_text("Kiểm tra hộp thư", exact=False)).to_be_visible()

    page.get_by_role("button", name="Quay lại đăng nhập").click()
    page.get_by_label("Email", exact=True).fill(EMAIL)
    page.get_by_label("Mật khẩu", exact=True).fill("test-password")
    page.get_by_role("button", name="Đăng nhập", exact=True).click()
    expect(page.get_by_text(EMAIL, exact=True)).to_be_visible()
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_text(EMAIL, exact=True)).to_be_visible()

    page.get_by_role("button", name="Đăng xuất", exact=True).click()
    expect(page.get_by_text("Đã đăng xuất trên trình duyệt này.")).to_be_visible()
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_role("button", name="Đăng nhập", exact=True)).to_be_visible()
    assert not errors, errors
    print("PASS account navigation, invalid password, signup, session persistence, signout")
    browser.close()
