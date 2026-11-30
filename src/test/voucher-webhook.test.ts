import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";

const endpoint = "https://calp.app.n8n.cloud/webhook/2e39e36f-f697-453d-9938-86cd945064cb";

afterEach(() => vi.unstubAllGlobals());

describe.each(["public", "docs"])("%s voucher webhook", (folder) => {
  function setup() {
    document.body.innerHTML = readFileSync(`${folder}/index.html`, "utf8").split("<body>")[1]?.split("</body>")[0] ?? "";
    const form = document.querySelector<HTMLFormElement>("#voucher-form");
    const name = document.querySelector<HTMLInputElement>("#vorname");
    const email = document.querySelector<HTMLInputElement>("#email");
    const consent = document.querySelector<HTMLInputElement>("#consent");
    const button = document.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (!form || !name || !email || !consent || !button) throw new Error("Missing form controls");
    name.value = " Ali ";
    email.value = " ali@example.com ";
    consent.checked = true;
    new Function(readFileSync(`${folder}/script.js`, "utf8"))();
    return { form, name, email, consent, button };
  }

  it("POSTs only Vorname and Email as JSON, prevents reload and resets on success", async () => {
    let resolve: ((response: { ok: boolean }) => void) | undefined;
    const fetchMock = vi.fn(() => new Promise((r) => { resolve = r; }));
    vi.stubGlobal("fetch", fetchMock);
    const { form, name, email, consent, button } = setup();
    const event = new Event("submit", { cancelable: true });
    form.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(button.disabled).toBe(true);
    form.dispatchEvent(new Event("submit", { cancelable: true }));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(endpoint, expect.objectContaining({
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Vorname: "Ali", Email: "ali@example.com" }),
    }));
    if (!resolve) throw new Error("Request was not started");
    resolve({ ok: true });
    await vi.waitFor(() => expect(name.value).toBe(""));
    expect(email.value).toBe("");
    expect(consent.checked).toBe(false);
    expect(document.getElementById("thanks-view")?.hidden).toBe(false);
  });

  it.each(["http", "network"])("retains inputs and permits retry after %s failure", async (failure) => {
    const fetchMock = failure === "http" ? vi.fn().mockResolvedValue({ ok: false, status: 500 }) : vi.fn().mockRejectedValue(new Error("Network failure"));
    vi.stubGlobal("fetch", fetchMock);
    const { form, name, button } = setup();
    form.dispatchEvent(new Event("submit", { cancelable: true }));
    await vi.waitFor(() => expect(button.disabled).toBe(false));
    expect(name.value).toBe(" Ali ");
    expect(document.getElementById("error")?.hidden).toBe(false);
    expect(document.getElementById("thanks-view")?.hidden).toBe(true);
    fetchMock.mockResolvedValue({ ok: true });
    form.dispatchEvent(new Event("submit", { cancelable: true }));
    await vi.waitFor(() => expect(name.value).toBe(""));
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});