
from playwright.sync_api import sync_playwright

def verify_csp():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Start a simple server for the current directory
        # Since I can not run a background process easily in this python script without blocking,
        # I will assume the server is running on port 8080 or I need to run it in the background first.
        # But wait, I can serve the file using file:// protocol for simplicity if CSP allows it?
        # Actually CSP "self" might be tricky with file://.
        # So I should run a python http server in background.

        page.goto("http://localhost:8080")

        # Check for CSP meta tag
        csp_meta = page.locator("meta[http-equiv=\"Content-Security-Policy\"]")
        if csp_meta.count() > 0:
            print("CSP Meta tag found.")
            content = csp_meta.get_attribute("content")
            print(f"CSP Content: {content}")
            if "default-src self" in content:
                 print("CSP is strict.")
            else:
                 print("CSP is NOT strict.")
        else:
            print("CSP Meta tag NOT found.")

        # Check for inline script execution (should be none ideally, but I moved it)
        # I can check if SW registration log appears in console

        # Screenshot
        page.screenshot(path="verification/csp_check.png")
        browser.close()

if __name__ == "__main__":
    verify_csp()
