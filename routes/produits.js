const express = require('express');
const router = express.Router();
const produits = [
{ id: 1, nom: 'Stylo', prix: 1.5 },
{ id: 2, nom: 'Cahier', prix: 3.0 },
{ id: 3, nom: 'Regle', prix: 2.0 },
]; 

router.post('/', (req, res) => {
    const { nom, prix } = req.body;
    if (!nom || !prix) {
        return res.status(400).json({ erreur: 'Nom et prix requis' });
    }
    const nouveauProduit = { id: produits.length + 1, nom, prix };
    produits.push(nouveauProduit);
    res.status(201).json(nouveauProduit);
});
router.patch('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = produits.findIndex(p => p.id === id);
    if (index === -1) {
    return res.status(404).json({ erreur: 'Produit non trouve' });
  }
    const { nom, prix } = req.body;
    produits[index].nom = nom || produits[index].nom;
    if (prix) produits[index].prix = prix || produits[index].prix;
    res.json(produits[index]);
});

router.delete('/delete/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = produits.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ erreur: 'Produit non trouve' });
  }
  produits.splice(index, 1); //bch tnahih ml case memoire
  res.json({ message: 'Produit supprime' });
});

//Get tous les produits
router.get('/', (req, res) => res.json(produits));
//Get un produit par ID
router.get('/:id', (req, res) => {
    const produit = produits.find(p => p.id === parseInt(req.params.id));
    produit ? res.json(produit) : res.status(404).json({ erreur: 'Introuvable' });
});



router.get('/', (req, res) => res.json(produits));
router.get('/:id', (req, res) => {
const produit = produits.find(p => p.id === parseInt(req.params.id));
produit ? res.json(produit) : res.status(404).json({ erreur: 'Introuvable' });
});
module.exports = router;