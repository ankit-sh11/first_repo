# Sign In Site (Static)

This is a minimal, production-quality static sign-in page. No backend is included; the form validates on the client and simulates a successful sign-in.

## Run locally

Using Python 3's built-in server:

```bash
cd /workspace/signin-site
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Notes
- Email is optionally remembered in `localStorage` if you check "Remember me".
- No credentials are sent anywhere. This is a demo-only front-end.