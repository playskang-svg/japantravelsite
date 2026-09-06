import subprocess
import time
import json
import re

def run_js(js_code):
    escaped_js = js_code.replace('\\', '\\\\').replace('"', '\\"')
    script = f'''
    tell application "Google Chrome"
        repeat with w in windows
            repeat with t in tabs of w
                if URL of t contains "3hoursahead.com" then
                    return execute t javascript "{escaped_js}"
                end if
            end repeat
        end repeat
    end tell
    '''
    p = subprocess.run(["osascript", "-e", script], capture_output=True, text=True)
    if p.returncode != 0:
        return None, p.stderr.strip()
    return p.stdout.strip(), ""

def navigate(url):
    script = f'''
    tell application "Google Chrome"
        repeat with w in windows
            repeat with t in tabs of w
                if URL of t contains "3hoursahead.com" then
                    set URL of t to "{url}"
                    return "ok"
                end if
            end repeat
        end repeat
    end tell
    '''
    subprocess.run(["osascript", "-e", script])

def ensure_page(target_url):
    out, _ = run_js("location.href")
    if out != target_url:
        print(f"Navigating to {target_url}...")
        navigate(target_url)
        time.sleep(3)

def search_product(keyword):
    js = f"""
    (() => {{
        const input = document.querySelector("input[placeholder*='검색']");
        if (!input) return "NO_INPUT";
        
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        nativeInputValueSetter.call(input, "{keyword}");
        input.dispatchEvent(new Event("input", {{ bubbles: true }}));
        input.dispatchEvent(new Event("change", {{ bubbles: true }}));
        
        input.dispatchEvent(new KeyboardEvent("keydown", {{ key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }}));
        input.dispatchEvent(new KeyboardEvent("keyup", {{ key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }}));
        return "SEARCH_DISPATCHED";
    }})()
    """
    return run_js(js)

def get_search_results():
    js = """
    (() => {
        const buttons = Array.from(document.querySelectorAll("button")).filter(b => b.innerText.trim() === "제휴링크 만들기");
        const rows = [];
        for (let i = 0; i < buttons.length; i++) {
            const btn = buttons[i];
            let p = btn.parentElement;
            for (let j = 0; j < 5; j++) {
                if (p && p.innerText && p.innerText.includes("\\n") && p.innerText.length > btn.innerText.length + 5) break;
                if (p) p = p.parentElement;
            }
            if (p) {
                rows.push({
                    btnIndex: i,
                    text: p.innerText.replace(/\\n+/g, " | ")
                });
            }
        }
        return JSON.stringify(rows);
    })()
    """
    out, _ = run_js(js)
    try:
        return json.loads(out)
    except:
        return []

def click_create_button(btn_index):
    js = f"""
    (() => {{
        const buttons = Array.from(document.querySelectorAll("button")).filter(b => b.innerText.trim() === "제휴링크 만들기");
        if (buttons[{btn_index}]) {{
            buttons[{btn_index}].click();
            return "CLICKED";
        }}
        return "NOT_FOUND";
    }})()
    """
    out, _ = run_js(js)
    return out

def fill_modal_and_submit(item_id):
    label_text = f"japan.noluga.com _ {item_id}"
    js = f"""
    (() => {{
        const dialogs = Array.from(document.querySelectorAll("[role='dialog']"));
        const activeDialog = dialogs.find(d => !d.hasAttribute("data-closed")) || dialogs[dialogs.length - 1];
        if (!activeDialog) return "NO_ACTIVE_DIALOG";

        const labelInput = activeDialog.querySelector("input[name='label']") || activeDialog.querySelector("input[placeholder*='포스팅']");
        if (!labelInput) return "NO_LABEL_INPUT";
        
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        nativeInputValueSetter.call(labelInput, "{label_text}");
        labelInput.dispatchEvent(new Event("input", {{ bubbles: true }}));
        labelInput.dispatchEvent(new Event("change", {{ bubbles: true }}));
        
        const buttons = Array.from(activeDialog.querySelectorAll("button")).filter(b => b.innerText.includes("제휴링크 만들기"));
        if (buttons.length === 0) return "NO_MODAL_BUTTON";
        
        buttons[0].click();
        return "SUBMITTED";
    }})()
    """
    out, _ = run_js(js)
    return out

def extract_completed_link():
    js = """
    (() => {
        const dialogs = Array.from(document.querySelectorAll("[role='dialog']"));
        const activeDialog = dialogs.find(d => !d.hasAttribute("data-closed")) || dialogs[dialogs.length - 1];
        if (!activeDialog) return JSON.stringify({ error: "no dialog" });
        
        const text = activeDialog.innerText;
        const match = text.match(/https:\\/\\/3ha\\.in\\/r\\/[a-zA-Z0-9]+/);
        const link = match ? match[0] : null;
        
        const confirmBtn = Array.from(activeDialog.querySelectorAll("button")).find(b => b.innerText.trim() === "확인");
        if (confirmBtn) confirmBtn.click();
        
        return JSON.stringify({ link: link });
    })()
    """
    out, _ = run_js(js)
    try:
        data = json.loads(out)
        return data.get("link")
    except:
        return None
