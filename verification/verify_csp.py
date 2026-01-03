from playwright.sync_api import sync_playwright

def verify_csp(page):
    # Enable console logging
    page.on("console", lambda msg: print(f"Browser Console: {msg.text}"))
    page.on("pageerror", lambda err: print(f"Browser Error: {err}"))

    page.goto("http://localhost:8080")

    # Check for CSP meta tag
    csp_meta = page.locator('meta[http-equiv="Content-Security-Policy"]')
    if csp_meta.count() > 0:
        content = csp_meta.get_attribute("content")
        print(f"CSP Content: {content}")
    else:
        print("CSP meta tag NOT found!")

    # Check if Service Worker is registered (logs should show success)
    page.wait_for_timeout(2000) # Give it a moment

    # Take a screenshot to verify UI is still intact
    page.screenshot(path="verification/csp_check.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        try:
            verify_csp(page)
        except Exception as e:
            print(f"Verification failed: {e}")
        finally:
            browser.close()
