// CAMBIA ESTE NÚMERO POR EL WHATSAPP DE TU PRIMA (código país + número, sin + ni espacios)
const TELEFONO_WHATSAPP = '584120000000';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Filtro de categorías de ropa
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.dataset.filter;

            cards.forEach((card) => {
                if (category === 'todos' || card.dataset.category === category) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // 2. Botón "Pedir prenda" abre WhatsApp con el mensaje listo
    const orderButtons = document.querySelectorAll('.btn-order');
    orderButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const producto = btn.dataset.product;
            const mensaje = `Hola Ary Estilo, me interesa esta prenda: *${producto}*. ¿Qué tallas tienen disponibles?`;
            const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
            window.open(url, '_blank', 'noopener');
        });
    });

    // 3. Botón general de contacto por WhatsApp
    const whatsappGeneral = document.getElementById('whatsapp-general');
    if (whatsappGeneral) {
        whatsappGeneral.addEventListener('click', (e) => {
            e.preventDefault();
            const mensaje = 'Hola Ary Estilo, vengo de su página web y quisiera información sobre las prendas disponibles.';
            const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
            window.open(url, '_blank', 'noopener');
        });
    }
});v// JavaScript source code
