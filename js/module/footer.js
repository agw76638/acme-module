export function renderFooter() {
  const footer = document.querySelector('#footer');
  footer.innerHTML = /* HTML */ `
    <p>&copy; 2014. All rights reserved. Questions?</p>
    <p>
      Email us at
      <a href="#" class="text-link">office@product.com</a>
    </p>
  `;
}
