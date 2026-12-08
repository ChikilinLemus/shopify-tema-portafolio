// Actualiza la barra de envío gratis sin recargar la página.
// Dawn publica PUB_SUB_EVENTS.cartUpdate cada vez que se agrega, cambia o quita algo del carrito.
if (!customElements.get('free-shipping-bar')) {
  customElements.define(
    'free-shipping-bar',
    class FreeShippingBar extends HTMLElement {
      connectedCallback() {
        this.threshold = Number(this.dataset.threshold);
        this.text = this.querySelector('.free-shipping-bar__text');
        this.progress = this.querySelector('.free-shipping-bar__progress');
        this.unsubscribe = subscribe(PUB_SUB_EVENTS.cartUpdate, () => this.refresh());
      }

      disconnectedCallback() {
        this.unsubscribe?.();
      }

      async refresh() {
        // Ajax API: /cart.js devuelve el carrito actual en JSON (montos en centavos).
        const response = await fetch(`${window.routes.cart_url}.js`);
        if (!response.ok) return;
        const cart = await response.json();
        this.render(cart.total_price);
      }

      render(total) {
        const remaining = this.threshold - total;
        this.progress.value = total;

        if (remaining > 0) {
          // Usa el formato de moneda de la tienda (ej. "$ {{amount}}") para que coincida con el filtro money de Liquid.
          // shortcut: siempre pone 2 decimales con coma de miles; si la tienda usa otro formato (amount_no_decimals, etc.) hay que adaptarlo.
          const amount = (remaining / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          const money = this.dataset.moneyFormat.replace(/\{\{\s*\w+\s*\}\}/, amount);
          this.text.innerHTML = `Te faltan <strong>${money}</strong> para el envío gratis`;
        } else {
          this.text.textContent = '¡Ya tienes envío gratis!';
        }
      }
    }
  );
}
