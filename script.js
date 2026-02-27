AOS.init({ duration: 1000, once: true });

function toggleMenu() {
    const nav = document.getElementById('navLinks');
    nav.classList.toggle('active');
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    document.getElementById('navLinks').classList.remove('active'); // Auto-close menu
    AOS.refresh();
}

function toggleDeliveryFields() {
    const type = document.getElementById('delivery-type').value;
    const section = document.getElementById('address-section');
    if (type === 'delivery') {
        section.innerHTML = `
            <label>Home Delivery Address</label>
            <div style="display:flex; gap:10px;">
                <input type="text" id="address-val" placeholder="Street, Landmark, City...">
                <button onclick="getGPS()" style="background:var(--primary-pink); border:none; padding:10px; border-radius:8px; cursor:pointer;">📍</button>
            </div>
        `;
    } else {
        section.innerHTML = `
            <label>Pickup Location</label>
            <div class="info-box">📍 SugarSync HQ, Elite Park, Floor 4</div>
        `;
    }
}

function getGPS() {
    const input = document.getElementById('address-val');
    input.value = "Fetching GPS...";
    navigator.geolocation.getCurrentPosition((pos) => {
        input.value = `GPS: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)} (Verified)`;
    });
}

function calculatePrice() {
    const flavorRate = parseInt(document.getElementById('flavor').value);
    let weight = parseFloat(document.getElementById('weight').value);
    if (isNaN(weight) || weight <= 0) { weight = 0; }
    document.getElementById('base-p').innerText = "₹" + flavorRate;
    document.getElementById('weight-m').innerText = weight.toFixed(1) + " KG";
    document.getElementById('total-price').innerText = "₹" + Math.round(flavorRate * weight);
}

function generatePreview() {
    const flavor = document.getElementById('flavor').options[document.getElementById('flavor').selectedIndex].text;
    const weight = document.getElementById('weight').value || "0";
    const total = document.getElementById('total-price').innerText;

    document.getElementById('step2').classList.add('active');

    document.getElementById('preview-details').innerHTML = `
        <div style="text-align:left; margin:20px 0; background:rgba(255,255,255,0.03); padding:20px; border-radius:12px; border: 1px solid rgba(255,255,255,0.1);">
            <p style="margin-bottom:8px;"><strong>Flavor:</strong> ${flavor}</p>
            <p style="margin-bottom:8px;"><strong>Size:</strong> ${weight} KG</p>
            <hr style="opacity:0.1; margin:15px 0;">
            <h2 style="color:#ff8fb1; text-align:center; margin:0;">${total}</h2>
        </div>
    `;
    document.getElementById('preview-modal').style.display = 'flex';
}

function confirmOrder() {
    document.getElementById('step3').classList.add('active');
    const modalContent = document.getElementById('modal-inner');
    
    // Beautiful Success Message instead of alert
    modalContent.innerHTML = `
        <div style="padding: 20px;">
            <div style="font-size: 4rem; color: #4bb543; margin-bottom: 10px;">✔</div>
            <h2 style="font-family:'Playfair Display'; color: var(--luxe-cream);">Order Sent!</h2>
            <p style="opacity: 0.8; margin: 15px 0;">Your masterpiece is now in the kitchen.</p>
            <button class="btn-explore-luxe" onclick="location.reload()" style="width:100%">New Order</button>
        </div>
    `;
}

function closeModal() { document.getElementById('preview-modal').style.display = 'none'; }
window.onload = calculatePrice;