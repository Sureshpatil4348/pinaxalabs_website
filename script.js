const sharedFooter = document.querySelector("[data-shared-footer]");

if (sharedFooter) {
  sharedFooter.innerHTML = `
    <section class="pre-footer">
      <div class="section">
        <div>
          <h2>Building the intelligence layer for cross-border treasury.</h2>
          <p>We are pre-launch. Join the early access list to be among the first enterprises and banks to see Pinaxa in action.</p>
        </div>
        <button class="button" type="button" data-open-early-access>Join early access</button>
      </div>
    </section>

    <footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-col">
          <p class="footer-title">Pinaxa Labs</p>
          <p>The intelligence layer for cross-border treasury.</p>
        </div>
        <div class="footer-col">
          <h3>Company</h3>
          <a href="platform.html">Platform</a>
          <a href="why-pinaxa.html">Why Pinaxa</a>
          <a href="about.html">About</a>
        </div>
        <div class="footer-col">
          <h3>Connect</h3>
          <a href="mailto:support@pinaxalabs.com">support@pinaxalabs.com</a>
          <a href="tel:+916361156726">+91 6361156726</a>
          <span>LinkedIn</span>
        </div>
        <div class="footer-col">
          <h3>Legal</h3>
          <a href="privacy.html">Privacy</a>
          <a href="terms.html">Terms</a>
        </div>
      </div>
      <p>253, SMT Rukkavva Junnur, Mudhol - 587313, Karnataka, India</p>
      <p>© 2026 Pinaxa Labs Pvt Ltd. Made in Bengaluru.</p>
    </footer>

    <div class="modal" data-early-access-modal aria-hidden="true">
      <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="early-access-title">
        <div class="modal-head">
          <div>
            <p class="eyebrow">Early access</p>
            <h2 id="early-access-title">Join the early access list.</h2>
          </div>
          <button class="close-button" type="button" data-close-early-access aria-label="Close">x</button>
        </div>
        <form class="form-grid" data-early-access-form>
          <label>Full name <input name="name" type="text" required></label>
          <label>Work email <input name="email" type="email" required></label>
          <label>Company <input name="company" type="text" required></label>
          <label>You are a...
            <select name="role" required>
              <option value="">Select one</option>
              <option>CFO</option>
              <option>Treasurer</option>
              <option>FX Operations</option>
              <option>Bank Treasury</option>
              <option>Investor</option>
              <option>Other</option>
            </select>
          </label>
          <label>One line on what you'd like to see Pinaxa solve first
            <textarea name="priority"></textarea>
          </label>
          <p class="legal-note">By submitting, you agree to Pinaxa's Privacy Policy. We will only use this to update you on Pinaxa's progress.</p>
          <button class="button" type="submit">Join early access</button>
          <p class="success-message" data-success-message>Thanks. You're on the list. We will write personally as soon as we have something worth showing.</p>
        </form>
      </div>
    </div>
  `;
}

const modal = document.querySelector("[data-early-access-modal], #early-access-modal");
const openButtons = document.querySelectorAll("[data-open-early-access], [data-open-modal]");
const closeButtons = document.querySelectorAll("[data-close-early-access], [data-close-modal]");
const form = document.querySelector("[data-early-access-form], #early-access-form");
const successMessage = document.querySelector("[data-success-message], #success-message, #early-access-success");

function openModal() {
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  const firstInput = modal.querySelector("input, select, textarea, button");
  firstInput?.focus();
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

openButtons.forEach((button) => {
  button.addEventListener("click", openModal);
});

closeButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  form.reset();
  successMessage?.classList.add("is-visible");
});
