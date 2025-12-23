from playwright.sync_api import sync_playwright, expect
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the app
        page.goto("http://localhost:8000")

        # Check title
        expect(page).to_have_title("Moss Notes")

        # Check ARIA label
        textarea = page.get_by_label("Твоя заметка")
        expect(textarea).to_be_visible()

        # Check focus state (visual check requires screenshot)
        textarea.focus()
        page.screenshot(path="verification/focus_state.png")

        # Check autosave feedback
        textarea.fill("Hello World")
        status = page.locator("#thought")

        # Should see "Saving..." immediately (well, very quickly)
        # Note: Depending on timing, we might miss the exact "Сохранение..." if it's too fast,
        # but my code does `status.textContent = 'Сохранение...'` immediately.
        # But Playwright fill might trigger it multiple times.
        # Let's wait for "Сохранено" which comes after 1s.

        expect(status).to_have_text("Сохранено", timeout=3000)
        page.screenshot(path="verification/saved_state.png")

        print("Verification script completed successfully.")
        browser.close()

if __name__ == "__main__":
    run()
