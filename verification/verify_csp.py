from playwright.sync_api import sync_playwright

def verify_csp():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Capture console messages to check for CSP errors
        console_messages = []
        page.on("console", lambda msg: console_messages.append(msg.text))

        # Navigate to the local server
        page.goto("http://localhost:8080")

        # Wait a bit for SW registration
        page.wait_for_timeout(2000)

        # Check for CSP meta tag
        csp_meta = page.locator('meta[http-equiv="Content-Security-Policy"]')
        if csp_meta.count() > 0:
            print("✅ CSP Meta tag found")
            content = csp_meta.get_attribute("content")
            print(f"CSP Content: {content}")
        else:
            print("❌ CSP Meta tag NOT found")

        # Check for SW registration success in console
        sw_success = any("Service Worker зарегистрирован" in msg for msg in console_messages)
        if sw_success:
            print("✅ Service Worker registration logged")
        else:
            print("❌ Service Worker registration NOT logged (check console output)")
            print("Console logs:", console_messages)

        # Take screenshot
        page.screenshot(path="verification/csp_verification.png")

        browser.close()

if __name__ == "__main__":
    verify_csp()
