
        const loginModal = document.getElementById("loginModal");
        const checkoutModal = document.getElementById("checkoutModal");

        const openLoginBtn = document.getElementById("openLogin");
        const openCheckoutBtn = document.getElementById("openCheckout");

        const closeLoginBtn = document.getElementById("closeLogin");
        const closeCheckoutBtn = document.getElementById("closeCheckout");

        openLoginBtn.addEventListener("click", (e) => {
            e.preventDefault();
            loginModal.style.display = "block";
        });

        openCheckoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            checkoutModal.style.display = "block";
        });

        closeLoginBtn.addEventListener("click", () => {
            loginModal.style.display = "none";
        });

        closeCheckoutBtn.addEventListener("click", () => {
            checkoutModal.style.display = "none";
        });

        window.addEventListener("click", (e) => {
            if (e.target === loginModal) loginModal.style.display = "none";
            if (e.target === checkoutModal) checkoutModal.style.display = "none";
        });

        document.getElementById("loginForm").addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Login successful!");
            loginModal.style.display = "none";
        });

        document.getElementById("checkoutForm").addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Order placed successfully!");
            checkoutModal.style.display = "none";
        });

    const productChecks = document.querySelectorAll(".product-check");
    const qtyInputs = document.querySelectorAll(".qty");
    const totalPriceEl = document.getElementById("totalPrice");

    function calculateTotal() {
        let total = 0;
        productChecks.forEach((check, index) => {
            if (check.checked) {
                const price = parseFloat(check.dataset.price);
                const qty = parseInt(qtyInputs[index].value) || 1;
                total += price * qty;
            }
        });
        totalPriceEl.textContent = total.toFixed(2);
    }

    productChecks.forEach((check, index) => {
        check.addEventListener("change", () => {
            qtyInputs[index].disabled = !check.checked;
            calculateTotal();
        });
    });

    qtyInputs.forEach((qty) => {
        qty.addEventListener("input", calculateTotal);
    });

    document.getElementById("checkoutForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const selectedProducts = [];
        productChecks.forEach((check, index) => {
            if (check.checked) {
                selectedProducts.push({
                    name: check.value,
                    quantity: qtyInputs[index].value,
                    price: check.dataset.price
                });
            }
        });

        if (selectedProducts.length === 0) {
            alert("Please select at least one product.");
            return;
        }

        alert("Order placed successfully!\n\nProducts: " + JSON.stringify(selectedProducts, null, 2));
        checkoutModal.style.display = "none";
        document.getElementById("checkoutForm").reset();
        totalPriceEl.textContent = "0";
        qtyInputs.forEach(qty => qty.disabled = true);
    });
