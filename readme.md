# Ibrahim Boukharsa Portfolio

Modern single-page portfolio for Ibrahim Boukharsa, Mobile Application Developer.

## Project Structure

```text
index.html
css/
  style.css
  components/
    contact.css
js/
  script.js
  components/
    contact-form.js
  utils/
    validation.js
assets/
  images/
  pdf/
```

## Contact Form Setup

The contact form uses Formspree and sends messages to:

```text
boukharsaibrahim@gmail.com
```

To configure it:

1. Create a Formspree account at `https://formspree.io`.
2. Create a new form.
3. Configure the destination email in Formspree as `boukharsaibrahim@gmail.com`.
4. Copy the form endpoint. It looks like `https://formspree.io/f/xxxxxxx`.
5. Copy `.env.example` to `.env`.
6. Set the environment variable:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_real_form_id
```

Do not commit `.env` or any real production endpoint.

## Run Locally

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Contact Form Test Checklist

- Submit empty fields and confirm visible validation errors.
- Enter an invalid email and confirm email validation blocks submission.
- Enter valid name, email, subject and message, then submit.
- Confirm the button changes to `Sending...` and is disabled while the request is active.
- Confirm Formspree returns success before the success message appears.
- Confirm the message arrives at `boukharsaibrahim@gmail.com`.
- Confirm the form resets only after successful delivery.
- Temporarily use an invalid access key to confirm the error state.
- Fill the hidden `botcheck` field in dev tools to confirm spam protection blocks submission.
- Test keyboard navigation through every field and the submit button.
- Test the layout on mobile widths.

## Notes

The form endpoint is read from `import.meta.env.VITE_FORMSPREE_ENDPOINT` in a Vite build. The public site must be deployed from the built output so the environment variable is injected correctly.
