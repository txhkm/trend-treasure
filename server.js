const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const express = require('express');
const path = require('path'); // Outil pour gérer les chemins de fichiers
const app = express();

app.use(express.static('.')); // Permet de lire le CSS et les images
app.use(express.json());

// --- PAGE D'ACCUEIL ---
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// --- PAGE DE SUCCÈS (Après paiement) ---
app.get('/success', (req, res) => {
    res.sendFile(path.join(__dirname, 'success.html'));
});

// --- PAGE D'ANNULATION ---
app.get('/cancel', (req, res) => {
    res.sendFile(path.join(__dirname, 'cancel.html'));
});

// --- CRÉATION DE LA SESSION DE PAIEMENT ---
app.post('/create-checkout-session', async (req, res) => {
  try {
    const { items } = req.body;

    const line_items = items.map(item => ({
      price_data: {
        currency: 'cad',
        product_data: { name: item.name },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: line_items,
      mode: 'payment',
      // On utilise les nouvelles routes simplifiées ici :
      success_url: 'http://localhost:4242/success',
      cancel_url: 'http://localhost:4242/cancel',
    });

    res.json({ id: session.id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 4242;
app.listen(PORT, () => console.log(`Trend Treasure est prêt sur http://localhost:${PORT}`));