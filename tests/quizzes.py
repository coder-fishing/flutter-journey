"""Chapter quiz smoke checks against a running Flutter Journey app."""

import os
import time
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

BASE_URL = os.getenv("JOURNEY_URL", "http://localhost:3107")
OUT = Path(os.getenv("JOURNEY_TEST_OUTPUT", ".next/journey-test"))
STAGES = {
    "fundamentals": "hot-reload",
    "ui-layout": "basic-animation",
    "interaction-navigation": "navigation",
    "state-management": "dependency-injection",
    "clean-architecture": "dependency-inversion",
    "networking-storage": "offline-first",
    "native-integration": "permissions-background",
    "testing-production": "deployment",
}
QUIZ = "/quiz/fundamentals"
SCORE = "/api/quizzes/score"
OUT.mkdir(parents=True, exist_ok=True)


def fill_answers(page, choices):
    for index, choice in enumerate(choices):
        page.locator('.quiz-options input').nth(choice).check()
        if index < len(choices) - 1:
            page.get_by_role("button", name="Câu tiếp theo").click()


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv("JOURNEY_BROWSER") or None)
    context = browser.new_context(viewport={"width": 1360, "height": 900})
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("https://dartpad.dev/**", lambda route: route.fulfill(body="DartPad"))

    page.goto(BASE_URL + "/roadmap")
    expect(page.get_by_role("main").get_by_role("link", name="Trắc nghiệm cuối chặng", exact=True)).to_have_count(8)
    expect(page.get_by_text("2/63")).to_be_visible()
    for stage_id, last_lesson in STAGES.items():
        href = f"/quiz/{stage_id}"
        page.goto(BASE_URL + f"/learn/{last_lesson}", wait_until="domcontentloaded")
        expect(page.get_by_role("link", name="Làm trắc nghiệm")).to_have_attribute("href", href)
        page.goto(BASE_URL + href, wait_until="domcontentloaded")
        expect(page.get_by_role("navigation", name="Chuyển đến câu hỏi").get_by_role("button")).to_have_count(10)
        expect(page.get_by_role("radio")).to_have_count(4)
    page.goto(BASE_URL + "/quiz/unknown-stage")
    expect(page.get_by_role("link", name="Về lộ trình")).to_be_visible()
    print("PASS eight quizzes, lesson entry points, and unknown stage", flush=True)

    page.goto(BASE_URL + QUIZ)
    submit = page.get_by_role("button", name="Nộp bài")
    expect(submit).to_be_disabled()
    expect(page.locator("#quiz-submit-hint")).to_be_visible()
    expect(page.locator("#quiz-review")).to_have_count(0)
    assert "correctChoiceId" not in page.request.get(BASE_URL + QUIZ).text()
    radios = page.get_by_role("radio")
    radios.nth(0).focus()
    radios.nth(0).press("Space")
    radios.nth(0).press("ArrowDown")
    expect(radios.nth(1)).to_be_checked()
    page.get_by_role("button", name="Câu tiếp theo").click()
    expect(page.locator("#quiz-question")).to_be_focused()
    page.get_by_role("button", name="Câu trước").click()
    expect(radios.nth(1)).to_be_checked()
    page.screenshot(path=OUT / "quiz-desktop.png")

    fill_answers(page, [1, 2, 1, 0, 3, 2, 0, 3, 1, 2])
    page.route("**" + SCORE, lambda route: route.fulfill(status=503))
    submit.click()
    expect(page.get_by_role("alert").filter(has_text="Chưa chấm được bài")).to_be_visible()
    expect(radios.nth(2)).to_be_checked()
    page.unroute("**" + SCORE)
    with page.expect_request(lambda req: req.url.endswith(SCORE)) as attempt:
        submit.click()
    payload = attempt.value.post_data_json
    expect(page.locator("#quiz-result")).to_be_focused()
    expect(page.locator(".quiz-score strong")).to_have_text("10/10")
    expect(page.get_by_role("link", name="Xem lại bài học", exact=False)).to_have_count(10)
    expect(page.get_by_role("link", name="Xem lại bài học · Widget & Widget Tree")).to_have_attribute("href", "/learn/widget-tree#theory")

    bad_requests = [
        {**payload, "stageId": "unknown-stage"},
        {**payload, "answers": payload["answers"][:-1]},
        {**payload, "answers": payload["answers"][:-1] + [payload["answers"][0]]},
        {**payload, "answers": [{**payload["answers"][0], "choiceId": "e"}] + payload["answers"][1:]},
    ]
    for invalid in bad_requests:
        response = page.request.post(BASE_URL + SCORE, data=invalid)
        assert response.status == 400 and "review" not in response.json()
    assert page.request.post(BASE_URL + SCORE, data="{").status == 400
    page.get_by_role("button", name="Làm lại").click()
    expect(radios.nth(1)).not_to_be_checked()
    fill_answers(page, [0] * 10)
    submit.click()
    expect(page.locator(".quiz-score strong")).to_have_text("2/10")
    expect(page.get_by_text("Điểm tốt nhất trên trình duyệt này: 10/10")).to_be_visible()
    page.reload()
    expect(page.get_by_text("Điểm tốt nhất trên trình duyệt này: 10/10")).to_be_visible()
    expect(submit).to_be_disabled()
    print("PASS keyboard, attempt navigation, server validation, retry, retake, and best score", flush=True)

    page.set_viewport_size({"width": 320, "height": 780})
    page.emulate_media(color_scheme="dark")
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    page.screenshot(path=OUT / "quiz-mobile-dark.png", full_page=True)
    page.evaluate("""() => {
      const setItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key.startsWith('flutter-journey:quiz-best:')) throw new Error('Storage blocked');
        return setItem.call(this, key, value);
      };
      localStorage.removeItem('flutter-journey:quiz-best:v1:guest:fundamentals');
    }""")
    fill_answers(page, [0] * 10)
    submit.click()
    expect(page.locator(".quiz-score strong")).to_have_text("2/10")
    expect(page.get_by_text("Điểm tốt nhất hiện không lưu được trên trình duyệt này.")).to_be_visible()
    page.goto(BASE_URL + "/roadmap")
    expect(page.get_by_text("2/63")).to_be_visible()
    assert not errors, errors
    print("PASS mobile width, dark mode, storage error, and independent lesson progress", flush=True)

    if os.getenv("JOURNEY_QUIZ_TEST_AUTH") == "1":
        account_id = "12345678-1234-4234-8234-123456789abc"
        email = "quiz-learner@example.invalid"
        context.route("**/rest/v1/lesson_progress*", lambda route: route.fulfill(json=[]))
        context.route("**/auth/v1/token*", lambda route: route.fulfill(json={
            "access_token": "test-access-token",
            "refresh_token": "test-refresh-token",
            "token_type": "bearer",
            "expires_in": 3600,
            "expires_at": int(time.time()) + 3600,
            "user": {"id": account_id, "email": email, "aud": "authenticated", "role": "authenticated",
                     "app_metadata": {"provider": "email"}, "user_metadata": {}},
        }))
        page.goto(BASE_URL + "/account")
        page.evaluate("""id => {
          localStorage.setItem('flutter-journey:quiz-best:v1:guest:fundamentals', JSON.stringify({correct: 10, total: 10}));
          localStorage.setItem(`flutter-journey:quiz-best:v1:account:${id}:fundamentals`, JSON.stringify({correct: 4, total: 10}));
        }""", account_id)
        page.get_by_label("Email", exact=True).fill(email)
        page.get_by_label("Mật khẩu", exact=True).fill("test-password")
        page.get_by_role("button", name="Đăng nhập", exact=True).click()
        expect(page.get_by_role("heading", name="Phiên đăng nhập")).to_be_visible()
        page.goto(BASE_URL + QUIZ)
        expect(page.get_by_text("Điểm tốt nhất trên trình duyệt này: 4/10")).to_be_visible()
        print("PASS account best score stays separate from the guest score", flush=True)
    browser.close()
