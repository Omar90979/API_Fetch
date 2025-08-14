async function basicFetch() {
    const output = document.getElementById("basicOutput");
    output.innerHTML = "Loading...";
    try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        console.log(data); // تحقق من هيكل البيانات هنا

        if (data.products && Array.isArray(data.products)) {
            const products = data.products.map(product => {
                // استخدم الخصائص الصحيحة من بيانات المنتج
                const imageUrl = product.images && product.images.length > 0 ? product.images[0] : 'default-image.jpg';
                const title = product.title || 'اسم غير متوفر';
                const description = product.description || '';
                const price = product.price || '';
                const rating = product.rating || '';

                return `
                    <div class="card">
                        <img src="${imageUrl}" alt="${title}" />
                        <h3>${title}</h3>
                        <p class="price">${price} EGP</p>
                        <p class="rating">⭐ ${rating}</p>
                        <p>${description}</p>
                    </div>
                `;
            });

            output.innerHTML = products.join('');
        } else {
            output.innerHTML = `<div class="error">لا توجد منتجات متاحة</div>`;
        }
    } catch (err) {
        console.error(err);
        output.innerHTML = `<div class="error">Error: ${err.message}</div>`;
    }
}